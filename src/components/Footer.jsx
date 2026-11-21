import Link from "next/link";
import { SiDiscord, SiGithub, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { DISCORD_URL, GITHUB_URL, INSTAGRAM_URL, INVITE_URL, TWITTER_URL, VOTE_URL, YOUTUBE_URL } from "@/resources/constants";
import { Logo } from "./Logo";

function FooterLink({ href, children }) {
    const cls = "text-sm text-muted-foreground transition-colors hover:text-foreground";
    return /^https?:\/\//.test(href) ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
            {children}
        </a>
    ) : (
        <Link href={href} className={cls}>
            {children}
        </Link>
    );
}

export function Footer({ locale, dict }) {
    const f = dict.footer;
    const columns = [
        { title: f.bot.title, links: [[f.bot.invite, INVITE_URL], [f.bot.vote, VOTE_URL], [f.bot.support, DISCORD_URL]] },
        {
            title: f.site.title,
            links: [
                [dict.nav.commands, `/${locale}/commands`],
                [dict.nav.premium, `/${locale}/premium`],
                [dict.nav.partners, `/${locale}/partners`],
                [f.site.github, GITHUB_URL]
            ]
        },
        { title: f.legal.title, links: [[f.legal.tos, `/${locale}/tos`], [f.legal.privacy, `/${locale}/privacy`]] }
    ];
    const socials = [
        [SiDiscord, DISCORD_URL, "Discord"],
        [SiGithub, GITHUB_URL, "GitHub"],
        [SiYoutube, YOUTUBE_URL, "YouTube"],
        [SiX, TWITTER_URL, "X"],
        [SiInstagram, INSTAGRAM_URL, "Instagram"]
    ];
    const [before, after] = f.credit.split("{name}");

    return (
        <footer className="mt-24 border-t md:mt-32">
            <div className="container-page grid gap-12 py-14 md:grid-cols-[1.2fr_2fr]">
                <div>
                    <Link href={`/${locale}`} className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
                        <Logo size={24} still />
                        Beatra
                    </Link>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{f.description}</p>
                    <div className="mt-6 flex gap-4">
                        {socials.map(([Glyph, href, label]) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="text-subtle transition-colors hover:text-foreground"
                            >
                                <Glyph className="size-[18px]" aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                    {columns.map((column) => (
                        <div key={column.title}>
                            <h3 className="text-sm font-medium">{column.title}</h3>
                            <ul className="mt-4 space-y-3">
                                {column.links.map(([label, href]) => (
                                    <li key={label}>
                                        <FooterLink href={href}>{label}</FooterLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <div className="border-t">
                <div className="container-page flex flex-col gap-3 py-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
                    <span>© {new Date().getFullYear()} Beatra</span>
                    <span className="flex items-center gap-2">
                        <i className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                        {f.status}
                    </span>
                    <span>
                        {before}
                        <a href="https://codeshare.me" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                            Codeshare
                        </a>
                        {after}
                    </span>
                </div>
            </div>
        </footer>
    );
}
