import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/modules/newsletter/components/newsletter-form";
import { navLinks, site, socials } from "@/shared/config/site";
import { Container } from "@/shared/ui/container";
import { socialIcons } from "@/shared/ui/social-icons";
import { BackToTop } from "./back-to-top";

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-24 pb-10">
      <div className="bg-aurora pointer-events-none absolute inset-x-0 bottom-0 h-3/4 opacity-40" />
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl leading-tight font-medium sm:text-5xl">
              Get postcards from <span className="text-gradient-animated italic">the road.</span>
            </p>
            <p className="mt-4 max-w-md text-muted-foreground">
              One monthly letter: new films, field notes and a few places nobody told you about.
            </p>
            <NewsletterForm className="mt-8 max-w-md" />
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-subtle uppercase">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                    <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-subtle uppercase">Follow</h3>
            <ul className="space-y-3">
              {socials.map((s) => {
                const Icon = socialIcons[s.id];
                return (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="glass grid size-10 place-items-center rounded-full transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-4" />
                      </span>
                      {s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a href={`mailto:${site.email}`} className="mt-6 inline-block text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
              {site.email}
            </a>
          </div>
        </div>

        <div
          aria-hidden
          className="font-display mt-20 text-center text-[clamp(4rem,19vw,17rem)] leading-[0.8] font-semibold tracking-tighter text-transparent select-none [-webkit-text-stroke:1px_var(--border)]"
        >
          {site.name}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm text-subtle sm:flex-row">
          <p>
            © {site.year} {site.name}. All journeys reserved.
          </p>
          <p>{site.location}</p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
