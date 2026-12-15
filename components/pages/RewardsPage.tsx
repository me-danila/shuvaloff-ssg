import BookingForm from "@/components/sections/BookingForm";
import ContactsSection from "@/components/sections/ContactsSection";
import DarkHeroSection from "@/components/sections/DarkHeroSection";
import StructuredData from "@/components/seo/StructuredData";
import AcademiaRewards, {
    formatPoints,
    restaurantGroups,
    restaurantRewards,
    restaurantSignup,
} from "@/components/ui/AcademiaRewards";
import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";
import { FadeUp } from "@/components/ui/Motion";
import type { Locale } from "@/lib/i18n/routing";
import { buildWebPageSchema } from "@/lib/seo/schema";

type RewardsCopy = {
    title: string;
    subtitle: string;
    intro: React.ReactNode;
    loyaltyTitle: string;
    loyaltyParagraph: string;
    registerTitle: string;
    registerParagraph: string;
    restaurantTitle: string;
    restaurantIntro: string;
    restaurantRate: string;
    restaurantDescription: string;
    automatic: string;
    onRegistration: string;
    registerLabel: string;
    restaurantNote: string;
    pathTitle: string;
    pathText: string;
    joinLabel: string;
};

const copyByLocale: Record<Locale, RewardsCopy> = {
    ru: {
        title: "Программа особых привилегий",
        subtitle: "Academia Rewards",
        intro: (
            <>
                Путешествие запоминается не&nbsp;только маршрутами
                и&nbsp;встречами, но&nbsp;и&nbsp;тем, где вы&nbsp;отдыхаете.
                Проживание в&nbsp;особняке ACADEMIA&nbsp;&mdash; это больше, чем
                просто номер в&nbsp;гостинице. Это атмосфера, в&nbsp;которой
                рождается настроение всей поездки: комфорт, внимание
                к&nbsp;деталям и&nbsp;доступ к&nbsp;особым привилегиям делают
                каждый день путешествия действительно запоминающимся.
            </>
        ),
        loyaltyTitle: "ПРОГРАММА ЛОЯЛЬНОСТИ ACADEMIA REWARDS",
        loyaltyParagraph:
            "Здесь забота о вас — не формальность, а знак особого статуса. Каждый гость получает индивидуальные условия бронирования, а набор привилегий соответствует ожиданиям самых взыскательных путешественников.",
        registerTitle: "Регистрация займет всего минуту,",
        registerParagraph:
            "а с первой ночи начинается ваш путь к высококлассному уровню гостеприимства: чем больше путешествуете с ACADEMIA, тем больше внимания и приятных открытий ждет вас в каждом отеле нашей сети.",
        restaurantTitle: "Бонусы в ресторанах ACADEMIA",
        restaurantIntro:
            "Оплачивайте баллами до 30% счета в любом ресторане ACADEMIA.",
        restaurantRate: "1 балл = 1 ₽",
        restaurantDescription:
            "Откройте для себя мир гастрономии ACADEMIA и дополните ваш отдых классической кухней в графском особняке, французским акцентом в брассери или итальянским аккордом с видом на Фонтанку.",
        automatic: "Автоматически",
        onRegistration: "При регистрации",
        registerLabel: "ЗАРЕГИСТРИРОВАТЬСЯ",
        restaurantNote: "Бонусы не суммируются с другими акциями и скидками.",
        pathTitle: "Ваш путь привилегий",
        pathText:
            "Присоединяйтесь к ACADEMIA REWARDS, бронируйте проживание в наших отелях и почувствуйте атмосферу, в которой рождается настроение всей поездки: высокий сервис, внимание к деталям и доступ к особым привилегиям.",
        joinLabel: "ПРИСОЕДИНИТЬСЯ К ПРОГРАММЕ ЛОЯЛЬНОСТИ",
    },
    en: {
        title: "A program of special privileges",
        subtitle: "Academia Rewards",
        intro: (
            <>
                A memorable trip is shaped not only by routes and meetings, but
                also by where you stay. A stay at the ACADEMIA mansion is more
                than just a hotel room. It is an atmosphere that defines your
                journey: comfort, attention to detail, and access to special
                privileges make every travel day truly memorable.
            </>
        ),
        loyaltyTitle: "ACADEMIA REWARDS LOYALTY PROGRAM",
        loyaltyParagraph:
            "Here, caring for you is not a formality but a mark of special status. Every guest receives personalized booking conditions, and the set of privileges meets the expectations of even the most discerning travelers.",
        registerTitle: "Registration takes just a minute,",
        registerParagraph:
            "and from the very first night your path to premium hospitality begins: the more you travel with ACADEMIA, the more attention and delightful discoveries await you at every hotel in our collection.",
        restaurantTitle: "ACADEMIA restaurant rewards",
        restaurantIntro:
            "Pay up to 30% of your bill with points at any ACADEMIA restaurant.",
        restaurantRate: "1 point = ₽1",
        restaurantDescription:
            "Discover ACADEMIA dining during your stay. Enjoy classic cuisine in a count’s mansion, a taste of France at our brasserie or Italian flavours overlooking the Fontanka River.",
        automatic: "Automatically",
        onRegistration: "On registration",
        registerLabel: "REGISTER",
        restaurantNote:
            "Points cannot be combined with other offers or discounts.",
        pathTitle: "Your privilege journey",
        pathText:
            "Join ACADEMIA REWARDS, book stays at our hotels, and experience the atmosphere that sets the tone for your entire trip: high service standards, attention to detail, and access to special privileges.",
        joinLabel: "JOIN THE LOYALTY PROGRAM",
    },
};

