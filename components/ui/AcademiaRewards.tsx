import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import Image from "@/components/ui/OptimizedImage";
import type { Locale } from "@/lib/i18n/routing";

type Tier = {
    label: "BASE" | "SILVER" | "GOLD" | "DIAMOND";
    discount: string;
    badgeBg: string;
    nights: string;
    perks: string[];
    note?: string;
};

const tiersByLocale: Record<Locale, Tier[]> = {
    ru: [
        {
            label: "BASE",
            discount: "10%",
            badgeBg: "#B3B3B3",
            nights: "от 3 ночей",
            perks: [
                "Поздний выезд*",
                "Скидка при бронировании нескольких номеров",
            ],
            note: "Станьте участником программы лояльности уже после первого визита!",
        },
        {
            label: "SILVER",
            discount: "15%",
            badgeBg: "#909090",
            nights: "от 8 ночей",
            perks: [
                "Поздний выезд*",
                "Скидка 15% на все виды услуг в ACADEMIA массаж & спа",
                "Скидка при бронировании нескольких номеров",
            ],
        },
        {
            label: "GOLD",
            discount: "20%",
            badgeBg: "#94754E",
            nights: "от 14 ночей",
            perks: [
                "Поздний выезд*",
                "Фирменный трансфер в одну сторону*",
                "Скидка 15% на все виды услуг в ACADEMIA массаж & спа",
                "Скидка при бронировании нескольких номеров",
            ],
        },
        {
            label: "DIAMOND",
            discount: "25%",
            badgeBg: "#597A87",
            nights: "от 28 ночей",
            perks: [
                "Ранний заезд и поздний выезд*",
                "Фирменный трансфер в одну сторону*",
                "Скидка 20% на все виды услуг в ACADEMIA массаж & спа",
                "Скидка при бронировании нескольких номеров",
            ],
        },
    ],
    en: [
        {
            label: "BASE",
            discount: "10%",
            badgeBg: "#B3B3B3",
            nights: "from 3 nights",
            perks: ["Late check-out*", "Discount for booking multiple rooms"],
            note: "Join the loyalty program right after your first stay!",
        },
        {
            label: "SILVER",
            discount: "15%",
            badgeBg: "#909090",
            nights: "from 8 nights",
            perks: [
                "Late check-out*",
                "15% off all ACADEMIA massage & spa services",
                "Discount for booking multiple rooms",
            ],
        },
        {
            label: "GOLD",
            discount: "20%",
            badgeBg: "#94754E",
            nights: "from 14 nights",
            perks: [
                "Late check-out*",
                "One-way signature transfer*",
                "15% off all ACADEMIA massage & spa services",
                "Discount for booking multiple rooms",
            ],
        },
        {
            label: "DIAMOND",
            discount: "25%",
            badgeBg: "#597A87",
            nights: "from 28 nights",
            perks: [
                "Early check-in and late check-out*",
                "One-way signature transfer*",
                "20% off all ACADEMIA massage & spa services",
                "Discount for booking multiple rooms",
            ],
        },
    ],
} as const;

export const restaurantSignup =
    "https://swip.one/wallet-card/restaurantsacademia?utm_source=hotels";
const previewPerks: Record<Locale, Record<Tier["label"], string[]>> = {
    ru: {
        BASE: [
            "Поздний выезд*",
            "Скидка 10% на проживание во всех отелях",
            "500 приветственных баллов на посещение ресторанов ACADEMIA",
            "Оплатите до 30% счета при первом визите",
        ],
        SILVER: [
            "Поздний выезд*",
            "Скидка 15% на проживание во всех отелях",
            "Скидка 15% на все виды услуг в ACADEMIA массаж & спа",
            "500 приветственных баллов на посещение ресторанов ACADEMIA.",
            "Оплатите до 30% счета при первом визите.",
        ],
        GOLD: [
            "Скидка 20% на проживание во всех отелях",
            "Скидка 15% на все виды услуг в ACADEMIA массаж & спа",
            "Поздний выезд*",
            "Трансфер премиум класса в одну сторону*",
            "3 000 баллов на посещение ресторанов ACADEMIA",
            "Оплачивайте баллами до 30% чека",
        ],
        DIAMOND: [
            "Скидка 25% на проживание во всех отелях",
            "Скидка 20% на все виды услуг в ACADEMIA массаж & спа",
            "Ранний заезд и поздний выезд*",
            "Трансфер премиум класса в одну сторону*",
            "5 000 баллов на посещение ресторанов ACADEMIA",
            "Оплачивайте баллами до 30% чека",
        ],
    },
    en: {
        BASE: [
            "Late check-out*",
            "10% off stays at all hotels",
            "500 welcome points to spend at ACADEMIA restaurants",
            "Pay up to 30% of your bill with points on your first visit.",
        ],
        SILVER: [
            "Late check-out*",
            "15% off stays at all hotels",
            "15% off all services at ACADEMIA Massage & Spa",
            "500 welcome points to spend at ACADEMIA restaurants",
            "Pay up to 30% of your bill with points on your first visit.",
        ],
        GOLD: [
            "20% off stays at all hotels",
            "15% off all services at ACADEMIA Massage & Spa",
            "Late check-out*",
            "One-way premium transfer*",
            "3,000 points to spend at ACADEMIA restaurants",
            "Pay up to 30% of your bill with points.",
        ],
        DIAMOND: [
            "25% off stays at all hotels",
            "20% off all services at ACADEMIA Massage & Spa",
            "Early check-in and late check-out*",
            "One-way premium transfer*",
            "5,000 points to spend at ACADEMIA restaurants",
            "Pay up to 30% of your bill with points.",
        ],
    },
};

