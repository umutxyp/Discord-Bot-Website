import { Legal } from "@/components/Legal";
import { PageHead } from "@/components/PageHead";
import { getDictionary } from "@/i18n/getDictionary";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return { title: dict.tos.title, alternates: { canonical: `/${locale}/tos` } };
}

export default async function Page({ params }) {
    const { locale } = await params;
    const dict = await getDictionary(locale);
    return (
        <>
            <PageHead title={dict.tos.title} subtitle={dict.tos.updated} />
            <Legal doc={dict.tos} contents={dict.legal.contents} />
        </>
    );
}
