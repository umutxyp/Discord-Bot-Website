"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SiDiscord } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { DISCORD_URL, INVITE_URL } from "@/resources/constants";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LinkButton } from "./LinkButton";
import { Logo } from "./Logo";

export function Header({ locale, dict }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const links = [
        { href: `/${locale}`, label: dict.nav.home },
        { href: `/${locale}/commands`, label: dict.nav.commands },
        { href: `/${locale}/premium`, label: dict.nav.premium },
        { href: `/${locale}/partners`, label: dict.nav.partners },
        { href: DISCORD_URL, label: dict.nav.support, external: true }
    ];
    const isActive = (href) => (href === `/${locale}` ? pathname === href : pathname.startsWith(href));

    // the menu closes when the page changes
    useEffect(() => setOpen(false), [pathname]);

    const item = (link, className) =>
        link.external ? (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                {link.label}
            </a>
        ) : (
            <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={className}>
                {link.label}
            </Link>
        );

    return (
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
            <div className="container-page flex h-16 items-center gap-8">
                <Link href={`/${locale}`} className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
                    <Logo size={26} />
                    Beatra
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
                    {links.map((link) =>
                        item(link, "text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground")
                    )}
                </nav>

                <div className="ml-auto flex items-center gap-1.5">
                    <LanguageSwitcher locale={locale} label={dict.nav.language} />
                    <LinkButton href={INVITE_URL} size="sm" className="hidden lg:inline-flex">
                        <SiDiscord />
                        {dict.nav.invite}
                    </LinkButton>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon-sm" className="lg:hidden" aria-label={dict.nav.menu}>
                                <Menu />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[min(20rem,86vw)] gap-0" onOpenAutoFocus={(event) => event.preventDefault()}>
                            <SheetHeader className="border-b">
                                <SheetTitle className="flex items-center gap-2.5">
                                    <Logo size={22} still />
                                    Beatra
                                </SheetTitle>
                                <SheetDescription className="sr-only">{dict.nav.menu}</SheetDescription>
                            </SheetHeader>
                            <nav aria-label="Mobile" className="flex flex-col px-2 py-3" id="mobile-menu">
                                {links.map((link) =>
                                    item(
                                        link,
                                        cn(
                                            "rounded-md px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                                            "aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                                        )
                                    )
                                )}
                            </nav>
                            <div className="mt-auto border-t p-4">
                                <LinkButton href={INVITE_URL} className="w-full" size="lg">
                                    <SiDiscord />
                                    {dict.nav.invite}
                                </LinkButton>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
