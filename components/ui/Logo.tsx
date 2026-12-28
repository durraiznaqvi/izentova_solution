import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Logo({
  tone = "dark",
  className,
  priority = false,
}: {
  /** "dark" for light surfaces, "light" for deep green surfaces */
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={tone === "dark" ? "/brand/logo-green.png" : "/brand/logo-green-light.png"}
      alt="Izentova Solutions"
      width={600}
      height={151}
      sizes="220px"
      priority={priority}
      className={cn("h-11 w-auto", className)}
    />
  );
}
