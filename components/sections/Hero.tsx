import Stage from "@/components/three/Stage";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      data-tilt
      className="relative overflow-hidden border-b border-[var(--line)] bg-[radial-gradient(70%_90%_at_75%_40%,var(--soft),transparent_70%)]"
    >
      <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="relative z-10">
          <p className="eyebrow">Project delivery and technology · Riyadh</p>
          <h1 className="display h1-split mt-5">
            Technology Solutions. <span className="text-[var(--green)]">Practical Execution.</span>
          </h1>
          <p className="lead mt-6 max-w-[540px]">
            Izentova delivers project management and operational support, digital and technology solutions,
            construction and technical services, and telecommunications infrastructure for businesses.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/solutions">Explore Our Services</Button>
            <Button href="/contact" variant="ghost">Contact Izentova</Button>
          </div>
        </div>

        {/* the two lead divisions */}
        <div className="relative mx-auto w-full max-w-[560px] pb-6">
          <Stage
            kind="coordination"
            label="3D model of a project board linked to teams, resources and vendors"
            className="aspect-[1/0.92] w-[78%]"
          />
          <div className="art absolute bottom-0 right-0 w-[44%] rounded-[20px] p-1">
            <Stage kind="neural" label="3D model of an AI network, representing digital solutions" className="aspect-[1/0.86] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
