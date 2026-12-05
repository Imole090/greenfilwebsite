export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} className="group border-b border-line" open={i === 0}>
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 font-serif text-lg sm:text-xl">
            {f.q}
            <span aria-hidden className="grid size-8 shrink-0 place-items-center border border-line text-lg leading-none text-primary group-open:hidden">+</span>
            <span aria-hidden className="hidden size-8 shrink-0 place-items-center border border-primary bg-primary text-lg leading-none text-white group-open:grid">−</span>
          </summary>
          <p className="t-body max-w-prose pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
