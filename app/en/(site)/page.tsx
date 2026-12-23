import type { Metadata } from "next";
import Snowfall from "@/app/(ru)/home-preview/Snowfall";
import WindowLights from "@/app/(ru)/home-preview/WindowLights";
import styles from "@/app/(ru)/home-preview/winter.module.css";
import HomePage from "@/components/pages/HomePage";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = buildPageMetadata({
    locale: "en",
    path: "/",
    title: "ACADEMIA Mansion Shuvaloff Hotel — Saint Petersburg",
    description:
        "A hotel in a historic 19th-century mansion in central Saint Petersburg. Historic rooms and suites, aristocratic breakfasts",
});

export default function EnPage() {
    return (
        <div className={`v2-fonts ${styles.winter}`}>
            <HomePage
                locale="en"
                facadeImage="/home-preview/shuvaloff-winter-pipefree-v1.webp"
                facadeOverlay={<WindowLights label="Enable twinkling lights" />}
                bookingDecoration={<Snowfall />}
            />
        </div>
    );
}
