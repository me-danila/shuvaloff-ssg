"use client";

import { useEffect, useRef } from "react";
import styles from "./ServiceGallery.module.css";

const media = "/media/service-gallery";
const leftColumn = [
    { name: "spa", alt: "Процедура ухода за лицом в спа особняка" },
    { name: "pets", alt: "Гостья с пуделем за столом в особняке" },
    { name: "breakfast", alt: "Сервированный стол с лилиями и десертами" },
];
const business = {
    name: "business",
    alt: "Гость работает с планшетом в номере",
};
const wedding = { name: "wedding", alt: "Свадьба в особняке Шувалова" };
const mansion = {
    name: "mansion",
    alt: "Гостей встречают в особняке ACADEMIA Шувалова",
};

type Tile = { name: string; alt: string; poster?: string; video?: string };

const wideTiles: Tile[] = [
    ...leftColumn,
    {
        name: "guest-at-window",
        poster: "guest-breakfast-pair",
        alt: "Гостья у окна и сервированный завтрак в её номере",
    },
    wedding,
    business,
    {
        ...mansion,
        poster: "mansion-lobby",
        video: `${media}/mansion-arrival.mp4`,
    },
];
const squareTiles: Tile[] = [
    ...leftColumn,
    { ...mansion, poster: "passports", video: `${media}/mansion.mp4` },
    business,
    {
        name: "facade",
        alt: "Исторический вид особняка Шувалова",
        video: "https://static.academia.spb.ru/video/shuvaloff-historic-view.mp4",
    },
    wedding,
    {
        name: "tea",
        alt: "Чайная церемония с десертами в особняке Шувалова",
        video: `${media}/tea.mp4`,
    },
];

export function ServiceGalleryGrid({ layout }: { layout: "wide" | "square" }) {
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
            {(layout === "wide" ? wideTiles : squareTiles).map(
                ({ name, alt, poster = name, video }) => (
                    <div
                        key={name}
                        className={styles.tile}
                        data-tile={name}
                        style={{ gridArea: name }}
                    >
                        {video ? (
                            <video
                                data-src={video}
                                poster={`${media}/${poster}.webp`}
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
                                src={`${media}/${poster}.webp`}
                                alt={alt}
                                loading="lazy"
                                decoding="async"
                            />
                        )}
                    </div>
                ),
            )}
        </div>
    );
}