const seo = {
    ru: {
        name: "Программа лояльности",
        description:
            "Программа лояльности ACADEMIA REWARDS с привилегиями для гостей отелей сети ACADEMIA",
        crumbs: ["Главная"],
    },
    en: {
        name: "Loyalty Program",
        description:
            "The ACADEMIA REWARDS loyalty program with special privileges for guests of ACADEMIA hotels.",
        crumbs: ["Home"],
    },
} as const;

const CRUMB_PATHS = ["/"];

export default function RewardsPage({
    locale,
    restaurantPreview = false,
}: {
    locale: Locale;
    restaurantPreview?: boolean;
}) {
    const copy = copyByLocale[locale];
    const path = restaurantPreview ? "/rewards-tg57/" : "/rewards/";
    const registrationUrl = `https://guest.travelline.ru/guest-account/41018/profile/login${locale === "en" ? "?lang=en" : ""}`;

    return (
        <main className="flex flex-col gap-6">
            <StructuredData
                data={buildWebPageSchema({
                    locale,
                    path,
                    name: seo[locale].name,
                    description: seo[locale].description,
                    breadcrumbs: [
                        ...seo[locale].crumbs.map((name, i) => ({
                            name,
                            path: CRUMB_PATHS[i],
                        })),
                        { name: seo[locale].name, path },
                    ],
                })}
            />
            <section className="flex flex-col gap-4 mx-6 my-2 xl:max-w-7xl xl:mx-auto">
                <FadeUp className="xl:text-center">
                    <h1>{copy.title}</h1>
                </FadeUp>
                <FadeUp
                    delay={0.1}
                    className="-mt-2 font-alistair text-2xl xl:text-[40px] xl:max-w-4xl xl:mx-auto xl:text-center xl:-mt-4"
                >
                    {copy.subtitle}
                </FadeUp>
                <FadeUp
                    delay={0.2}
                    className="mt-2 xl:mt-4 xl:text-center xl:max-w-3xl"
                >
                    <p>{copy.intro}</p>
                </FadeUp>
            </section>
            <BookingForm />
            <DarkHeroSection
                locale={locale}
                imageMobile={{
                    unoptimized: restaurantPreview || undefined,
                    src: restaurantPreview
                        ? "/images/rewards-mobile.webp"
                        : "https://academia.spb.ru/wp-content/uploads/2026/03/4-1.png",
                    alt: "ACADEMIA REWARDS",
                }}
                image={{
                    position: restaurantPreview ? "70% center" : undefined,
                    unoptimized: restaurantPreview || undefined,
                    src: restaurantPreview
                        ? "/images/rewards-wide.webp"
                        : "https://academia.spb.ru/wp-content/uploads/2026/03/d32fcd65cc116fb595757b63897e833e4ed4caf6.png",
                    alt: "ACADEMIA REWARDS",
                }}
                size="3xl"
                blocks={[
                    {
                        title: copy.loyaltyTitle,
                        paragraphs: [copy.loyaltyParagraph],
                    },
                    {
                        title: copy.registerTitle,
                        paragraphs: [copy.registerParagraph],
                    },
                ]}
            />
            <section className="flex flex-col gap-4 m-6 text-center xl:max-w-4xl items-center xl:mx-auto xl:my-8 xl:gap-6">
                <FadeUp>
                    <h2>{copy.pathTitle}</h2>
                </FadeUp>
                <FadeUp delay={0.1}>
                    <p className="mb-4">{copy.pathText}</p>
                </FadeUp>
                <FadeUp delay={0.2}>
                    <Button
                        href={registrationUrl}
                        target="_blank"
                        variant="primary"
                    >
                        {copy.joinLabel}
                    </Button>
                </FadeUp>
            </section>
            {restaurantPreview && (
                <section className="mx-auto grid w-full max-w-7xl items-center gap-6 px-6 pt-2 pb-8 xl:grid-cols-[5fr_6fr] xl:gap-x-12 xl:gap-y-5 xl:px-0 xl:pb-10">
                    <div className="flex flex-col gap-3">
                        <h2 className="text-xl xl:text-2xl">
                            {copy.restaurantTitle}
                        </h2>
                        <p>
                            {copy.restaurantIntro}
                            <br />
                            {copy.restaurantRate}
                        </p>
                        <p>{copy.restaurantDescription}</p>
                        <p className="text-sm">{copy.restaurantNote}</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 xl:row-span-2">
                        {restaurantGroups.map(({ tiers, registration }) => (
                            <div
                                key={tiers[0]}
                                className="rounded-xl bg-brand-light p-4 xl:p-6"
                            >
                                <h3 className="text-base text-brand-red">
                                    {registration
                                        ? copy.onRegistration
                                        : copy.automatic}
                                </h3>
                                <dl className="mt-2 divide-y divide-black/15">
                                    {tiers.map((label) => (
                                        <div
                                            key={label}
                                            className="flex justify-between gap-2 py-2 last:pb-0"
                                        >
                                            <dt>{label}</dt>
                                            <dd className="font-bold">
                                                {formatPoints(
                                                    restaurantRewards[label],
                                                    locale,
                                                )}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        ))}
                    </div>
                    <div className="justify-self-start">
                        <Button
                            href={restaurantSignup}
                            target="_blank"
                            variant="primary"
                        >
                            {copy.registerLabel}
                        </Button>
                    </div>
                </section>
            )}
            <AcademiaRewards
                locale={locale}
                restaurantPreview={restaurantPreview}
            >
                {restaurantPreview && (
                    <div className="self-center">
                        <Button
                            href={registrationUrl}
                            target="_blank"
                            variant="primary"
                        >
                            {copy.registerLabel}
                        </Button>
                    </div>
                )}
            </AcademiaRewards>
            <Divider />
            <ContactsSection />
        </main>
    );
}
