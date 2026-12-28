"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { primaryNav, solutionsMenu } from "@/data/nav";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // same-page hash links don't change the pathname, so close on click too
  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header
      className={cn(
        "sticky top-0 z-[100] border-b border-[var(--line)] bg-white transition-shadow",
        scrolled && "shadow-[0_8px_30px_-18px_rgba(16,69,35,0.3)]"
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" aria-label="Izentova Solutions, home" onClick={closeAll} className="shrink-0">
          <Logo priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 min-[1080px]:flex">
          <button
            type="button"
            className="nav-link flex items-center gap-1"
            aria-expanded={megaOpen}
            aria-controls="mega-menu"
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen((v) => !v)}
          >
            Solutions <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {primaryNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={current(link.href)}
              onMouseEnter={() => setMegaOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-[1080px]:block">
          <Button href="/contact">
            Get in touch
          </Button>
        </div>

        <button
          type="button"
          className="-mr-2 cursor-pointer p-2 text-[var(--ink)] min-[1080px]:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {megaOpen && (
        <div
          id="mega-menu"
          className="absolute inset-x-0 top-full hidden border-y border-[var(--line)] bg-white shadow-[0_30px_50px_-30px_rgba(16,69,35,0.3)] min-[1080px]:block"
        >
          <div className="wrap grid grid-cols-6 gap-5 py-9">
            {solutionsMenu.map((cat) => (
              <div key={cat.label}>
                <Link
                  href={cat.href}
                  onClick={closeAll}
                  className="mb-2 block font-[family-name:var(--f-head)] text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--green)]"
                >
                  {cat.label}
                </Link>
                <p className="mb-4 border-b border-[var(--line)] pb-4 text-xs leading-relaxed text-[var(--muted)]">
                  {cat.description}
                </p>
                <ul className="space-y-2">
                  {cat.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={closeAll}
                        className="text-[13px] text-[var(--muted)] hover:text-[var(--green)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-[var(--line)] bg-white min-[1080px]:hidden"
        >
          <nav aria-label="Mobile" className="wrap py-6">
            <p className="eyebrow mb-2">Solutions</p>
            <ul>
              {solutionsMenu.map((cat) => (
                <li key={cat.label}>
                  <Link href={cat.href} onClick={closeAll} className="block py-2.5 text-base text-[var(--ink)]">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-4 border-t border-[var(--line)] pt-4">
              {[...primaryNav, { label: "Contact", href: "/contact" }].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeAll}
                    aria-current={current(link.href)}
                    className="block py-2.5 text-base font-semibold text-[var(--ink)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/contact" className="mt-5 w-full">
              Get in touch
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
