"use client";

import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { localizeHref } from "@/lib/i18n/routing";
import { useLocale } from "@/lib/i18n/useLocale";

import { russianDisplayText } from "@/lib/typography";

const fieldClass =
    "ym-disable-keys w-full rounded-xl bg-neutral-100 px-5 py-4 text-sm placeholder:text-black outline-none focus:ring focus:ring-neutral-300 transition";

interface FormState {
    name: string;
    phone: string;
    date: string;
    guests: string;
    consent: boolean;
}

const INITIAL: FormState = {
    name: "",
    phone: "",
    date: "",
    guests: "",
    consent: false,
};

// RU-friendly phone check: 10 local digits, or 11 digits starting with 7/8.
const isPhoneValid = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    return (
        digits.length === 10 || (digits.length === 11 && /^[78]/.test(digits))
    );
};

const MAX = {
    name: 100,
    phone: 24,
} as const;

type ButtonVariant = "light" | "light-outline" | "dark" | "dark-outline";

interface Props {
    triggerLabel?: string;
    variant?: ButtonVariant;
    triggerClassName?: string;
    /**
     * Кастомный триггер вместо дефолтной кнопки. Получает `open` — вызовите его
     * по клику. Позволяет открывать форму из любого элемента (например, из
     * брендовой `Button`), не дублируя логику модалки. Когда задан, `variant` и
     * `triggerClassName` игнорируются.
     */
    renderTrigger?: (open: () => void) => React.ReactNode;
}

const fillVariants: Record<ButtonVariant, string> = {
    light: "border-white bg-white text-black hover:bg-black hover:border-black hover:text-white",
    "light-outline":
        "border-white hover:bg-black hover:border-black hover:text-white",
    dark: "border-black bg-black text-white hover:bg-white hover:border-black hover:text-black",
    "dark-outline": "border-black hover:bg-black hover:text-white",
};

