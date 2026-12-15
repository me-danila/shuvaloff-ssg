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
    mobileImageGradient = true,
    imageGradient = false,
    buttons,
}: DarkHeroSectionProps) {
    const orderLabel = locale === "ru" ? "Заказать" : "Order";
    const detailsLabel = locale === "ru" ? "Подробнее" : "Details";
    const mobileImage = imageMobile ?? image;

    return (
        <section className="relative bg-zinc-950 text-white overflow-hidden">
            {/* MOBILE: фото снизу 55% */}
            <div className="absolute inset-x-0 bottom-0 h-[55%] xl:hidden">
                <Image
                    src={mobileImage.src}
                    unoptimized={mobileImage.unoptimized}
                    alt={mobileImage.alt}
                    fill
                    sizes="100vw"
                    loading="lazy"
                    className={`object-cover ${imageMobile?.position ? `object-${imageMobile.position}` : "object-top"}`}
                />
                {mobileImageGradient ? (
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "linear-gradient(180deg, #161113 0%, rgba(21,17,19,0.85) 10%, rgba(20,16,19,0.4) 65%, rgba(20,16,19,0) 100%)",
                        }}
                    />
                ) : null}
            </div>

            {/* DESKTOP: фото на весь блок */}
            <Parallax
                className="hidden xl:block absolute inset-0 h-full w-full"
                offset={100}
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
                className={`relative z-10 px-6 pt-12 pb-64 xl:pb-40 xl:px-20 xl:pt-20 ${sizeClass[size]} flex flex-col gap-8`}
            >
                {blocks.map((block, index) => (
                    <div
                        key={block.paragraphs[0]}
                        className="flex flex-col gap-4"
                    >
                        <FadeUp delay={index * 0.1}>
                            <h3 className="mt-4 font-history text-2xl xl:text-4xl uppercase leading-tight">
                                {block.title}
                            </h3>
                        </FadeUp>
                        <div className="flex flex-col gap-4">
                            {block.paragraphs.map((text, i) => (
                                <FadeUp
                                    key={text}
                                    delay={index * 0.1 + (i + 1) * 0.1}
                                >
                                    <p className="text-zinc-300 leading-relaxed">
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
