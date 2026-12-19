"use client";

import { Menu, Search, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/shared/components/brand-logo";
import { navbarContent, topNavLinks } from "@/data/site";
import { cn } from "@/shared/lib/cn";
import { useUiStore } from "@/shared/store/ui-store";
import { Button } from "@/shared/ui/button";
import { MobileMenu } from "./mobile-menu";
import { SavedDrawer } from "./saved-drawer";
import { ThemeSwitcher } from "./theme-switcher";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { menuOpen, setMenuOpen, setCommandOpen } = useUiStore();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 240 && !menuOpen);
    setScrolled(latest > 24);
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", menuOpen);
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "flex w-full max-w-6xl items-center justify-between gap-2 rounded-full px-3 py-2 pl-5 transition-all duration-500",
            scrolled ? "glass-strong" : "border border-transparent",
          )}
        >
          <BrandLogo />

          <ul className="hidden items-center gap-0.5 lg:flex">
            {topNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                    isActive(link.href) ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="glass absolute inset-0 -z-10 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu"
              className="glass hidden h-11 items-center gap-2.5 rounded-full px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex"
            >
              <Search className="size-4" />
              <span className="hidden xl:inline">{navbarContent.searchLabel}</span>
              <kbd className="hidden rounded-md bg-border px-1.5 py-0.5 text-[10px] font-bold tracking-wider xl:inline">
                {navbarContent.shortcut}
              </kbd>
            </button>
            <SavedDrawer />
            <ThemeSwitcher />
            <Button asChild className="hidden sm:inline-flex">
              <Link href={navbarContent.ctaHref}>{navbarContent.ctaLabel}</Link>
            </Button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="glass grid size-11 place-items-center rounded-full lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} isActive={isActive} />
    </>
  );
}
