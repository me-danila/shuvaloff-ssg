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

const sectionCopy = {
    ru: {
        title: "Специальные предложения",
        book: "Забронировать",
        more: "Подробнее",
    },
    en: { title: "Special Offers", book: "Book now", more: "Details" },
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
const cardDescription = "mt-5 text-sm leading-6 xl:text-base";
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
    const arrowClass = `flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-stone-600 transition-colors duration-300 active:bg-[#5c1f26] active:text-white ${scenarios ? "bg-stone-100 hover:bg-stone-200" : "bg-white hover:bg-stone-100"}`;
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
            className={`-mt-6 py-10 xl:py-16 ${scenarios ? "scroll-mt-16 xl:scroll-mt-36" : "bg-[#ededeb]"}`}
        >
            <div className="mx-auto max-w-7xl px-6 xl:px-0">
                <FadeUp>
                    <h2 className="text-center text-[#3d2b22]">
                        {scenarios
                            ? "Атмосферные сценарии отдыха в особняке"
                            : copy.title}
                    </h2>
                </FadeUp>

                <div
                    ref={trackRef}
                    onScroll={handleScroll}
                    className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar xl:mt-12"
                >
                    {sales.map((sale) => {
                        const isExternal = !sale.bookingUrl.startsWith("/");
                        const isDetails =
                            sale.actionType === "details" || isExternal;
                        const href = isExternal
                            ? sale.bookingUrl
                            : localizeHref(sale.bookingUrl, locale);
                        if (scenarios && sale.scenario) {
                            const { season, period, description } =
                                sale.scenario;
                            return (
                                <article
                                    key={sale.title}
                                    className="relative isolate flex min-h-[480px] w-full shrink-0 snap-start flex-col items-start overflow-hidden rounded-[4px] bg-[#30251e] p-6 text-white sm:w-[calc((100%-1rem)/2)] xl:min-h-[510px] xl:w-[calc((100%-2rem)/3)]"
                                >
                                    <div
                                        className={`absolute inset-x-0 top-0 -z-20 ${sale.scenario.panoramic ? "h-[74%]" : "h-full"}`}
                                    >
                                        {sale.scenario.panoramic && (
                                            <Image
                                                src={sale.imgUrl}
                                                alt=""
                                                fill
                                                sizes="(min-width: 1280px) 416px, (min-width: 640px) 50vw, 100vw"
                                                className="origin-top translate-y-8 -scale-y-100 object-cover"
                                                style={{
                                                    objectPosition:
                                                        sale.scenario
                                                            .objectPosition,
                                                }}
                                            />
                                        )}
                                        <Image
                                            src={sale.imgUrl}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1280px) 416px, (min-width: 640px) 50vw, 100vw"
                                            className={
                                                sale.scenario.panoramic
                                                    ? "translate-y-8 object-cover mask-b-from-70% mask-b-to-100%"
                                                    : "object-cover"
                                            }
                                            style={{
                                                objectPosition:
                                                    sale.scenario
                                                        .objectPosition,
                                            }}
                                        />
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/45 to-black/20"
                                    />
                                    <span className="mb-auto self-start rounded-lg bg-black/40 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                                        {season}
                                    </span>
                                    <h3 className={`mt-12 ${cardHeading}`}>
                                        {sale.title}
                                    </h3>
                                    <p className={cardDescription}>
                                        {description}
                                    </p>
                                    {period && (
                                        <p className="mt-4 flex items-center gap-2 text-xs font-normal">
                                            <CalendarBlankIcon
                                                className="shrink-0 translate-y-px"
                                                size={16}
                                                aria-hidden="true"
                                            />
                                            {period}
                                        </p>
                                    )}
                                    <div className="mt-6 flex max-w-full gap-2 whitespace-nowrap [&>a]:px-2 min-[360px]:[&>a]:px-3 xl:[&>a]:px-6">
                                        <Button
                                            href={href}
                                            size="xl"
                                            className={cardButton}
                                        >
                                            {copy.book}
                                        </Button>
                                        {sale.detailsUrl && (
                                            <Button
                                                variant="primary-outline"
                                                size="xl"
                                                className={`border-white! text-white! ${cardButton}`}
                                                href={sale.detailsUrl}
                                            >
                                                {copy.more}
                                            </Button>
                                        )}
                                    </div>
                                </article>
                            );
                        }
                        return (
                            <article
                                key={sale.title}
                                className="flex min-w-full snap-start flex-col overflow-hidden rounded-[4px] bg-white pb-7 text-center xl:min-w-[calc((100%-3rem)/4)]"
                            >
                                <h3
                                    className={`flex h-[6.5rem] items-start justify-center px-4 py-5 text-[#372a24] ${cardHeading}`}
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
                                        className="transition-colors hover:text-brand-red"
                                    >
                                        {sale.title}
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
                                        src={sale.imgUrl}
                                        alt={sale.title}
                                        fill
                                        sizes="(max-width: 1200px) 90vw, 25vw"
                                        className="object-cover"
                                        style={
                                            sale.mediaObjectPosition
                                                ? {
                                                      objectPosition:
                                                          sale.mediaObjectPosition,
                                                  }
                                                : undefined
                                        }
                                    />
                                </a>
                                <p
                                    className={`flex-1 px-5 text-[#372a24] ${cardDescription}`}
                                >
                                    {renderSaleSubtitle(sale.subtitle)}
                                </p>
                                <div className="mt-6 flex flex-col items-center gap-2 px-5">
                                    {sale.detailsUrl ? (
                                        <Button
                                            href={localizeHref(
                                                sale.detailsUrl,
                                                locale,
                                            )}
                                            variant="primary-outline"
                                            size="xl"
                                            className={cardButton}
                                        >
                                            {copy.more}
                                        </Button>
                                    ) : null}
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
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="mt-8 flex items-center justify-center gap-6 xl:mt-10">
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
