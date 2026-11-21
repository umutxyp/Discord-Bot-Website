import { ArrowRight, Check } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import { DiscordMock } from "@/components/DiscordMock";
import { Icon } from "@/components/Icon";
import { LinkButton } from "@/components/LinkButton";
import { Logo } from "@/components/Logo";
import { Platforms } from "@/components/Platforms";
import { Reveal } from "@/components/Reveal";
import { getDictionary } from "@/i18n/getDictionary";
import { DISCORD_URL, INVITE_URL } from "@/resources/constants";

function SectionHead({ title, subtitle }) {
    return (
        <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
            {subtitle && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{subtitle}</p>}
        </Reveal>
    );
}

export default async function Home({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    const stats = Object.values(dict.stats);

    return (
        <>
            <section className="container-page pt-14 md:pt-24">
                <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16">
                    <div className="min-w-0">
                        <p className="rise text-sm text-muted-foreground">{dict.hero.eyebrow}</p>
                        <h1 className="rise mt-4 text-[2.5rem] leading-[1.05] font-semibold tracking-tight wrap-break-word sm:text-6xl lg:text-[4rem]" style={{ "--delay": "60ms" }}>
                            {dict.hero.title}
                        </h1>
                        <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ "--delay": "120ms" }}>
                            {dict.hero.subtitle}
                        </p>
                        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--delay": "180ms" }}>
                            <LinkButton href={INVITE_URL} size="lg" className="h-11 px-6">
                                <SiDiscord />
                                {dict.hero.ctaPrimary}
                            </LinkButton>
                            <LinkButton href={DISCORD_URL} size="lg" variant="outline" className="h-11 px-6">
                                {dict.hero.ctaSecondary}
                            </LinkButton>
                        </div>
                        <ul className="rise mt-9 space-y-2.5 text-sm text-muted-foreground" style={{ "--delay": "240ms" }}>
                            {dict.hero.highlights.map((item) => (
                                <li key={item} className="flex items-center gap-2.5">
                                    <Check className="size-4 text-brand" aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rise min-w-0" style={{ "--delay": "200ms" }}>
                        <DiscordMock dict={dict} />
                    </div>
                </div>

                <dl className="mt-20 grid grid-cols-2 border-y md:mt-28 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="py-7 pr-2 even:border-l even:pl-5 nth-[n+3]:border-t sm:even:pl-8 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0 lg:nth-[n+3]:border-t-0"
                        >
                            <dd className="text-[clamp(1rem,5vw,1.5rem)] leading-tight font-semibold tracking-tight lg:text-3xl">{stat.value}</dd>
                            <dt className="mt-1.5 text-sm text-muted-foreground">{stat.label}</dt>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="pt-24 md:pt-32">
                <div className="container-page">
                    <SectionHead title={dict.platforms.eyebrow} subtitle={dict.platforms.title} />
                </div>
                <div className="mt-10">
                    <Platforms label={dict.platforms.plays} />
                </div>
            </section>

            <section className="container-page pt-24 md:pt-32">
                <SectionHead title={dict.howItWorks.title} subtitle={dict.howItWorks.subtitle} />
                <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
                    {dict.howItWorks.steps.map((step, i) => (
                        <Reveal as="li" key={step.title} delay={i * 90} className="border-t pt-6">
                            <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
                            <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
                        </Reveal>
                    ))}
                </ol>
            </section>

            <section className="container-page pt-24 md:pt-32">
                <SectionHead title={dict.features.title} subtitle={dict.features.subtitle} />
                <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {dict.features.items.map((item, i) => (
                        <Reveal key={item.title} delay={i * 80}>
                            <Icon name={item.icon} className="size-5 text-brand" />
                            <h3 className="mt-4 font-medium">{item.title}</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="container-page pt-24 md:pt-32">
                <SectionHead title={dict.experience.title} subtitle={dict.experience.subtitle} />
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {dict.experience.items.map((item, i) => (
                        <Reveal key={item.title} delay={i * 90} className="overflow-hidden rounded-xl border bg-card">
                            <div className="grid h-40 place-items-center border-b bg-muted/60" aria-hidden="true">
                                {i === 0 && (
                                    <div className="art-wave">
                                        {Array.from({ length: 26 }, (_, k) => (
                                            <i key={k} style={{ "--k": k }} />
                                        ))}
                                    </div>
                                )}
                                {i === 1 && (
                                    <ul className="w-56 space-y-2 text-[13px]">
                                        {["Friday Night", "Study Session", "Gym Mode"].map((name, k) => (
                                            <li key={name} className="art-row flex items-center gap-2.5 rounded-md border bg-background px-3 py-2" style={{ "--k": k }}>
                                                <span className="size-1.5 rounded-full bg-brand" />
                                                {name}
                                                <span className="ml-auto font-mono text-xs text-subtle">{[42, 18, 27][k]}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {i === 2 && (
                                    <div className="w-52 space-y-5">
                                        {[72, 45, 88].map((v, k) => (
                                            <div key={v} className="h-1 rounded-full bg-border">
                                                <div className="art-knob relative h-full rounded-full bg-brand" style={{ "--v": `${v}%`, "--k": k }}>
                                                    <span className="absolute top-1/2 right-0 size-3 translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="font-medium">{item.title}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="container-page pt-24 md:pt-32">
                <Reveal className="grid gap-10 rounded-xl border bg-card p-7 md:grid-cols-2 md:gap-16 md:p-12">
                    <div>
                        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{dict.homePremium.title}</h2>
                        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{dict.homePremium.subtitle}</p>
                        <LinkButton href={`/${locale}/premium`} size="lg" className="mt-8 h-11 px-6">
                            {dict.homePremium.button}
                            <ArrowRight />
                        </LinkButton>
                    </div>
                    <ul className="divide-y">
                        {dict.homePremium.highlights.map((item) => (
                            <li key={item.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                                <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-brand" />
                                <div>
                                    <h3 className="font-medium">{item.title}</h3>
                                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </section>

            <section className="container-page pt-24 md:pt-32">
                <Reveal className="flex flex-col items-center text-center">
                    <Logo size={44} />
                    <h2 className="mt-8 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">{dict.cta.title}</h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{dict.cta.subtitle}</p>
                    <LinkButton href={INVITE_URL} size="lg" className="mt-9 h-11 px-6">
                        <SiDiscord />
                        {dict.cta.button}
                    </LinkButton>
                </Reveal>
            </section>
        </>
    );
}
