import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { domAnimation, LazyMotion } from "framer-motion";
import Script from "next/script";
import HtmlLangSync from "@/components/i18n/HtmlLangSync";
import TravelLineManager from "@/components/sections/TravelLineManager";
import { siteMetadataBase } from "@/lib/i18n/metadata";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo/site";
import { SmoothScroll } from "../components/ui/SmoothScroll";

const alistair = localFont({
    src: "../public/fonts/Alistair-Signature.woff2",
    variable: "--font-alistair",
    display: "swap",
    preload: false,
});

const historyPro = localFont({
    src: [
        {
            path: "../public/fonts/History-Pro.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../public/fonts/History-Pro-Bold.woff2",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-history",
    display: "swap",
});

const centuryGothic = localFont({
    src: [
        {
            path: "../public/fonts/CenturyGothic.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../public/fonts/CenturyGothic-Bold.woff2",
            weight: "700",
            style: "normal",
        },
        {
            path: "../public/fonts/CenturyGothic-Italic.woff2",
            weight: "400",
            style: "italic",
        },
    ],
    variable: "--font-century",
    display: "swap",
});

const SITE_TITLE = `${SITE_NAME} — Официальный сайт`;

export const metadata: Metadata = {
    metadataBase: siteMetadataBase,
    title: {
        default: SITE_TITLE,
        template: "%s",
    },
    description:
        "Бутик-отель в бережно отреставрированном особняке XIX века в центре Санкт-Петербурга.",
    applicationName: SITE_NAME,
    manifest: "/manifest.webmanifest",
    formatDetection: {
        address: false,
        email: false,
        telephone: false,
    },
    category: "hotel",
    robots: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "ru_RU",
        alternateLocale: ["en_US"],
        siteName: SITE_NAME,
        title: SITE_TITLE,
        description:
            "Бутик-отель в бережно отреставрированном особняке XIX века в центре Санкт-Петербурга.",
        images: [
            {
                url: DEFAULT_OG_IMAGE,
                width: 1200,
                height: 630,
                alt: SITE_NAME,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_TITLE,
        description:
            "Бутик-отель в бережно отреставрированном особняке XIX века в центре Санкт-Петербурга.",
        images: [DEFAULT_OG_IMAGE],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <head>
                <link rel="preconnect" href="https://academia.spb.ru" />
                <link rel="preconnect" href="https://static.academia.spb.ru" />
                <link rel="preconnect" href="https://mc.yandex.ru" />
                <link rel="preconnect" href="https://ru-ibe.tlintegration.ru" />
                <link rel="preconnect" href="https://ibe.tlintegration.ru" />
                <link rel="preconnect" href="https://ibe.tlintegration.com" />
                {/* Обычный <script>, не next/script: beforeInteractive не эмитится в HTML при output: "export" */}
                <script src="/scripts/travelline.js" defer />
                {/* smart callback */}
                {/* SmartCallback временно отключён для всех локалей. Код сохранён для повторного включения.
                <script
                    type="text/javascript"
                    async
                    src="//smartcallback.ru/api/SmartCallBack.js?t=ULqjqHzuF0KZPHNAFiMo"
                    charSet="utf-8"
                />
                */}
            </head>
            <body
                className={`${alistair.variable} ${historyPro.variable} ${centuryGothic.variable} antialiased`}
            >
                <HtmlLangSync />
                <TravelLineManager />
                {/* Calltracking.ru временно отключён для всех локалей. Код сохранён для повторного включения.
                <Script
                    src="/scripts/calltracking.js"
                    strategy="afterInteractive"
                />
                */}
                <Script src="/scripts/metrika.js" strategy="lazyOnload" />
                <SmoothScroll>
                    <LazyMotion features={domAnimation}>{children}</LazyMotion>
                </SmoothScroll>
                {process.env.NODE_ENV === "production" && (
                    <Script
                        id="roistat-counter"
                        strategy="lazyOnload"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml: Trusted Roistat counter supplied for site-wide installation.
                        dangerouslySetInnerHTML={{
                            __html: `(function(w, d, s, h, id) {
    w.roistatProjectId = id; w.roistatHost = h; w.roistatPage = d.location.href; w.roistatReferrer = d.referrer;
    var p = d.location.protocol == "https:" ? "https://" : "http://";
    var u = /^.*roistat_visit=[^;]+(.*)?$/.test(d.cookie) ? "/dist/module.js" : "/api/site/1.0/"+id+"/init?referrer="+encodeURIComponent(d.location.href);
    var js = d.createElement(s); js.charset="UTF-8"; js.async = 1; js.src = p+h+u; var js2 = d.getElementsByTagName(s)[0]; js2.parentNode.insertBefore(js, js2);
})(window, document, 'script', 'cloud.roistat.com', '8d76bab0f1f7945163258bbd3d0613a8');
`,
                        }}
                    />
                )}
                <Script id="hotbot" strategy="lazyOnload">{`
  window.addEventListener('scroll', function() {
    if (window.hotbotLoaded) return;
    window.hotbotLoaded = true;
    var s = document.createElement('script');
    s.src = 'https://cdn.hotbot.ai/w/hb.js';
    s.onload = function() { HotBot.init({ appId: '66714551573a85001e63f919' }); };
    document.body.appendChild(s);
  }, { once: true, passive: true });
`}</Script>
            </body>
        </html>
    );
}
