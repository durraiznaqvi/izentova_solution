import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Button({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: "primary" | "ghost" | "light";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={cn("btn", `btn-${variant}`, className)}>
      {children}
    </Link>
  );
}
