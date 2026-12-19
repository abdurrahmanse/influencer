"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { navLinks } from "@/data/site";
import { cn } from "@/shared/lib/cn";

type MobileMenuProps = {
  open: boolean;
  isActive: (href: string) => boolean;
};

export function MobileMenu({ open, isActive }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-background/95 px-8 py-24 backdrop-blur-2xl lg:hidden"
        >
          <AuroraBackdrop opacity="medium" />
          <ul className="relative space-y-1">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.04 } }}
              >
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block font-display text-4xl tracking-tight sm:text-5xl",
                    isActive(link.href) ? "text-gradient" : "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
