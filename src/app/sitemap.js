import { locales } from "@/i18n/config";
import { baseURL } from "@/resources/seo";

const pages = ["", "/commands", "/premium", "/partners", "/tos", "/privacy"];

export default function sitemap() {
    return pages.flatMap((page) =>
        locales.map((locale) => ({
            url: `${baseURL}/${locale}${page}`,
            alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${baseURL}/${l}${page}`])) }
        }))
    );
}
