"use client";

import { Check, Copy, Crown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Which part of the bot each command belongs to. The names and descriptions come from the bot itself.
export const commandGroups = {
    playback: ["play", "playnext", "pause", "resume", "skip", "back", "stop", "jump", "loop", "autoplay", "volume", "speed", "effect", "search", "nowplaying", "lyrics", "radio"],
    queue: ["queue", "shuffle", "clear", "playlist", "play-playlist"],
    utility: ["247", "afk", "autojoin", "autoleave", "settings", "language", "prefix", "premium", "help", "privacy", "vote"],
    social: ["profile", "summary", "leaderboard", "match", "quiz"]
};

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // older browsers, or a page that may not use the clipboard: copy through a hidden field
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.cssText = "position:fixed;opacity:0;pointer-events:none";
        document.body.appendChild(field);
        field.select();
        let done = false;
        try {
            done = document.execCommand("copy");
        } catch {
            done = false;
        }
        field.remove();
        return done;
    }
}

export function CommandBrowser({ dict }) {
    const c = dict.commands;
    const [group, setGroup] = useState("all");
    const [query, setQuery] = useState("");
    const [copied, setCopied] = useState("");

    const all = useMemo(
        () =>
            Object.entries(commandGroups).flatMap(([key, names]) =>
                names
                    .filter((name) => c.list[name])
                    .map((name) => {
                        const raw = c.list[name];
                        return {
                            name,
                            group: key,
                            premium: /\(\s*premium\s*\)/i.test(raw),
                            text: raw.replace(/\s*\(\s*premium\s*\)\s*/i, " ").trim()
                        };
                    })
            ),
        [c.list]
    );

    const q = query.trim().toLowerCase().replace(/^\//, "");
    const shown = all.filter((cmd) => (group === "all" || cmd.group === group) && (!q || cmd.name.includes(q) || cmd.text.toLowerCase().includes(q)));

    const copy = async (name) => {
        if (!(await copyText(`/${name}`))) return;
        setCopied(name);
        setTimeout(() => setCopied((v) => (v === name ? "" : v)), 1600);
    };

    return (
        <div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <Tabs value={group} onValueChange={setGroup} className="min-w-0">
                    <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
                        <TabsList aria-label={c.title}>
                            <TabsTrigger value="all">{c.all}</TabsTrigger>
                            {Object.keys(commandGroups).map((key) => (
                                <TabsTrigger key={key} value={key}>
                                    {c.groups[key]}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                </Tabs>
                <div className="relative lg:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
                    <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={c.search} aria-label={c.search} className="h-10 pl-9" />
                </div>
            </div>

            <p className="mt-8 mb-3 text-sm text-subtle" aria-live="polite">
                {c.count.replace("{count}", shown.length)}
            </p>

            {shown.length === 0 ? (
                <p className="rounded-xl border border-dashed px-6 py-16 text-center text-muted-foreground">{c.empty.replace("{query}", query)}</p>
            ) : (
                <ul className="divide-y rounded-xl border bg-card" data-commands>
                    {shown.map((cmd) => (
                        <li key={cmd.name}>
                            <button
                                type="button"
                                onClick={() => copy(cmd.name)}
                                aria-label={`${c.copy} /${cmd.name}`}
                                data-command={cmd.name}
                                className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 px-5 py-4 text-left transition-colors outline-none hover:bg-accent/60 focus-visible:bg-accent/60 sm:grid-cols-[13rem_1fr_auto]"
                            >
                                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm font-medium">
                                    /{cmd.name}
                                    {cmd.premium && (
                                        <span className="flex items-center gap-1 font-sans text-xs font-normal text-brand" data-premium>
                                            <Crown className="size-3" aria-hidden="true" />
                                            {c.premium}
                                        </span>
                                    )}
                                </span>
                                <span className="order-3 col-span-2 text-sm leading-relaxed text-muted-foreground sm:order-none sm:col-span-1">{cmd.text}</span>
                                <span
                                    className={`flex items-center gap-1.5 self-center text-xs transition-opacity ${
                                        copied === cmd.name ? "text-brand" : "text-subtle sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                                    }`}
                                    data-copied={copied === cmd.name || undefined}
                                >
                                    {copied === cmd.name ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                                    <span className={copied === cmd.name ? undefined : "max-sm:sr-only"}>{copied === cmd.name ? c.copied : c.copy}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
