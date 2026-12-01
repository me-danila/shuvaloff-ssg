import type { Metadata } from "next";
import CountsSeasonPage from "@/components/pages/CountsSeasonPage";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = buildPageMetadata({
    locale: "ru",
    path: "/counts-winter/",
    title: "Графская зима — ACADEMIA Особняк Шувалова",
    description:
        "Зимний отдых в Петербурге с графским завтраком и согревающим ритуалом парения",
    ogImage: "/images/counts-winter/hero.webp",
});

export default function CountsWinter() {
    return <CountsSeasonPage season="winter" locale="ru" />;
}