export default function AcademiaRewards({
    locale,
    restaurantPreview = false,
    children,
}: {
    locale: Locale;
    restaurantPreview?: boolean;
    children?: React.ReactNode;
}) {
    const tiers = tiersByLocale[locale];
    const discountLabel = locale === "ru" ? "Скидка" : "Discount";
    const note =
        locale === "ru"
            ? "* данные привилегии предоставляются при наличии возможности"
            : "* these privileges are subject to availability";

    return (
        <section
            className={
                restaurantPreview
                    ? "bg-white px-6 pt-3 xl:pt-9"
                    : "bg-brand-light px-6 py-8 xl:py-12"
            }
        >
            <div className="xl:w-full xl:max-w-7xl xl:mx-auto flex flex-col gap-6 xl:gap-8">
                <StaggerContainer className="grid grid-cols-1 xl:grid-cols-4 gap-4 xl:gap-6 items-stretch">
                    {tiers.map((tier) => (
                        <StaggerItem
                            key={tier.label}
                            className={`bg-white rounded-xl overflow-hidden flex flex-col${restaurantPreview ? " border border-[#d7d4d3]" : ""}`}
                        >
                            {!restaurantPreview && (
                                <div className="p-5 flex flex-col gap-3">
                                    <p className="uppercase font-history text-xl">
                                        {discountLabel} {tier.discount}
                                    </p>
                                    <span className="font-alistair self-start text-3xl bg-brand-light rounded px-3 py-1">
                                        {tier.nights}
                                    </span>
                                </div>
                            )}
                            {/* Панель с бейджем */}
                            <div className="relative bg-[#DDDDDD] px-5 py-6 flex flex-col justify-end min-h-44">
                                {restaurantPreview && (
                                    <Image
                                        src="/images/rewards-collection.svg"
                                        width={126}
                                        height={36}
                                        alt="ACADEMIA Коллекция особняков"
                                        className="absolute top-6 left-5"
                                        unoptimized
                                    />
                                )}
                                <div
                                    className="absolute top-4 right-4 w-14 h-14 rounded-full flex items-center justify-center text-xl font-history"
                                    style={{
                                        background: tier.badgeBg,
                                        color: "#FFF",
                                    }}
                                >
                                    {tier.discount}
                                </div>
                                <p
                                    className={`font-history text-xl xl:text-2xl${restaurantPreview ? " flex flex-wrap items-center justify-between gap-1" : ""}`}
                                >
                                    {tier.label}
                                    {restaurantPreview && (
                                        <span className="font-century-v2 text-sm font-normal normal-case whitespace-nowrap bg-white rounded px-2 py-1">
                                            {tier.nights}
                                        </span>
                                    )}
                                </p>
                                <p className="text-xs text-warm-gray">
                                    ACADEMIA REWARDS
                                </p>
                            </div>

                            {/* Привилегии */}
                            <div
                                className={
                                    restaurantPreview
                                        ? "flex flex-1 flex-col gap-4 px-4 py-6"
                                        : "p-5 flex flex-col gap-3 flex-1"
                                }
                            >
                                {restaurantPreview && (
                                    <h3 className="font-bold text-base uppercase">
                                        {locale === "ru"
                                            ? "Привилегии"
                                            : "Privileges"}
                                    </h3>
                                )}
                                <ul
                                    className={
                                        restaurantPreview
                                            ? "flex flex-col gap-4 leading-normal"
                                            : "flex flex-col gap-3"
                                    }
                                >
                                    {(restaurantPreview
                                        ? previewPerks[locale][tier.label]
                                        : tier.perks
                                    ).map((perk) => (
                                        <li
                                            key={perk}
                                            className="flex items-start gap-2"
                                        >
                                            <span className="mt-2 w-1 h-1 rounded-full bg-current shrink-0" />
                                            <span>{perk}</span>
                                        </li>
                                    ))}
                                </ul>
                                {restaurantPreview &&
                                    (tier.label === "BASE" ||
                                        tier.label === "SILVER") && (
                                        <p>
                                            {locale === "ru"
                                                ? "Бонус доступен после "
                                                : "Your bonus is available after "}
                                            <a
                                                href={restaurantSignup}
                                                className="text-brand-red underline underline-offset-2"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {locale === "ru"
                                                    ? "регистрации"
                                                    : "registration"}
                                            </a>
                                        </p>
                                    )}
                                {!restaurantPreview && tier.note && (
                                    <p className="text-warm-gray">
                                        {tier.note}
                                    </p>
                                )}
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                <p className="text-warm-gray">
                    {note}
                    {restaurantPreview && "."}
                </p>
                {children}
            </div>
        </section>
    );
}
