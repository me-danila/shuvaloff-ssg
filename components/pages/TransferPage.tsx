import { AirplaneIcon, TrainIcon } from "@phosphor-icons/react/dist/ssr";
import ContactsSection from "@/components/sections/ContactsSection";
import StructuredData from "@/components/seo/StructuredData";
import Divider from "@/components/ui/Divider";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import ServiceOrderButton from "@/components/ui/modals/ServiceOrderButton";
import Image from "@/components/ui/OptimizedImage";
import ServicesSlider from "@/components/ui/slider/ServicesSlider";
import { AllServices, transferImage } from "@/data/ServicesData";
import type { Locale } from "@/lib/i18n/routing";
import { buildWebPageSchema } from "@/lib/seo/schema";

type TransferCopy = {
    title: string;
    heroImageAlt: string;
    imageAlt: string;
    orderButton: string;
    intro: string;
    description1: string;
    description2: string;
    description3: string;
    otherServicesTitle: string;
    items: string[];
    priceHeading: string;
    cards: { label: string; price: string; note?: string }[];
};

const copyByLocale: Record<Locale, TransferCopy> = {
    ru: {
        title: "ТРАНСФЕР",
        heroImageAlt:
            "Минивэн ACADEMIA на заснеженной набережной у разведённого моста",
        imageAlt: "GAC M8 у заснеженного фасада особняка",
        orderButton: "ЗАКАЗАТЬ",
        intro: "Трансфер премиум класса без ожиданий и суеты.",
        description1:
            "Мы встретим вас в аэропорту или на вокзале, доставим в отель и обеспечим передвижение по Петербургу во время вашего отдыха.",
        description2:
            "Представительский GAC M8 — это сочетание статуса, комфорта и безопасности. Просторный салон с премиальной отделкой, кресла с функцией массажа и мягкая подвеска гарантируют приятную поездку даже после длительного перелета.",
        description3:
            "Закажите трансфер через консьерж-службу или добавьте его к вашему бронированию.",
        otherServicesTitle: "Другие услуги",
        items: [
            "Встреча с именной табличкой водителем в деловом костюме",
            "Бутилированная вода, салфетки, зарядки в салоне",
            "Сопровождение с зонтом в случае дождя",
            "Музыка по вашему настроению или из вашего плейлиста",
        ],
        priceHeading: "Стоимость",
        cards: [
            { label: "Аэропорт — отель", price: "6 000 ₽" },
            { label: "Вокзал — отель", price: "3 500 ₽" },
        ],
    },
    en: {
        title: "TRANSFER",
        heroImageAlt:
            "ACADEMIA minivan on a snowy embankment beside a raised drawbridge",
        imageAlt: "GAC M8 outside the snow-covered mansion",
        orderButton: "ORDER",
        intro: "A premium transfer with no waiting or hassle.",
        description1:
            "We’ll meet you at the airport or train station, take you to your hotel, and handle your transportation around St. Petersburg during your stay.",
        description2:
            "The GAC M8 combines prestige, comfort, and safety. A spacious interior with premium finishes, massage seats and a smooth ride ensure a pleasant ride even after a long flight.",
        description3:
            "Book a transfer through the concierge service or add it to your reservation.",
        otherServicesTitle: "Other services",
        items: [
            "Meet-and-greet with a personalized sign by a driver in a business suit",
            "Bottled water, napkins, and chargers in the cabin",
            "An umbrella provided in case of rain",
            "Music to suit your mood or from your playlist",
        ],
        priceHeading: "Rates",
        cards: [
            { label: "Airport — Hotel", price: "6 000 ₽" },
            { label: "Train station — Hotel", price: "3 500 ₽" },
        ],
    },
};

const icons = [AirplaneIcon, TrainIcon];

const seo = {
    ru: {
        name: "Трансфер",
        description:
            "Индивидуальный представительский трансфер в ACADEMIA Особняк Шувалова",
        crumbs: ["Главная", "Услуги"],
    },
    en: {
        name: "Transfer",
        description:
            "Individual executive transfer to ACADEMIA Shuvaloff Mansion",
        crumbs: ["Home", "Services"],
    },
} as const;

const SEO_PATHS = ["/", "/services/"] as const;

