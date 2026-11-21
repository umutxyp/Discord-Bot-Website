import { SiDiscord } from "react-icons/si";
import { CommandBrowser } from "@/components/CommandBrowser";
import { LinkButton } from "@/components/LinkButton";
import { PageHead } from "@/components/PageHead";
import { getDictionary } from "@/i18n/getDictionary";
import { DISCORD_URL, INVITE_URL, VOTE_URL } from "@/resources/constants";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return { title: dict.commands.title, description: dict.commands.subtitle, alternates: { canonical: `/${locale}/commands` } };
}

export default async function Commands({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return (
        <>
            <PageHead title={dict.commands.title} subtitle={dict.commands.subtitle} />
            <section className="container-page">
                <CommandBrowser dict={dict} />
                <div className="mt-14 flex flex-col gap-3 sm:flex-row">
                    <LinkButton href={INVITE_URL} size="lg" className="h-11 px-6">
                        <SiDiscord />
                        {dict.commands.ctaInvite}
                    </LinkButton>
                    <LinkButton href={DISCORD_URL} size="lg" variant="outline" className="h-11 px-6">
                        {dict.commands.ctaSupport}
                    </LinkButton>
                    <LinkButton href={VOTE_URL} size="lg" variant="ghost" className="h-11 px-6">
                        {dict.commands.ctaVote}
                    </LinkButton>
                </div>
            </section>
        </>
    );
}
