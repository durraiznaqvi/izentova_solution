import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Insights",
  "Notes from Izentova Solutions on project management, digital technology, construction and telecom.",
  "/insights"
);

export default function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights"
        title="Insights"
        sub="Our insights program is in development. Articles will cover the areas below as they are published."
      />
      <section className="section section-soft">
        <div className="wrap">
          <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white px-6 py-14 text-center shadow-[var(--shadow)]">
            <p className="eyebrow">Coming soon</p>
            <h2 className="display h2 mt-4">No published insights yet</h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] text-[var(--muted)]">
              Nothing has been published yet. Please check back.
            </p>
            <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
              {solutions.map((s) => <li key={s.id} className="tag">{s.name}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
