import type { Metadata } from "next";
import CountsSeasonPage from "@/components/pages/CountsSeasonPage";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = buildPageMetadata({
    locale: "ru",
    path: "/counts-autumn/",
    title: "Графская осень — ACADEMIA Особняк Шувалова",
    description: "Атмосферный сценарий отдыха с аристократическими традициями",
    ogImage:
        "https://academia.spb.ru/wp-content/uploads/2026/09/горизонталь-1.png",
});

export default function CountsAutumn() {
    return <CountsSeasonPage season="autumn" locale="ru" />;
}
