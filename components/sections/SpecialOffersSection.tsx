"use client";

import {
    ArrowLeftIcon,
    ArrowRightIcon,
    CalendarBlankIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/Motion";
import Image from "@/components/ui/OptimizedImage";
import type { Sale } from "@/data/SalesData";
import { type Locale, localizeHref } from "@/lib/i18n/routing";
import { nbsp } from "@/lib/typography";

const sectionCopy = {
    ru: {
        title: "Специальные предложения",
        scenariosTitle: nbsp("Атмосферные сценарии отдыха в особняке"),
        scenariosIntro: nbsp(
            "Мы продумали все детали: от гастрономического путешествия сквозь время до возможности замедлиться, отдохнуть от суеты и услышать настоящий голос города вне\u00A0времени.",
        ),
        book: "Забронировать",
        more: "Подробнее",
    },
    en: {
        title: "Special Offers",
        scenariosTitle: "Ways to experience the mansion",
        scenariosIntro:
            "We’ve thought of every detail, from a culinary journey through time to a chance to slow down, leave the bustle behind and hear the timeless voice of the city.",
        book: "Book now",
        more: "Details",
    },
} as const;

const renderSaleSubtitle = (subtitle: string) => {
    if (subtitle === "Привилегии для именинников и скидка 20%") {
        return (
            <>
                Привилегии для именинников
                <br />и скидка 20%
            </>
        );
    }

    return subtitle;
};

const cardHeading =
    "font-history text-xl uppercase leading-tight xl:text-[21px]";
const cardDescription = "text-sm leading-6 xl:text-base";
const cardButton = "xl:px-8 xl:py-3 xl:text-base";

export default function SpecialOffersSection({
    scenarios,
    sales,
    locale,
}: {
    scenarios?: boolean;
    sales: Sale[];
    locale: Locale;
}) {
    const copy = sectionCopy[locale];
    const displayText = (text: string) => (locale === "ru" ? nbsp(text) : text);
    const arrowClass =
        "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-stone-600 transition-colors duration-300 active:bg-[#5c1f26] active:text-white bg-white hover:bg-stone-100";
    const trackRef = useRef<HTMLDivElement>(null);
    const activeIndexRef = useRef(0);
    const programmaticScrollRef = useRef(false);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const step = () => {
        const track = trackRef.current;
        if (!track) return 0;
        const first = track.children[0] as HTMLElement | undefined;
        if (!first) return 0;
        return first.offsetWidth + 16; // gap-4
    };

    const maxIndex = () => {
        const track = trackRef.current;
        const s = step();
        if (!track || !s) return 0;

        return Math.max(
            0,
            Math.round((track.scrollWidth - track.clientWidth) / s),
        );
    };

    const scrollLeftForIndex = (index: number) => {
        const track = trackRef.current;
        const s = step();
        if (!track || !s) return 0;

        return Math.min(index * s, track.scrollWidth - track.clientWidth);
    };

    const handleScroll = () => {
        const track = trackRef.current;
        if (!track || programmaticScrollRef.current) return;
        const s = step();
        if (!s) return;

        activeIndexRef.current = Math.min(
            maxIndex(),
            Math.max(0, Math.round(track.scrollLeft / s)),
        );
    };

    const go = (dir: -1 | 1) => {
        const track = trackRef.current;
        if (!track) return;

        const lastIndex = maxIndex();
        const current = Math.min(
            lastIndex,
            Math.max(0, activeIndexRef.current),
        );
        const next =
            dir === 1
                ? current >= lastIndex
                    ? 0
                    : current + 1
                : current <= 0
                  ? lastIndex
                  : current - 1;

        activeIndexRef.current = next;
        programmaticScrollRef.current = true;
        track.scrollTo({
            left: scrollLeftForIndex(next),
            behavior: "smooth",
        });

        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
            programmaticScrollRef.current = false;
        }, 450);
    };

    return (
        <section
            id={scenarios ? "scenarios" : undefined}
            className={`-mt-6 bg-[#ededeb] ${scenarios ? "scroll-mt-14 pt-4 pb-10 xl:scroll-mt-32" : "pt-10 pb-6 xl:pt-16 xl:pb-8"}`}
        >
            <div className="mx-auto max-w-7xl px-6 xl:px-0">
                <FadeUp>
                    <h2 className="text-center text-[#3d2b22]">
                        {scenarios ? copy.scenariosTitle : copy.title}
                    </h2>
                    {scenarios && (
                        <p className="mx-auto mt-2 max-w-3xl text-center text-[#372a24]">
                            {copy.scenariosIntro}
                        </p>
                    )}
                </FadeUp>

                <div
                    ref={trackRef}
                    onScroll={handleScroll}
                    className={`flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar ${scenarios ? "mt-4" : "mt-8 xl:mt-12"}`}
                >
                    {sales.map((sale) => {
                        const isExternal = !sale.bookingUrl.startsWith("/");
                        const isDetails =
                            sale.actionType === "details" || isExternal;
                        const href = isExternal
                            ? sale.bookingUrl
                            : localizeHref(sale.bookingUrl, locale);
                        const scenario = scenarios ? sale.scenario : undefined;
                        const detailsButton = sale.detailsUrl ? (
                            <Button
                                href={localizeHref(sale.detailsUrl, locale)}
                                variant="primary-outline"
                                size="xl"
                                className={cardButton}
                            >
                                {copy.more}
                            </Button>
                        ) : null;
                        return (
                            <article
                                key={sale.title}
                                className={`flex snap-start flex-col overflow-hidden rounded-[4px] bg-white text-center ${scenario ? "pb-4 w-full shrink-0 sm:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-2rem)/3)]" : "pb-7 min-w-full xl:min-w-[calc((100%-3rem)/4)]"}`}
                            >
                                <h3
                                    className={`flex justify-center px-4 text-[#372a24] ${cardHeading} ${scenario ? "min-h-18 items-start py-2" : "h-[6.5rem] items-start py-5"}`}
                                >
                                    <a
                                        href={href}
                                        target={
                                            isExternal ? "_blank" : undefined
                                        }
                                        rel={
                                            isExternal
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className={`transition-colors hover:text-brand-red ${scenario ? "text-balance" : ""}`}
                                    >
                                        {scenario
                                            ? displayText(sale.title)
                                            : sale.title}
                                    </a>
                                </h3>
                                <a
                                    href={href}
                                    target={isExternal ? "_blank" : undefined}
                                    rel={
                                        isExternal
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    aria-label={sale.title}
                                    className="relative block aspect-[16/11] w-full overflow-hidden"
                                >
                                    <Image
                                        src={scenario?.imgUrl ?? sale.imgUrl}
                                        alt={sale.title}
                                        fill
                                        sizes={
                                            scenario
                                                ? "(min-width: 1280px) 416px, (min-width: 640px) 50vw, 100vw"
                                                : "(max-width: 1200px) 90vw, 25vw"
                                        }
                                        className="object-cover"
                                        style={{
                                            objectPosition:
                                                scenario?.objectPosition ??
                                                sale.mediaObjectPosition,
                                        }}
                                    />
                                    {scenario && (
                                        <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1 text-sm leading-6 text-brand-brown xl:text-base">
                                            {scenario.season}
                                        </span>
                                    )}
                                </a>
                                <p
                                    className={`flex-1 px-5 text-[#372a24] ${cardDescription} ${scenario ? "mt-3 text-balance" : "mt-5"}`}
                                >
                                    {scenario
                                        ? displayText(scenario.description)
                                        : renderSaleSubtitle(sale.subtitle)}
                                </p>
                                {scenario?.period && (
                                    <p className="mt-2 flex items-center justify-center gap-2 text-sm text-brand-brown">
                                        <CalendarBlankIcon
                                            size={16}
                                            aria-hidden="true"
                                        />
                                        {displayText(scenario.period)}
                                    </p>
                                )}
                                <div
                                    className={`flex items-center gap-2 ${scenario ? "mt-3 justify-center px-2 [&>a]:px-2 xl:[&>a]:px-6" : "mt-6 flex-col px-5"}`}
                                >
                                    {!scenario && detailsButton}
                                    <Button
                                        href={href}
                                        target={
                                            isExternal ? "_blank" : undefined
                                        }
                                        variant={"primary"}
                                        size="xl"
                                        className={cardButton}
                                    >
                                        {isDetails ? copy.more : copy.book}
                                    </Button>
                                    {scenario && detailsButton}
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div
                    className={`flex items-center justify-center gap-6 ${scenarios ? "mt-3" : "mt-8 xl:mt-10"}`}
                >
                    <button
                        type="button"
                        aria-label={
                            locale === "ru" ? "Предыдущая карточка" : "Previous"
                        }
                        onClick={() => go(-1)}
                        className={arrowClass}
                    >
                        <ArrowLeftIcon size={20} weight="light" />
                    </button>
                    <button
                        type="button"
                        aria-label={
                            locale === "ru" ? "Следующая карточка" : "Next"
                        }
                        onClick={() => go(1)}
                        className={arrowClass}
                    >
                        <ArrowRightIcon size={20} weight="light" />
                    </button>
                </div>
            </div>
        </section>
    );
}
