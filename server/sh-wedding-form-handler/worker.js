export default {
    async fetch(request, env) {
        // Preflight для CORS
        if (request.method === "OPTIONS") {
            return corsResponse(null, 204);
        }

        if (request.method !== "POST") {
            return corsResponse("Method Not Allowed", 405);
        }

        let data;
        try {
            data = await request.json();
        } catch {
            return corsResponse("Invalid JSON", 400);
        }

        // Простая защита — секретный ключ в заголовке
        if (
            !env.FORM_SECRET ||
            request.headers.get("X-Form-Secret") !== env.FORM_SECRET
        ) {
            return corsResponse("Forbidden", 403);
        }

        const wedding = new URL(request.url).pathname === "/wedding";
        let lines;
        if (wedding) {
            if (
                typeof data?.title !== "string" ||
                !data.title.trim() ||
                !Array.isArray(data.fields) ||
                !data.fields.length ||
                !data.fields.every(
                    (field) =>
                        Array.isArray(field) &&
                        field.length === 2 &&
                        field.every(
                            (value) =>
                                typeof value === "string" && value.trim(),
                        ),
                )
            ) {
                return corsResponse(JSON.stringify({ ok: false }), 400);
            }
            lines = [
                data.title,
                ...data.fields.map(([label, value]) =>
                    label.endsWith("?")
                        ? `${label} ${value}`
                        : `${label}: ${value}`,
                ),
            ];
        } else {
            // Старый формат на корневом URL всё ещё использует фотосъёмка.
            if (
                typeof data?.name !== "string" ||
                !data.name.trim() ||
                typeof data.phone !== "string" ||
                !data.phone.trim()
            ) {
                return corsResponse(JSON.stringify({ ok: false }), 400);
            }
            lines = Object.entries(data)
                .filter(([, value]) => value)
                .map(([key, value]) => `${key}: ${value}`);
        }
        const channel = wedding ? (env.FORM_MESSENGER ?? "tg") : "tg";
        const text = ["📩 Новая заявка с сайта", ...lines].join("\n");

        const crmEnabled = wedding && Boolean(env.BITRIX_WEBHOOK_URL);
        const [messengerStatus, crm] = await Promise.all([
            sendMessenger(channel, text, env),
            crmEnabled ? createLead(env.BITRIX_WEBHOOK_URL, data, lines) : null,
        ]);
        if (crm && (!crm.leadId || messengerStatus !== 200)) {
            console.error("Wedding lead delivery", { messengerStatus, ...crm });
        }
        // Гость уже оставил заявку, если её принял хотя бы один канал.
        const ok = messengerStatus === 200 || Boolean(crm?.leadId);
        return corsResponse(JSON.stringify({ ok }), ok ? 200 : messengerStatus);
    },
};

async function sendMessenger(channel, text, env) {
    let url;
    const headers = { "Content-Type": "application/json" };
    const body = { text };
    if (channel === "max" && env.MAX_TOKEN && env.MAX_CHAT_ID) {
        url = new URL("https://platform-api.max.ru/messages");
        url.searchParams.set("chat_id", env.MAX_CHAT_ID);
        headers.Authorization = env.MAX_TOKEN;
    } else if (channel === "tg" && env.TG_TOKEN && env.TG_CHAT_ID) {
        url = `https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`;
        body.chat_id = env.TG_CHAT_ID;
    } else {
        return 503;
    }

    try {
        const response = await fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(10_000),
        });
        const ok =
            response.ok &&
            (channel === "max" || (await response.json()).ok === true);
        return ok ? 200 : 502;
    } catch {
        return 502;
    }
}

async function createLead(webhook, data, lines) {
    const values = new Map(data.fields);
    const name = values.get("Ваше имя") ?? values.get("Your name");
    const phone = values.get("Ваш телефон") ?? values.get("Your phone");
    const contact =
        values.get("Как с вами связаться?") ??
        values.get("How should we contact you?");
    const email = /^email ([^\s@]+@[^\s@]+\.[^\s@]+)$/.exec(contact ?? "")?.[1];
    const fm = [];
    if (phone) fm.push({ typeId: "PHONE", valueType: "WORK", value: phone });
    if (email) fm.push({ typeId: "EMAIL", valueType: "WORK", value: email });
    try {
        const response = await fetch(
            `${webhook.replace(/\/+$/, "")}/crm.item.add.json`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    entityTypeId: 1,
                    fields: {
                        title: `Свадьба в особняке — ${data.title}`,
                        name,
                        fm,
                        comments: lines.join("\n"),
                        sourceId: "WEB",
                    },
                }),
                signal: AbortSignal.timeout(10_000),
                redirect: "manual",
            },
        );
        const crmStatus = response.status;
        if (crmStatus >= 300 && crmStatus < 400) {
            return { crmStatus, crmError: "UNEXPECTED_REDIRECT" };
        }
        const payload = await response.json().catch(() => null);
        if (!response.ok || payload?.error) {
            // Bitrix error descriptions can include submitted values.
            const code = payload?.error;
            const crmError =
                typeof code === "string" &&
                /^[a-z][a-z0-9_.-]{0,95}$/i.test(code)
                    ? code
                    : "API_ERROR";
            return { crmStatus, crmError };
        }
        const id = Number(payload?.result?.item?.id);
        return Number.isSafeInteger(id) && id > 0
            ? { crmStatus, leadId: id }
            : { crmStatus, crmError: "INVALID_RESPONSE" };
    } catch (error) {
        return {
            crmError:
                error?.name === "TimeoutError" ? "TIMEOUT" : "FETCH_FAILED",
        };
    }
}

function corsResponse(body, status = 200) {
    return new Response(body, {
        status,
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "https://academia-shuvaloff.ru",
            "Access-Control-Allow-Headers": "Content-Type, X-Form-Secret",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
        },
    });
}
