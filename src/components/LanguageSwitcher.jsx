"use client";

import { Check, Languages } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { localeNames, locales } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }) {
    const pathname = usePathname();
    const router = useRouter();

    const choose = (next) => {
        if (next === locale) return;
        document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
        const rest = pathname.split("/").slice(2).join("/");
        router.push(`/${next}${rest ? `/${rest}` : ""}`);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" aria-label={label} className="text-muted-foreground" data-lang-trigger>
                    <Languages />
                    {locale.toUpperCase()}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
                {locales.map((code) => (
                    <DropdownMenuItem key={code} onSelect={() => choose(code)} data-lang={code}>
                        <span className="w-7 font-mono text-xs text-subtle">{code.toUpperCase()}</span>
                        {localeNames[code]}
                        {code === locale && <Check className="ml-auto text-brand" />}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
