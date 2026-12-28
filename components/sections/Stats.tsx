import { industries, solutions, techCategories } from "@/data/solutions";

// Counted from the site's own content, so the figures can't drift or overstate.
const stats = [
  [solutions.length, "Core disciplines"],
  [solutions.reduce((n, s) => n + s.pageCapabilities.length, 0), "Service capabilities"],
  [techCategories.length, "Technology domains"],
  [industries.length, "Industry sectors"],
] as const;

export default function Stats() {
  return (
    <section aria-label="Izentova at a glance" className="border-b border-[var(--line)] bg-[var(--soft)] py-14">
      <dl className="wrap grid grid-cols-2 gap-y-8 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse border-l border-[#c3d8ca] pl-5 first:border-l-0 first:pl-0 max-lg:border-l-0 max-lg:pl-0">
            <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink)]">{label}</dt>
            <dd className="display text-[44px] leading-none text-[var(--green)]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
