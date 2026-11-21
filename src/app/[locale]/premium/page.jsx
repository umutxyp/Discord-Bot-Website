import { Icon } from "@/components/Icon";
import { PageHead } from "@/components/PageHead";
import { PremiumTabs } from "@/components/PremiumTabs";
import { Reveal } from "@/components/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getDictionary } from "@/i18n/getDictionary";
import { PREMIUM_URL } from "@/resources/constants";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return { title: dict.premium.title, description: dict.premium.subtitle, alternates: { canonical: `/${locale}/premium` } };
}

export default async function Premium({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    const p = dict.premium;
    return (
        <>
            <PageHead title={p.title} subtitle={p.subtitle} />
            <section className="container-page">
                <PremiumTabs premium={p} ctaUrl={PREMIUM_URL} />
            </section>

            <section className="container-page pt-24 md:pt-32">
                <Reveal className="max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{p.comparisonTitle}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.comparisonSubtitle}</p>
                </Reveal>
                <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {p.highlights.map((item, i) => (
                        <Reveal key={item.title} delay={i * 80}>
                            <Icon name={item.icon} className="size-5 text-brand" />
                            <h3 className="mt-4 font-medium">{item.title}</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="container-page grid gap-10 pt-24 md:pt-32 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{p.faqTitle}</h2>
                <Accordion type="single" collapsible defaultValue="faq-0" className="border-t">
                    {p.faq.map((item, i) => (
                        <AccordionItem key={item.question} value={`faq-${i}`}>
                            <AccordionTrigger className="py-5 text-base">{item.question}</AccordionTrigger>
                            <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </section>
        </>
    );
}
