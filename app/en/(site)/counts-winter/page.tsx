import type { Metadata } from "next";
import CountsSeasonPage from "@/components/pages/CountsSeasonPage";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = buildPageMetadata({
    locale: "en",
    path: "/counts-winter/",
    title: "Count's Winter — ACADEMIA Mansion Shuvaloff",
    description:
        "A winter getaway in St. Petersburg with the Count's Breakfast and a warming steam ritual",
    ogImage: "/images/counts-winter/hero.webp",
});

export default function EnCountsWinter() {
    return <CountsSeasonPage season="winter" locale="en" />;
}
