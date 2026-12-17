"use client";

import { Command } from "cmdk";
import {
  BookOpen,
  Camera,
  CornerDownLeft,
  Handshake,
  Home,
  Image as ImageIcon,
  Map,
  Moon,
  Play,
  Search,
  Send,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEventListener } from "usehooks-ts";
import { navLinks, socials } from "@/shared/config/site";
import { useUiStore } from "@/shared/store/ui-store";
import { socialIcons } from "@/shared/ui/social-icons";
import { destinations } from "@/modules/travel/data";
import { posts } from "@/modules/blog/data";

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

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground aria-selected:bg-primary/15 aria-selected:text-foreground";
const headingClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-subtle";

/** ⌘K command palette for instant navigation. */
export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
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
    <Command.Dialog
      open={commandOpen}
      onOpenChange={setCommandOpen}
      label="Command menu"
      overlayClassName="fixed inset-0 z-[150] bg-black/50 backdrop-blur-sm"
      contentClassName="glass-strong fixed top-[16vh] left-1/2 z-[160] w-[min(92vw,40rem)] -translate-x-1/2 overflow-hidden rounded-3xl"
    >
      <div className="flex items-center gap-3 border-b px-5">
        <Search className="size-5 text-subtle" />
        <Command.Input
          placeholder="Search pages, journeys, stories…"
          className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-subtle"
        />
      </div>
      <Command.List className="no-scrollbar max-h-[50vh] overflow-y-auto p-2">
        <Command.Empty className="py-10 text-center text-sm text-muted-foreground">No results found.</Command.Empty>

        <Command.Group heading="Pages" className={headingClass}>
          {navLinks.map((link) => {
            const Icon = navIcons[link.href];
            return (
              <Command.Item key={link.href} value={`page ${link.label}`} onSelect={() => go(link.href)} className={itemClass}>
                <Icon className="size-4" />
                {link.label}
                <CornerDownLeft className="ml-auto size-3.5 opacity-40" />
              </Command.Item>
            );
          })}
        </Command.Group>

        <Command.Group heading="Journeys" className={headingClass}>
          {destinations.map((d) => (
            <Command.Item key={d.slug} value={`journey ${d.name} ${d.country}`} onSelect={() => go(`/travel/${d.slug}`)} className={itemClass}>
              <Camera className="size-4" />
              {d.name}, {d.country}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Journal" className={headingClass}>
          {posts.map((p) => (
            <Command.Item key={p.slug} value={`post ${p.title}`} onSelect={() => go(`/blog/${p.slug}`)} className={itemClass}>
              <BookOpen className="size-4" />
              {p.title}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Follow" className={headingClass}>
          {socials.map((s) => {
            const Icon = socialIcons[s.id];
            return (
              <Command.Item
                key={s.id}
                value={`social ${s.label}`}
                onSelect={() => {
                  setCommandOpen(false);
                  window.open(s.href, "_blank", "noopener,noreferrer");
                }}
                className={itemClass}
              >
                <Icon className="size-4" />
                {s.label}
              </Command.Item>
            );
          })}
        </Command.Group>

        <Command.Group heading="Preferences" className={headingClass}>
          <Command.Item
            value="toggle theme dark light"
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              setCommandOpen(false);
            }}
            className={itemClass}
          >
            <Moon className="size-4" />
            Toggle theme
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