export default function WeddingFormModal({
    triggerLabel,
    variant = "light",
    triggerClassName,
    renderTrigger,
}: Props) {
    const locale = useLocale();
    const text = (value: string) =>
        locale === "ru" ? russianDisplayText(value) : value;
    const defaultTrigger =
        locale === "ru" ? "Записаться на экскурсию" : "Book a tour";
    const title = triggerLabel ?? defaultTrigger;

    const copy = {
        successTitle:
            locale === "ru" ? "Заявка отправлена" : "Request submitted",
        successText:
            locale === "ru"
                ? "Мы позвоним вам в ближайшее время"
                : "We will call you shortly",
        subtitle:
            locale === "ru"
                ? "Заполните контактные данные для связи"
                : "Fill in your contact details",
        namePlaceholder: locale === "ru" ? "Ваше имя" : "Your name",
        phoneLabel: locale === "ru" ? "Ваш телефон" : "Your phone",
        dateLabel: locale === "ru" ? "Дата свадьбы" : "Wedding date",
        guestsLabel: locale === "ru" ? "Количество гостей" : "Number of guests",
        consentText:
            locale === "ru"
                ? "Выражаю согласие на обработку персональных данных в соответствии с"
                : "I consent to the processing of personal data in accordance with",
        consentLink:
            locale === "ru"
                ? "Политикой по обработке персональных данных"
                : "Personal data policy",
        loadingLabel: locale === "ru" ? "Отправка..." : "Sending...",
        errorLabel:
            locale === "ru"
                ? "Что-то пошло не так. Попробуйте еще раз."
                : "Something went wrong. Please try again.",
        errName:
            locale === "ru"
                ? "Пожалуйста, укажите имя"
                : "Please enter your name",
        errPhone:
            locale === "ru"
                ? "Укажите корректный номер телефона"
                : "Please enter a valid phone number",
        errGuests:
            locale === "ru"
                ? "Укажите целое число гостей больше нуля"
                : "Enter a positive whole number of guests",
        errConsent:
            locale === "ru"
                ? "Подтвердите согласие на обработку персональных данных"
                : "Please accept the personal data policy",
    } as const;

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<FormState>(INITIAL);
    const [status, setStatus] = useState<
        "idle" | "loading" | "success" | "error"
    >("idle");
    const [validationError, setValidationError] = useState<string | null>(null);

    const set =
        (field: keyof FormState) =>
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setValidationError(null);
            const input = e.currentTarget;
            const value =
                input.type === "checkbox" ? input.checked : input.value;
            setForm((prev) => ({ ...prev, [field]: value }));
        };

    const handleClose = () => {
        setOpen(false);
        setStatus("idle");
        setForm(INITIAL);
        setValidationError(null);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const element = e.currentTarget;
        const values = new FormData(element);
        const dateInput = element.elements.namedItem(copy.dateLabel);
        if (
            dateInput instanceof HTMLInputElement &&
            !dateInput.reportValidity()
        )
            return;

        const name = form.name.trim();
        const phone = form.phone.trim();

        let error: string | null = null;
        if (!name) error = copy.errName;
        else if (!isPhoneValid(phone)) error = copy.errPhone;
        else if (form.guests && !/^[1-9]\d*$/.test(form.guests))
            error = copy.errGuests;
        else if (!form.consent) error = copy.errConsent;

        if (error) {
            setStatus("idle");
            setValidationError(error);
            return;
        }

        setValidationError(null);
        const fields = Array.from(values, ([label, value]) => [
            label,
            String(value).trim(),
        ]).filter(([, value]) => value);
        fields.push(["URL", window.location.href]);

        setStatus("loading");

        try {
            const res = await fetch(
                "https://sh-wedding-form-handler.plain-cake-fcd7.workers.dev/wedding",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-Form-Secret": "cc4d848a1a202d50d74966102e3657db",
                    },
                    body: JSON.stringify({ title, fields }),
                },
            );

            const json = await res.json();
            if (json.ok) {
                setStatus("success");
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <>
            {renderTrigger ? (
                renderTrigger(() => setOpen(true))
            ) : (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className={`border p-4 rounded-md font-history uppercase duration-200 cursor-pointer ${triggerClassName} ${fillVariants[variant]}`}
                >
                    {text(title)}
                </button>
            )}

            <Modal
                open={open}
                onClose={handleClose}
                maxWidth="max-w-2xl"
                ariaLabelledby="wedding-form-modal-title"
            >
                <div className="px-8 py-12">
                    {status === "success" ? (
                        // biome-ignore lint/a11y/useSemanticElements: this live region wraps an <h3> heading, which <output> (phrasing content only) cannot legally contain — role="status" on a div is the correct choice
                        <div
                            role="status"
                            aria-live="polite"
                            className="flex flex-col items-center gap-4 py-12 text-center"
                        >
                            <h3
                                id="wedding-form-modal-title"
                                className="font-history uppercase text-xl xl:text-2xl"
                            >
                                {text(copy.successTitle)}
                            </h3>
                            <p>{text(copy.successText)}</p>
                        </div>
                    ) : (
                        <>
                            <h2
                                id="wedding-form-modal-title"
                                className="text-center"
                            >
                                {text(title)}
                            </h2>
                            <p className="text-sm text-black text-center mt-1 mb-6 xl:mb-10">
                                {text(copy.subtitle)}
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                noValidate
                                className="flex flex-col gap-4"
                            >
                                <input
                                    type="text"
                                    placeholder={copy.namePlaceholder}
                                    aria-label={copy.namePlaceholder}
                                    required
                                    maxLength={MAX.name}
                                    name={copy.namePlaceholder}
                                    value={form.name}
                                    onChange={set("name")}
                                    className={fieldClass}
                                />
                                <input
                                    type="tel"
                                    placeholder="+7 (000) 000-00-00"
                                    aria-label={copy.phoneLabel}
                                    required
                                    maxLength={MAX.phone}
                                    name={copy.phoneLabel}
                                    value={form.phone}
                                    onChange={set("phone")}
                                    className={fieldClass}
                                />
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <label className="flex min-w-0 w-full items-center justify-between gap-2 rounded-xl bg-neutral-100 px-5 py-4 text-left text-sm focus-within:ring focus-within:ring-neutral-300 transition">
                                        <span>{copy.dateLabel}</span>
                                        <input
                                            type="date"
                                            name={copy.dateLabel}
                                            value={form.date}
                                            onChange={set("date")}
                                            className="ym-disable-keys min-w-0 max-w-[60%] bg-transparent text-sm outline-none"
                                        />
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        placeholder={copy.guestsLabel}
                                        aria-label={copy.guestsLabel}
                                        name={copy.guestsLabel}
                                        value={form.guests}
                                        onChange={set("guests")}
                                        className={fieldClass}
                                    />
                                </div>
                                <label className="flex items-start gap-3 cursor-pointer mt-1">
                                    <input
                                        type="checkbox"
                                        required
                                        checked={form.consent}
                                        onChange={set("consent")}
                                        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-neutral-900"
                                    />
                                    <span className="text-xs text-black leading-relaxed text-left">
                                        {text(copy.consentText)}
                                        {locale === "ru" ? "\u00a0" : " "}
                                        <Link
                                            href={localizeHref(
                                                "/policy/",
                                                locale,
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-black underline underline-offset-2"
                                        >
                                            {text(copy.consentLink)}
                                        </Link>
                                    </span>
                                </label>

                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="mt-2 w-full bg-neutral-900 px-8 py-4 font-history uppercase text-white hover:bg-neutral-800 disabled:opacity-50 transition-colors duration-200 rounded-md cursor-pointer"
                                >
                                    {status === "loading"
                                        ? copy.loadingLabel
                                        : text(title)}
                                </button>

                                {validationError && (
                                    <p
                                        role="alert"
                                        className="text-center text-xs text-red-500"
                                    >
                                        {validationError}
                                    </p>
                                )}

                                {status === "error" && (
                                    <p
                                        role="alert"
                                        className="text-center text-xs text-red-500"
                                    >
                                        {text(copy.errorLabel)}
                                    </p>
                                )}
                            </form>
                        </>
                    )}
                </div>
            </Modal>
        </>
    );
}
