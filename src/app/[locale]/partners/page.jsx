import { ArrowUpRight } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { Reveal } from "@/components/Reveal";
import { getDictionary } from "@/i18n/getDictionary";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return { title: dict.partners.title, description: dict.partners.subtitle, alternates: { canonical: `/${locale}/partners` } };
}

// Where each product lives; what is said about it comes from the dictionary of the page's language.
const products = [
    { key: "codeshare", name: "Codeshare", href: "https://codeshare.me", logo: "/img/products/codeshare.png" },
    { key: "beatra", name: "Beatra", href: "https://beatra.app", logo: "/img/products/beatra.png" },
    { key: "sylon", name: "Sylon", href: "https://sylon.app", logo: "/img/products/sylon.png" },
    { key: "mcstat", name: "McStat", href: "https://mcstat.org", logo: "/img/products/mcstat.png" }
];

export default async function Partners({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return (
        <>
            <PageHead title={dict.partners.title} subtitle={dict.partners.subtitle} />
            <section className="container-page grid gap-6 md:grid-cols-2">
                {products.map((product, i) => {
                    const copy = dict.partners.products[product.key];
                    return (
                        <Reveal key={product.key} delay={i * 80} className="flex">
                            <a
                                href={product.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-partner
                                className="group flex w-full flex-col rounded-xl border bg-card p-7 transition-colors hover:border-input hover:bg-accent/40"
                            >
                                <div className="flex items-center gap-4">
                                    <img src={product.logo} alt="" width={44} height={44} loading="lazy" className="size-11 rounded-lg object-cover" />
                                    <div className="min-w-0">
                                        <h2 className="font-medium">{product.name}</h2>
                                        <p className="text-sm text-muted-foreground">{copy.tagline}</p>
                                    </div>
                                    <ArrowUpRight
                                        className="ml-auto size-5 shrink-0 self-start text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                                        aria-hidden="true"
                                    />
                                </div>
                                <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{copy.description}</p>
                                <p className="mt-auto pt-6 text-sm text-subtle">{copy.tags.join("  ·  ")}</p>
                            </a>
                        </Reveal>
                    );
                })}
            </section>
        </>
    );
}
