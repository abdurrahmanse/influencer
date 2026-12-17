"use client";

import {
  BookOpen,
  Camera,
  CornerDownLeft,
  Handshake,
  Home,
  Image as ImageIcon,
  Map,
  Moon,
  Palette,
  Play,
  Send,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEventListener } from "usehooks-ts";
import { posts } from "@/modules/blog/data";
import { destinations } from "@/modules/travel/data";
import { navLinks, socials } from "@/shared/config/site";
import { useUiStore } from "@/shared/store/ui-store";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { colorThemes } from "@/shared/theme/themes";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/shared/ui/command";
import { socialIcons } from "@/shared/ui/social-icons";

const navIcons = {
  "/": Home,
  "/about": User,
  "/videos": Play,
  "/travel": Map,
  "/blog": BookOpen,
  "/gallery": ImageIcon,
  "/collab": Handshake,
  "/contact": Send,
} as const;

/** ⌘K command palette for instant navigation and theming. */
export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const setColorTheme = useColorTheme((s) => s.setColorTheme);
  const { commandOpen, setCommandOpen, toggleCommand } = useUiStore();

  useEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleCommand();
    }
  });

  const go = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  return (
    <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
      <CommandInput placeholder="Search pages, journeys, stories…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Pages">
          {navLinks.map((link) => {
            const Icon = navIcons[link.href];
            return (
              <CommandItem key={link.href} value={`page ${link.label}`} onSelect={() => go(link.href)}>
                <Icon />
                {link.label}
                <CornerDownLeft className="ml-auto opacity-40" />
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandGroup heading="Journeys">
          {destinations.map((d) => (
            <CommandItem key={d.slug} value={`journey ${d.name} ${d.country}`} onSelect={() => go(`/travel/${d.slug}`)}>
              <Camera />
              {d.name}, {d.country}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Journal">
          {posts.map((p) => (
            <CommandItem key={p.slug} value={`post ${p.title}`} onSelect={() => go(`/blog/${p.slug}`)}>
              <BookOpen />
              {p.title}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Follow">
          {socials.map((s) => {
            const Icon = socialIcons[s.id];
            return (
              <CommandItem
                key={s.id}
                value={`social ${s.label}`}
                onSelect={() => {
                  setCommandOpen(false);
                  window.open(s.href, "_blank", "noopener,noreferrer");
                }}
              >
                <Icon />
                {s.label}
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandGroup heading="Theme">
          <CommandItem
            value="toggle light dark mode"
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              setCommandOpen(false);
            }}
          >
            <Moon />
            Toggle light / dark
          </CommandItem>
          {colorThemes.map((t) => (
            <CommandItem
              key={t.id}
              value={`color theme ${t.label}`}
              onSelect={() => {
                setColorTheme(t.id);
                setCommandOpen(false);
              }}
            >
              <Palette />
              {t.label} theme
              <span className="ml-auto flex -space-x-1.5">
                {t.swatch.map((c) => (
                  <span key={c} className="size-3.5 rounded-full ring-2 ring-popover" style={{ background: c }} />
                ))}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
