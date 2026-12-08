"use client";

import { useEffect, useRef } from "react";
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

export function ServiceGalleryGrid({
    layout,
}: {
    layout: "portrait" | "square";
}) {
    const gallery = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const videos = gallery.current?.querySelectorAll("video");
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
        <div ref={gallery} className={`${styles.grid} ${styles[layout]}`}>
            {tiles.map(({ name, alt, video }) => {
                let poster = name;
                let source = video;
                let description = alt;
                if (name === "mansion") {
                    poster =
                        layout === "portrait" ? "mansion-lobby" : "passports";
                    if (layout === "portrait")
                        source = `${media}/mansion-lobby.mp4`;
                }
                if (layout === "portrait" && name === "tea") {
                    source = undefined;
                    poster = "guest-at-window";
                    description = "Гостья раздвигает шторы у окна номера";
                }
                return (
                    <div
                        key={name}
                        className={styles.tile}
                        data-tile={name}
                        style={{ gridArea: name }}
                    >
                        {source ? (
                            <video
                                data-src={source}
                                poster={`${media}/${poster}.webp`}
                                aria-label={description}
                                muted
                                playsInline
                                disablePictureInPicture
                                loop
                                preload="none"
                            />
                        ) : (
                            // biome-ignore lint/performance/noImgElement: pre-sized WebP artwork inside a fixed grid tile.
                            <img
                                src={`${media}/${poster}.webp`}
                                alt={description}
                                loading="lazy"
                                decoding="async"
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
