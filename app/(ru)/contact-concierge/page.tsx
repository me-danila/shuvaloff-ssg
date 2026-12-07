import type { Metadata } from "next";
import { ServiceOrderContacts } from "@/components/ui/modals/ServiceOrderButton";

export const metadata: Metadata = {
    title: "Связаться с нами — ACADEMIA Особняк Шувалова",
    robots: { index: false, follow: false },
    alternates: { canonical: "/contact-concierge/" },
};

export default function ContactConciergePage() {
    return (
        <main className="container mx-auto max-w-6xl px-5 pt-3 pb-10 xl:pt-10">
            <h1 className="text-3xl leading-tight uppercase xl:text-5xl">
                Связаться с нами
            </h1>
            <p className="mt-5">
                Пожалуйста, выберите удобный способ для связи: мы поможем с
                оформлением.
            </p>
            <ServiceOrderContacts
                locale="ru"
                phoneCaption="Консьерж-служба принимает звонки круглосуточно"
                page
            />
        </main>
    );
}
