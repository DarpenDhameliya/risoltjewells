import PageTitle from "./PageTitle";

export default function Prose({ title, intro, sections }: { title: string; intro: string; sections: [string, string][] }) {
  return (
    <>
      <PageTitle title={title}>{intro}</PageTitle>
      <div className="wrap max-w-3xl space-y-8 py-14">
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2 className="mb-2 text-3xl">{heading}</h2>
            <p className="leading-relaxed text-muted">{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