export default function TransferPage({ locale }: { locale: Locale }) {
    const copy = copyByLocale[locale];
    const otherServices = AllServices[locale].filter(
        (s) => s.slug && !s.externalLink && s.slug !== "transfer",
    );

    return (
        <main className="flex flex-col gap-8 xl:gap-8">
            <StructuredData
                data={buildWebPageSchema({
                    locale,
                    path: "/services/transfer/",
                    name: seo[locale].name,
                    description: seo[locale].description,
                    breadcrumbs: [
                        ...seo[locale].crumbs.map((name, i) => ({
                            name,
                            path: SEO_PATHS[i],
                        })),
                        {
                            name: seo[locale].name,
                            path: "/services/transfer/",
                        },
                    ],
                })}
            />
            <section className="flex flex-col gap-3 mx-6 mt-6 xl:mt-8 xl:max-w-7xl xl:mx-auto xl:w-full">
                <FadeUp className="text-center flex flex-col">
                    <h1>{copy.title}</h1>
                    <p>GAC M8</p>
                </FadeUp>
            </section>

            <section className="mx-6 flex flex-col gap-4 xl:max-w-7xl xl:mx-auto xl:w-full xl:grid xl:grid-cols-[1fr_1.2fr] xl:items-stretch xl:gap-6">
                <StaggerContainer className="flex flex-col gap-4">
                    {copy.cards.map(({ label, price, note }, idx) => {
                        const Icon = icons[idx];
                        return (
                            <StaggerItem
                                key={label}
                                className="bg-brand-light rounded-md p-4 flex flex-col items-center text-center gap-3 xl:p-5 flex-1"
                            >
                                <Icon
                                    size={32}
                                    color="var(--color-brand-brown)"
                                    weight="fill"
                                />
                                <div className="flex flex-col items-center">
                                    <p>{label}</p>
                                    {note ? (
                                        <p className="text-xs md:text-sm text-taupe-600">
                                            {note}
                                        </p>
                                    ) : null}
                                </div>
                                <ServiceOrderButton
                                    className="mt-1"
                                    uppercase={false}
                                >
                                    {price}
                                </ServiceOrderButton>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
                <FadeUp className="relative w-full h-72 md:h-90 xl:h-full overflow-hidden rounded-md">
                    <Image
                        src="/images/transfer-hero.webp"
                        alt={copy.heroImageAlt}
                        fill
                        sizes="(max-width: 1200px) 100vw, 55vw"
                        className="object-cover"
                        priority
                    />
                </FadeUp>
            </section>

            <FadeUp className="mx-6 flex justify-center xl:max-w-7xl xl:mx-auto xl:w-full">
                <ServiceOrderButton variant="primary">
                    {copy.orderButton}
                </ServiceOrderButton>
            </FadeUp>

            <section className="mx-6 flex flex-col gap-4 xl:max-w-7xl xl:mx-auto xl:w-full xl:grid xl:grid-cols-[1.1fr_1fr] xl:gap-8 xl:items-start">
                <FadeUp className="relative w-full h-60 md:h-80 xl:h-full overflow-hidden rounded-md">
                    <Image
                        src={transferImage}
                        alt={copy.imageAlt}
                        fill
                        sizes="(max-width: 1200px) 100vw, 55vw"
                        className="object-cover object-[72%_65%]"
                        priority
                    />
                </FadeUp>
                <FadeUp delay={0.1} className="flex flex-col gap-4">
                    <p>{copy.intro}</p>
                    <p>{copy.description1}</p>
                    <p>{copy.description2}</p>
                    <ul className="space-y-1 my-3">
                        {copy.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                                <span className="mt-2 w-1 h-1 rounded-full bg-brand-brown" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    <h2 className="text-xl">{copy.priceHeading}</h2>
                    <ul className="list-disc space-y-1 pl-4 marker:text-brand-brown">
                        {copy.cards.map(({ label, price }) => (
                            <li key={label}>
                                {label} {price}
                            </li>
                        ))}
                    </ul>
                    <p>{copy.description3}</p>
                    <ServiceOrderButton variant="primary">
                        {copy.orderButton}
                    </ServiceOrderButton>
                </FadeUp>
            </section>

            {otherServices.length > 0 && (
                <section className="bg-brand-light py-8 xl:py-12 mt-2 xl:mt-8">
                    <div className="flex flex-col gap-4 xl:gap-6 mx-6 xl:w-full xl:max-w-7xl xl:mx-auto">
                        <FadeUp>
                            <h2 className="text-center xl:text-4xl">
                                {copy.otherServicesTitle}
                            </h2>
                        </FadeUp>
                        <ServicesSlider services={otherServices} />
                    </div>
                </section>
            )}

            <Divider />
            <ContactsSection />
        </main>
    );
}
