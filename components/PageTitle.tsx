export default function PageTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-sand py-14 text-center">
      <div className="wrap">
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {children ? <div className="mx-auto mt-3 max-w-xl text-muted">{children}</div> : null}
      </div>
    </div>
  );
}
