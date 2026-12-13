import ContactsPage from "@/components/pages/ContactsPage";
import { buildContactsMetadata } from "@/lib/i18n/metadata";

export const metadata = buildContactsMetadata("en");

export default function Page() {
    return <ContactsPage locale="en" />;
}
