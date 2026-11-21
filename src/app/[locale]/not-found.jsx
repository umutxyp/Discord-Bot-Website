"use client";

import { usePathname } from "next/navigation";
import { LinkButton } from "@/components/LinkButton";
import { Logo } from "@/components/Logo";
import { defaultLocale, locales } from "@/i18n/config";
import de from "@/i18n/dictionaries/de.json";
import en from "@/i18n/dictionaries/en.json";
import es from "@/i18n/dictionaries/es.json";
import fr from "@/i18n/dictionaries/fr.json";
import pt from "@/i18n/dictionaries/pt.json";
import ru from "@/i18n/dictionaries/ru.json";
import tr from "@/i18n/dictionaries/tr.json";

const dictionaries = { en, tr, es, pt, fr, de, ru };

export default function NotFound() {
    const segment = (usePathname() || "/").split("/")[1];
    const locale = locales.includes(segment) ? segment : defaultLocale;
    const dict = dictionaries[locale];
    return (
        <section className="container-page flex flex-col items-start py-28 md:py-40" data-lost>
            <Logo size={40} />
            <h1 className="mt-8 text-7xl font-semibold tracking-tight md:text-8xl">{dict.notFound.title}</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">{dict.notFound.message}</p>
            <LinkButton href={`/${locale}`} size="lg" className="mt-9 h-11 px-6">
                {dict.notFound.button}
            </LinkButton>
        </section>
    );
}
