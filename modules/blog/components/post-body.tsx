import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugifyHeading } from "@/shared/lib/format";

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return extractText(props?.children);
  }
  return "";
}

export function PostBody({ markdown }: { markdown: string }) {
  return (
    <div className="prose-aria">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children, ...props }) => (
            <h2 id={slugifyHeading(extractText(children))} className="scroll-mt-28" {...props}>
              {children}
            </h2>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
