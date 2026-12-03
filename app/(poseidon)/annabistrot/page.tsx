import type { Metadata } from "next";
import GiveawayPage from "@/components/giveaway/GiveawayPage";
import { annaBistrot } from "@/data/annaBistrotData";
import { giveawayImages } from "@/data/giveaway";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = buildPageMetadata({
    locale: "ru",
    path: annaBistrot.path,
    title: annaBistrot.seo.title,
    description: annaBistrot.seo.description,
    ogImage: giveawayImages.og,
});

export default function AnnaBistrotPage() {
    return <GiveawayPage campaign={annaBistrot} />;
}
