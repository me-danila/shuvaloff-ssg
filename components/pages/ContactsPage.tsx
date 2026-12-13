import LandingContacts from "@/components/landing/LandingContacts";
import ContactsSection from "@/components/sections/ContactsSection";
import StructuredData from "@/components/seo/StructuredData";
import Image from "@/components/ui/OptimizedImage";
import { CONTACT_LINKS, CONTACTS_COPY } from "@/data/contacts";
import { LANDING_DICTIONARIES } from "@/data/landing";
import {
    type HtmlLang,
    isLandingOnlyLocale,
    localizeHref,
} from "@/lib/i18n/routing";
import { buildContactPageSchema } from "@/lib/seo/schema";
import { HOTEL_FACADE_IMAGE, SITE_NAME } from "@/lib/seo/site";
import { russianDisplayText } from "@/lib/typography";

export default function ContactsPage({ locale }: { locale: HtmlLang }) {
    const copy = CONTACTS_COPY[locale];
    const landing = isLandingOnlyLocale(locale);
    const linkLocale = landing ? "en" : locale;
    const Wrapper = landing ? "div" : "main";

    return (
        <Wrapper
            className={
                landing ? "pt-24 lg:pt-32" : "pt-6 pb-8 xl:pt-8 xl:pb-14"
            }
        >
            <StructuredData data={buildContactPageSchema(locale)} />
            <div className="mx-auto max-w-7xl px-5 text-center xl:px-0">
                <h1 className="text-balance leading-tight">
                    {locale === "ru"
                        ? SITE_NAME
                        : LANDING_DICTIONARIES[locale].hero.title}
                </h1>
                <div className="mt-6 grid grid-cols-2 gap-2 md:mt-8 md:grid-cols-[1fr_1.7fr_1fr] md:gap-4">
                    <div className="relative col-span-2 aspect-[16/10] md:col-span-1 md:col-start-2 md:row-start-1 md:aspect-[3/2]">
                        <Image
                            src={HOTEL_FACADE_IMAGE}
                            alt={copy.facade}
                            fill
                            priority
                            sizes="(min-width: 768px) 46vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="relative aspect-[4/3] md:aspect-auto">
                        <Image
                            src="/media/service-gallery/breakfast-curtains.webp"
                            alt={copy.room}
                            fill
                            sizes="(min-width: 768px) 27vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="relative aspect-[4/3] md:aspect-auto">
                        <Image
                            src="/images/blog/historical-hotel-spb/restaurant.jpg"
                            alt={copy.restaurant}
                            fill
                            sizes="(min-width: 768px) 27vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>
                <p className="mx-auto mt-6 max-w-4xl text-pretty md:text-balance leading-relaxed md:mt-8 md:text-lg">
                    {locale === "ru"
                        ? russianDisplayText(copy.intro)
                              .replace("XIX века", "XIX\u00a0века")
                              .replace("бутик-отель", "бутик‑отель")
                        : copy.intro}
                </p>
                <p className="mt-4 text-balance text-sm text-stone-600">
                    {locale === "ru"
                        ? russianDisplayText(copy.times).replaceAll(
                              "— ",
                              "—\u00a0",
                          )
                        : copy.times}
                </p>
            </div>
            <nav
                id="hotel-links"
                aria-label={copy.linksTitle}
                className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-4 pb-8 xl:scroll-mt-44 xl:px-0"
            >
                <ul className="grid grid-cols-2 gap-x-4 text-center text-sm text-brand-red sm:grid-cols-3 xl:flex xl:justify-center xl:gap-x-8 xl:text-base">
                    {CONTACT_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={localizeHref(link.href, linkLocale)}
                                hrefLang={linkLocale}
                                className="flex h-full min-h-11 items-center justify-center py-2 text-balance underline decoration-brand-red/30 underline-offset-4 transition-colors hover:decoration-brand-red"
                            >
                                <span>
                                    {link[locale]}
                                    {landing && (
                                        <span className="text-xs text-stone-600">
                                             EN
                                        </span>
                                    )}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            {landing ? (
                <LandingContacts
                    dict={LANDING_DICTIONARIES[locale].contacts}
                    locale={locale}
                    standalone
                />
            ) : (
                <ContactsSection />
            )}
        </Wrapper>
    );
}
