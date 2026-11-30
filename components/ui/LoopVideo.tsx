"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

const originals = {
    pets: "https://static.academia.spb.ru/video/shuvaloff-dog.webm",
    tea: "https://academia.spb.ru/wp-content/uploads/2026/10/tea-party.webm",
    breakfast: "https://static.academia.spb.ru/video/count-breakfast-v2.webm",
    boat: "https://static.academia.spb.ru/video/boat-girl-tour.webm",
    "new-year": "https://cdnv.boomstream.com/balancer/AN2bZstG-sGZJnGbP.mp4",
};

export type VideoName = keyof typeof originals;

type Props = {
    name: VideoName;
    className: string;
    style?: CSSProperties;
    /** Standalone videos have a localized label and native playback controls. */
    label?: string;
};

export default function LoopVideo({ name, label, className, style }: Props) {
    const ref = useRef<HTMLVideoElement>(null);
    const [nearby, setNearby] = useState(false);
    const [source, setSource] = useState<"local" | "original" | "failed">(
        "local",
    );
    const poster = `/images/video-posters/${name}.jpg`;

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        if (typeof IntersectionObserver === "undefined") {
            setNearby(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setNearby(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "250px" },
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    if (source === "failed") {
        return (
            <img
                src={poster}
                alt={label ?? ""}
                className={className}
                style={style}
            />
        );
    }

    const src = source === "local" ? `/videos/${name}.mp4` : originals[name];
    return (
        <video
            ref={ref}
            src={nearby ? src : undefined}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            controls={Boolean(label)}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            tabIndex={label ? undefined : -1}
            preload="metadata"
            className={className}
            style={style}
            onError={() =>
                setSource(source === "local" ? "original" : "failed")
            }
        />
    );
}
