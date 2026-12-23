import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { ServiceGalleryGrid } from "@/components/sections/ServiceGallery";
import Snowfall from "./Snowfall";
import WindowLights from "./WindowLights";
import styles from "./winter.module.css";

export const metadata: Metadata = {
    title: "Особняк Шувалова — тестовая главная",
    robots: { index: false, follow: false },
    alternates: { canonical: "/" },
};

// Новый год 2027. После праздников переключить на false, чтобы убрать
// зимнее фото, снегопад и мерцание окон вместе с отступом мобильной формы.
const WINTER_EFFECTS_ENABLED = true;

export default function Page() {
    return (
        <div
            className={
                WINTER_EFFECTS_ENABLED
                    ? `v2-fonts ${styles.winter}`
                    : "v2-fonts"
            }
        >
            <HomePage
                locale="ru"
                facadeImage={
                    WINTER_EFFECTS_ENABLED
                        ? "/home-preview/shuvaloff-winter-pipefree-v1.webp"
                        : undefined
                }
                facadeOverlay={WINTER_EFFECTS_ENABLED && <WindowLights />}
                bookingDecoration={WINTER_EFFECTS_ENABLED && <Snowfall />}
                impressionsGrid={<ServiceGalleryGrid />}
            />
        </div>
    );
}
