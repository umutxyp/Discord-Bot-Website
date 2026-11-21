import "../globals.css";

import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { baseURL } from "@/resources/seo";

const sans = Geist({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-geist-mono", display: "swap" });

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export const viewport = {
    themeColor: "#0a0b0d",
    colorScheme: "dark"
};

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return {
        metadataBase: new URL(baseURL),
        title: { default: dict.meta.title, template: "%s · Beatra" },
        description: dict.meta.description,
        alternates: {
            canonical: `/${locale}`,
            languages: Object.fromEntries(locales.map((l) => [l, `/${l}`]))
        },
        openGraph: {
            title: dict.meta.title,
            description: dict.meta.description,
            url: `/${locale}`,
            siteName: "Beatra",
            images: [{ url: "/img/og-image.png", width: 1200, height: 630, alt: "Beatra" }],
            locale,
            type: "website"
        },
        twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description, images: ["/img/og-image.png"] },
        icons: {
            icon: [
                { url: "/img/favicon-32.png", sizes: "32x32", type: "image/png" },
                { url: "/img/logo-192.png", sizes: "192x192", type: "image/png" }
            ],
            apple: "/img/apple-touch-icon.png"
        }
    };
}

export default async function LocaleLayout({ children, params }) {
    const { locale } = await params;
    if (!locales.includes(locale)) notFound();
    const dict = await getDictionary(locale);

    return (
        <html lang={locale} className={`dark ${sans.variable} ${mono.variable}`}>
            <body>
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
                >
                    {dict.nav.home}
                </a>
                <Header locale={locale} dict={dict} />
                <main id="main" className="flex-1 overflow-x-clip">
                    {children}
                </main>
                <Footer locale={locale} dict={dict} />
            </body>
        </html>
    );
}
