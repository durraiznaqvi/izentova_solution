import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { techCategories } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Insights",
  "Perspectives from Izentova Solutions on telecommunications, AI, IT infrastructure and cybersecurity.",
  "/insights"
);

export default function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights"
        title="Perspective on where technology is heading"
        sub="Our insights program is in development. Coverage will span the disciplines below as articles are published."
      />
      <section className="section section-soft">
        <div className="wrap">
          <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white px-6 py-14 text-center shadow-[var(--shadow)]">
            <p className="eyebrow">Coming soon</p>
            <h2 className="display h2 mt-4">No published insights yet</h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] text-[var(--muted)]">
              We&apos;ll be sharing analysis and technical perspective across these topics as our
              editorial program launches.
            </p>
            <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
              {techCategories.map((cat) => <li key={cat} className="tag">{cat}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
