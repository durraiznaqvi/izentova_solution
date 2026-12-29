import { Building2, ClipboardList, HardHat } from "lucide-react";

const providers = ["Subcontractors", "Vendors & suppliers", "Site service providers"];

/** Who does what: the client, Izentova as coordinator, and the third parties who carry out the work. */
export default function DeliveryModel() {
  return (
    <figure className="art rounded-[24px] p-5 sm:p-8">
      <ol className="flow">
        <li className="flow-box">
          <Building2 className="h-5 w-5 shrink-0 text-[var(--green)]" strokeWidth={1.6} aria-hidden="true" />
          <span><strong>Your organization</strong>Sets the scope, priorities and approvals</span>
        </li>
        <li className="flow-box flow-main">
          <ClipboardList className="h-5 w-5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span><strong>Izentova coordination</strong>Plans, arranges providers, follows up and reports</span>
        </li>
        <li className="flow-box !block">
          <span className="flex items-center gap-3">
            <HardHat className="h-5 w-5 shrink-0 text-[var(--green)]" strokeWidth={1.6} aria-hidden="true" />
            <strong>Specialized third-party providers</strong>
          </span>
          <ul className="mt-3 flex flex-wrap gap-2">
            {providers.map((p) => <li key={p} className="tag">{p}</li>)}
          </ul>
        </li>
      </ol>
      <figcaption className="mt-5 text-[13px] text-[var(--muted)]">
        Specialist and site activities are carried out by the third-party providers engaged for them.
      </figcaption>
    </figure>
  );
}
