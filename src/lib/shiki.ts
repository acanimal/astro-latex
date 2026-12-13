import type { Element } from "hast";
import type { ShikiTransformer } from "shiki";

/**
 * Reads `title="file.js"` from the code block meta and wraps the `<pre>` in a
 * `<figure>` with the name as its `<figcaption>`.
 */
export function transformerTitle(): ShikiTransformer {
  return {
    name: "astro-latex:title",
    root(root) {
      const raw =
        (this.options.meta as { __raw?: string } | undefined)?.__raw ?? "";
      const match = raw.match(/title=(?:"([^"]+)"|'([^']+)')/);
      const title = match?.[1] ?? match?.[2];
      if (!title) return;
      const pre = root.children.find(
        (n): n is Element => n.type === "element" && n.tagName === "pre",
      );
      if (!pre) return;
      root.children = [
        {
          type: "element",
          tagName: "figure",
          properties: { className: ["code-figure"] },
          children: [
            {
              type: "element",
              tagName: "figcaption",
              properties: {},
              children: [{ type: "text", value: title }],
            },
            pre,
          ],
        },
      ];
    },
  };
}
