import type { Element, Root, RootContent } from "hast";
import { withBase } from "./url.ts";

/** Attributes that may hold a root-absolute URL in Markdown output. */
const URL_ATTRIBUTES: Record<string, string> = { a: "href", img: "src" };

/**
 * Rehype plugin that prefixes root-absolute links and images in Markdown/MDX
 * content (such as `[manual](/books/manual/)`) with the site base path. It
 * does nothing when the site is served from the root.
 */
export function rehypeBase({ base = "/" }: { base?: string } = {}) {
  return (tree: Root) => {
    if (withBase("/", base) === "/") return;
    const visit = (node: Root | RootContent) => {
      if (node.type === "element") rewrite(node, base);
      if ("children" in node) node.children.forEach(visit);
    };
    visit(tree);
  };
}

function rewrite(node: Element, base: string) {
  const attribute = URL_ATTRIBUTES[node.tagName];
  if (!attribute) return;
  const value = node.properties[attribute];
  if (typeof value === "string")
    node.properties[attribute] = withBase(value, base);
}
