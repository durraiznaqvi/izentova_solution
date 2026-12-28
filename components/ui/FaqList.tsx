import { Plus } from "lucide-react";

export default function FaqList({ items, name }: { items: { q: string; a: string }[]; name: string }) {
  return items.map((f, i) => (
    <details key={f.q} name={name} open={i === 0} className="group border-b border-[var(--line)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-1 py-6 font-[family-name:var(--f-head)] text-[16.5px] font-semibold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
        {f.q}
        <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
      </summary>
      <p className="max-w-[660px] px-1 pb-6 text-[14.5px] text-[var(--muted)]">{f.a}</p>
    </details>
  ));
}
