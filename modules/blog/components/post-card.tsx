import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import type { Post } from "@/data/blog";
import { formatDate, minutesToRead } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";

export function PostCard({ post, featured }: { post: Post; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} data-cursor="view" className="group block">
      <article className={featured ? "grid gap-8 md:grid-cols-2 md:items-center" : ""}>
        <div
          className={`glass relative overflow-hidden rounded-3xl ${featured ? "aspect-[4/3]" : "aspect-[16/11]"}`}
        >
          <ArtImage
            src={post.image}
            seed={post.art.seed}
            variant={post.art.variant}
            alt={post.title}
            className="transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className={featured ? "" : "mt-5"}>
          <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Badge>{post.category}</Badge>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" /> {minutesToRead(post.body)} min
            </span>
          </div>
          <h3
            className={`font-display leading-tight font-medium text-balance transition-colors group-hover:text-primary ${
              featured ? "text-4xl sm:text-5xl" : "text-2xl"
            }`}
          >
            {post.title}
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary">
            Read story{" "}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </div>
      </article>
    </Link>
  );
}
