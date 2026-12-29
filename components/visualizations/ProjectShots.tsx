import Image from "next/image";
import { projects } from "@/data/projects";

/** Screens from our own published project pages: a website with an app over it. */
export default function ProjectShots() {
  const [site, , app] = projects;
  return (
    <div className="relative pb-10 pr-6">
      <Image src={site.card.src} alt={site.card.alt} width={960} height={600} sizes="(min-width: 1024px) 40vw, 90vw"
        className="h-auto w-full rounded-2xl border border-[var(--line)] shadow-[var(--shadow)]" />
      <Image src={app.card.src} alt={app.card.alt} width={960} height={600} sizes="(min-width: 1024px) 24vw, 55vw"
        className="absolute bottom-0 right-0 h-auto w-[58%] rounded-xl border-4 border-white shadow-[0_24px_40px_-20px_rgba(16,69,35,0.45)]" />
    </div>
  );
}
