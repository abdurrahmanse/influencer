"use client";

import {
  Backpack,
  BookOpen,
  Camera,
  CornerDownLeft,
  Handshake,
  Home,
  Image as ImageIcon,
  Layers,
  Link2,
  Map,
  Moon,
  Palette,
  Play,
  Send,
  Sparkles,
  Type,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEventListener } from "usehooks-ts";
import { posts } from "@/data/blog";
import { gearItems } from "@/data/gear";
import { looks } from "@/data/lookbook";
import { navLinks, socials } from "@/data/site";
import { destinations } from "@/data/travel";
import { videos } from "@/data/videos";
import { useUiStore } from "@/shared/store/ui-store";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { colorThemes, fontPairings, surfaceStyles } from "@/shared/theme/themes";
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
  "/lookbook": Sparkles,
  "/travel": Map,
  "/blog": BookOpen,
  "/gallery": ImageIcon,
  "/gear": Backpack,
  "/collab": Handshake,
  "/links": Link2,
  "/contact": Send,
} as const;

/** ⌘K command palette for instant navigation and live theme studio controls. */
export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { setColorTheme, setFontPairing, setSurfaceStyle } = useColorTheme();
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
      <CommandInput placeholder="Search pages, films, looks, journeys, gear, themes…" />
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

        <CommandGroup heading="Films">
          {videos.map((v) => (
            <CommandItem
              key={v.slug}
              value={`film video ${v.title} ${v.category}`}
              onSelect={() => go("/videos")}
            >
              <Play />
              {v.title}
              <span className="ml-auto text-xs text-muted-foreground">{v.duration}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Lookbook">
          {looks.map((l) => (
            <CommandItem key={l.id} value={`look ${l.title} ${l.location}`} onSelect={() => go("/lookbook")}>
              <Sparkles />
              {l.title} · {l.location}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Journeys">
          {destinations.map((d) => (
            <CommandItem
              key={d.slug}
              value={`journey ${d.name} ${d.country}`}
              onSelect={() => go(`/travel/${d.slug}`)}
            >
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

        <CommandGroup heading="Gear">
          {gearItems.map((g) => (
            <CommandItem key={g.id} value={`gear kit ${g.name} ${g.category}`} onSelect={() => go("/gear")}>
              <Backpack />
              {g.name}
              <span className="ml-auto text-xs text-muted-foreground">{g.weightGrams}g</span>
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

        <CommandGroup heading="Theme Studio">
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
              {t.label} palette
              <span className="ml-auto flex -space-x-1.5">
                {t.swatch.map((c) => (
                  <span
                    key={c}
                    className="size-3.5 rounded-full ring-2 ring-popover"
                    style={{ background: c }}
                  />
                ))}
              </span>
            </CommandItem>
          ))}
          {fontPairings.map((f) => (
            <CommandItem
              key={f.id}
              value={`font typography ${f.label} ${f.description}`}
              onSelect={() => {
                setFontPairing(f.id);
                setCommandOpen(false);
              }}
            >
              <Type />
              {f.label} typography ({f.description})
            </CommandItem>
          ))}
          {surfaceStyles.map((s) => (
            <CommandItem
              key={s.id}
              value={`surface style ${s.label}`}
              onSelect={() => {
                setSurfaceStyle(s.id);
                setCommandOpen(false);
              }}
            >
              <Layers />
              {s.label} surface
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
