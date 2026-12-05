"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import ServiceOrderButton from "@/components/ui/modals/ServiceOrderButton";
import styles from "./ServiceGallery.module.css";

const media = "/media/service-gallery";
const tiles = [
    { name: "spa", alt: "Процедура ухода за лицом в спа особняка" },
    { name: "pets", alt: "Гостья с пуделем за столом в особняке" },
    { name: "breakfast", alt: "Сервированный стол с лилиями и десертами" },
    {
        name: "mansion",
        alt: "Гостей встречают в особняке ACADEMIA Шувалова",
        video: `${media}/mansion.mp4`,
    },
    { name: "business", alt: "Гость работает с планшетом в номере" },
    {
        name: "facade",
        alt: "Исторический вид особняка Шувалова",
        video: "https://static.academia.spb.ru/video/shuvaloff-historic-view.mp4",
    },
    { name: "wedding", alt: "Свадьба в особняке Шувалова" },
    {
        name: "tea",
        alt: "Чайная церемония с десертами в особняке Шувалова",
        video: `${media}/tea.mp4`,
    },
];

export default function ServiceGallery() {
    const grid = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const videos = grid.current?.querySelectorAll("video");
        if (!videos) return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                const video = entry.target as HTMLVideoElement;
                if (entry.isIntersecting && !motion.matches) {
                    if (!video.src) video.src = video.dataset.src ?? "";
                    void video.play().catch(() => {});
                } else video.pause();
            }
        });
        function observe() {
            observer.disconnect();
            videos?.forEach((video) => {
                video.pause();
                if (!motion.matches) observer.observe(video);
            });
        }
        observe();
        motion.addEventListener("change", observe);
        return () => {
            observer.disconnect();
            motion.removeEventListener("change", observe);
        };
    }, []);

    return (
        <section
            id="service-gallery"
            aria-labelledby="service-gallery-title"
            className={styles.section}
        >
            <div className={styles.intro}>
                <h2 id="service-gallery-title">
                    Сервис, который становится главой вашей истории
                </h2>
                <div className={styles.copy}>
                    <p>
                        Каждый момент вашего пребывания — это маленькая история,
                        наполненная вниманием, уютом и заботой.
                    </p>
                    <p>
                        В ACADEMIA гостеприимство становится частью вашей
                        истории. Мы знаем, что путешествие — это не только
                        дорога, но и эмоции, которые остаются с вами надолго.
                    </p>
                </div>
                <div className={styles.actions}>
                    <ServiceOrderButton>Заказать услугу</ServiceOrderButton>
                    <Button href="/services/" variant="primary-outline">
                        Все услуги
                    </Button>
                </div>
            </div>
            <div className={styles.grid} ref={grid}>
                {tiles.map(({ name, alt, video }) => (
                    <div
                        key={name}
                        className={styles.tile}
                        style={{ gridArea: name }}
                    >
                        {video ? (
                            <video
                                data-src={video}
                                poster={`${media}/${name}.webp`}
                                aria-label={alt}
                                muted
                                playsInline
                                disablePictureInPicture
                                loop
                                preload="none"
                            />
                        ) : (
                            // biome-ignore lint/performance/noImgElement: pre-sized WebP artwork inside a fixed grid tile.
                            <img
                                src={`${media}/${name}.webp`}
                                alt={alt}
                                loading="lazy"
                                decoding="async"
                            />
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
