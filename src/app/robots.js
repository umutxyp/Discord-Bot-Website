import { baseURL } from "@/resources/seo";

export default function robots() {
    return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${baseURL}/sitemap.xml` };
}
