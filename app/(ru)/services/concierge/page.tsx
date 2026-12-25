import type { Metadata } from "next";
import ConciergePage from "@/components/pages/ConciergePage";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = buildPageMetadata({
    locale: "ru",
    path: "/services/concierge/",
    title: "Консьерж-служба — ACADEMIA Особняк Шувалова",
    description:
        "Персональная консьерж-служба ACADEMIA Особняк Шувалова: организация отдыха, событий, трансфера и индивидуальных запросов",
});

export default function Concierge() {
    return <ConciergePage locale="ru" />;
}
