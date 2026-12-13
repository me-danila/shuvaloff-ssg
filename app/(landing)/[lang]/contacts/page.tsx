import { notFound } from "next/navigation";
import ContactsPage from "@/components/pages/ContactsPage";
import { buildContactsMetadata } from "@/lib/i18n/metadata";
import { isLandingOnlyLocale } from "@/lib/i18n/routing";

type Props = { params: Promise<{ lang: string }> };

async function getLocale({ params }: Props) {
    const { lang } = await params;
    if (!isLandingOnlyLocale(lang)) notFound();
    return lang;
}

export async function generateMetadata(props: Props) {
    return buildContactsMetadata(await getLocale(props));
}

export default async function Page(props: Props) {
    return <ContactsPage locale={await getLocale(props)} />;
}
