/** The title block at the top of an inner page. */
export function PageHead({ title, subtitle }) {
    return (
        <header className="container-page rise pt-16 pb-12 md:pt-24 md:pb-16">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
            {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{subtitle}</p>}
        </header>
    );
}
