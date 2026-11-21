import { Legal } from "@/components/Legal";
import { PageHead } from "@/components/PageHead";
import { getDictionary } from "@/i18n/getDictionary";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return { title: dict.privacy.title, alternates: { canonical: `/${locale}/privacy` } };
}

export default async function Page({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return (
        <>
            <PageHead title={dict.privacy.title} subtitle={dict.privacy.updated} />
            <Legal doc={dict.privacy} contents={dict.legal.contents} />
        </>
    );
}
