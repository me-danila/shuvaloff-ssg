import type React from "react";
import Button from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/Motion";
import Image from "@/components/ui/OptimizedImage";
import { Parallax } from "@/components/ui/Parallax";
import { type Locale, localizeHref } from "@/lib/i18n/routing";

type ContentBlock = {
    title: React.ReactNode;
    paragraphs: string[];
};

type DarkHeroSectionProps = {
    locale: Locale;
    blocks: ContentBlock[];
    image: {
        src: string;
        alt: string;
        unoptimized?: boolean;
        position?: string;
    };
    imageMobile?: {
        src: string;
        alt: string;
        position?: string;
        unoptimized?: boolean;
    };
    size?: "xl" | "2xl" | "3xl";
    compact?: boolean;
    mobileImageGradient?: boolean;
    imageGradient?: boolean;
    buttons?: { orderHref: string; detailsHref: string };
};

const sizeClass: Record<NonNullable<DarkHeroSectionProps["size"]>, string> = {
    xl: "xl:max-w-xl",
    "2xl": "xl:max-w-2xl",
    "3xl": "xl:max-w-3xl",
};

export default function DarkHeroSection({
    locale,
    blocks,
    image,
    imageMobile,
    size = "xl",
    compact = false,
    mobileImageGradient = true,
    imageGradient = false,
    buttons,
}: DarkHeroSectionProps) {
    const orderLabel = locale === "ru" ? "Заказать" : "Order";
    const detailsLabel = locale === "ru" ? "Подробнее" : "Details";
    const mobileImage = imageMobile ?? image;

    return (
        <section
            className={`relative bg-zinc-950 text-white overflow-hidden${compact ? " max-sm:flex max-sm:flex-col" : ""}`}
        >
            {/* В Rewards чёрное поле занимает верхние 447 из 1983 px.
                Убираем его из потока, переход заканчивается выше лица. */}
            <div
                className={
                    compact
                        ? "relative max-sm:order-last max-sm:aspect-[1647/1983] max-sm:-mt-[27%] max-sm:[mask-image:linear-gradient(transparent_22.5%,#00000012_24.5%,#00000040_27%,#00000080_29.25%,#000000bf_31.5%,#000000ed_34%,black_36%)] sm:absolute sm:inset-x-0 sm:bottom-0 sm:h-[60%] min-[960px]:hidden"
                        : "absolute inset-x-0 bottom-0 h-[55%] xl:hidden"
                }
            >
                <Image
                    src={mobileImage.src}
                    unoptimized={mobileImage.unoptimized}
                    alt={mobileImage.alt}
                    fill
                    sizes="100vw"
                    loading="lazy"
                    className={`object-cover ${compact ? "max-sm:object-contain" : ""} ${imageMobile?.position ? `object-${imageMobile.position}` : "object-top"}`}
                />
                {mobileImageGradient ? (
                    <div
                        className={
                            compact
                                ? "absolute inset-0 max-sm:hidden"
                                : "absolute inset-0"
                        }
                        style={{
                            background: compact
                                ? "linear-gradient(180deg, #09090b 0%, rgba(9,9,11,.72) 58%, rgba(9,9,11,.62) 84%, transparent)"
                                : "linear-gradient(180deg, #161113 0%, rgba(21,17,19,0.85) 10%, rgba(20,16,19,0.4) 65%, rgba(20,16,19,0) 100%)",
                        }}
                    />
                ) : null}
            </div>

            {/* DESKTOP: фото на весь блок */}
            <Parallax
                className={
                    compact
                        ? "hidden min-[960px]:block absolute inset-0 h-full w-full"
                        : "hidden xl:block absolute inset-0 h-full w-full"
                }
                offset={compact ? 0 : 100}
            >
                <Image
                    src={image.src}
                    unoptimized={image.unoptimized}
                    style={{ objectPosition: image.position }}
                    alt={image.alt}
                    fill
                    sizes="100vw"
                    loading="lazy"
                    className="object-cover"
                />
                {compact && (
                    <div className="absolute inset-0 bg-linear-to-r from-black/50 via-black/30 to-transparent min-[1200px]:hidden" />
                )}
                {imageGradient ? (
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                "linear-gradient(#161113, rgba(21,17,19,0.51), rgba(20,16,19,0))",
                        }}
                    />
                ) : null}
            </Parallax>

            {/* Контент */}
            <div
                className={
                    compact
                        ? "relative z-10 mx-auto flex w-full max-w-[600px] flex-col justify-center gap-5 px-5 pt-6 pb-16 max-sm:pb-6 min-[640px]:min-h-[487px] min-[640px]:gap-8 min-[640px]:px-0 min-[640px]:py-8 min-[960px]:ml-[max(24px,calc((100%_-_1200px)/2))] min-[960px]:min-h-[543px]"
                        : `relative z-10 px-6 pt-12 pb-64 xl:pb-40 xl:px-20 xl:pt-20 ${sizeClass[size]} flex flex-col gap-8`
                }
            >
                {blocks.map((block, index) => (
                    <div
                        key={block.paragraphs[0]}
                        className={
                            compact
                                ? "flex flex-col gap-2"
                                : "flex flex-col gap-4"
                        }
                    >
                        <FadeUp delay={index * 0.1}>
                            <h3
                                className={
                                    compact
                                        ? "font-history uppercase text-xl leading-7 min-[480px]:text-2xl min-[480px]:leading-[34px] sm:text-4xl sm:leading-[50px]"
                                        : "mt-4 font-history text-2xl xl:text-4xl uppercase leading-tight"
                                }
                            >
                                {block.title}
                            </h3>
                        </FadeUp>
                        <div className="flex flex-col gap-4">
                            {block.paragraphs.map((text, i) => (
                                <FadeUp
                                    key={text}
                                    delay={index * 0.1 + (i + 1) * 0.1}
                                >
                                    <p
                                        className={
                                            compact
                                                ? "text-white text-sm leading-5 sm:text-base sm:leading-[25px]"
                                                : "text-zinc-300 leading-relaxed"
                                        }
                                    >
                                        {text}
                                    </p>
                                </FadeUp>
                            ))}
                        </div>
                    </div>
                ))}

                {buttons && (
                    <div className="flex items-center gap-2">
                        <Button
                            href={localizeHref(`${buttons.orderHref}`, locale)}
                            variant="primary"
                            size="sm"
                            className="shrink-0 xl:px-6"
                        >
                            {orderLabel}
                        </Button>
                        <Button
                            href={localizeHref(
                                `${buttons.detailsHref}`,
                                locale,
                            )}
                            variant="primary-outline"
                            size="sm"
                            className="shrink-0 xl:px-6"
                        >
                            {detailsLabel}
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}
