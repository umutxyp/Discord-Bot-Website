/** A legal page: its sections, with a list of them to jump to on wide screens. */
export function Legal({ doc, contents }) {
    const id = (i) => `s-${i + 1}`;
    return (
        <div className="container-page grid gap-12 lg:grid-cols-[14rem_minmax(0,44rem)] lg:gap-16">
            <nav aria-label={contents} className="hidden lg:block">
                <div className="sticky top-24">
                    <p className="text-sm font-medium">{contents}</p>
                    <ol className="mt-4 space-y-2.5 border-l">
                        {doc.sections.map((section, i) => (
                            <li key={section.heading}>
                                <a href={`#${id(i)}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
                                    {section.heading}
                                </a>
                            </li>
                        ))}
                    </ol>
                </div>
            </nav>
            <article className="space-y-12">
                {doc.sections.map((section, i) => (
                    <section key={section.heading} id={id(i)}>
                        <h2 className="text-xl font-semibold tracking-tight">{section.heading}</h2>
                        {section.text && <p className="mt-4 leading-7 text-muted-foreground">{section.text}</p>}
                        {section.items && (
                            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground marker:text-subtle">
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        )}
                        {section.note && <p className="mt-5 border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">{section.note}</p>}
                    </section>
                ))}
            </article>
        </div>
    );
}
