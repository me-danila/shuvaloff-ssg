import type { Metadata } from "next";
import GiveawayThankYouPage from "@/components/giveaway/GiveawayThankYouPage";
import { annaBistrot } from "@/data/annaBistrotData";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = {
    ...buildPageMetadata({
        locale: "ru",
        path: annaBistrot.thankYouPath,
        title: `Вы зарегистрированы в розыгрыше — ACADEMIA × ${annaBistrot.partner}`,
        description: annaBistrot.seo.description,
    }),
    robots: { index: false, follow: false },
};

export default function AnnaBistrotThankYouPage() {
    return <GiveawayThankYouPage campaign={annaBistrot} />;
}
