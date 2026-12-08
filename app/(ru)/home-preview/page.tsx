import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { ServiceGalleryGrid } from "@/components/sections/ServiceGallery";

export const metadata: Metadata = {
    title: "Особняк Шувалова — тестовая главная",
    robots: { index: false, follow: false },
    alternates: { canonical: "/" },
};

export default function Page() {
    return (
        <div className="v2-fonts">
            <HomePage
                locale="ru"
                previewScenarios
                impressionsGrids={[
                    <ServiceGalleryGrid key="portrait" layout="portrait" />,
                    <ServiceGalleryGrid key="square" layout="square" />,
                ]}
            />
        </div>
    );
}
