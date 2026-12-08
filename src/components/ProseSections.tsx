type ProseSection = {
  id?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type ProseSectionsProps = {
  sections: ProseSection[];
};

/** Styled h2 + body blocks for legal / policy pages. */
export default function ProseSections({ sections }: ProseSectionsProps) {
  return (
    <div data-scroll-grid className="space-y-10">
      {sections.map((section) => (
        <section
          key={section.id ?? section.title}
          id={section.id}
          className="scroll-mt-28"
        >
          <h2 className="font-serif text-2xl text-foreground">{section.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-muted sm:text-base">
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-5">
                {section.bullets.map((item) => (
                  <li key={item.slice(0, 48)}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
