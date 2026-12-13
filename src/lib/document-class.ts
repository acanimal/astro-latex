import type { DocumentClass } from "../config.ts";

/** Document classes accepted in `documentclass`. */
export const DOCUMENT_CLASSES = [
  "article",
  "report",
  "letter",
] as const satisfies readonly DocumentClass[];

/** Options accepted in `classoptions`. */
export const CLASS_OPTIONS = ["twocolumn"] as const;

export type ClassOption = (typeof CLASS_OPTIONS)[number];

/** Frontmatter fields that only make sense in a `letter`. */
export const LETTER_FIELDS = [
  "address",
  "recipient",
  "opening",
  "closing",
  "signature",
] as const;

export type LetterField = (typeof LETTER_FIELDS)[number];

export interface DocumentClassData extends Partial<
  Record<LetterField, string>
> {
  /** `undefined` only in pages that keep the plain look. */
  documentclass?: DocumentClass;
  classoptions?: readonly ClassOption[];
}

export interface DocumentClassIssue {
  path: string[];
  message: string;
}

/**
 * Cross-field checks that a per-field schema cannot express: options that are
 * not available for the declared class, and letter fields outside a letter.
 */
export function documentClassIssues(
  data: DocumentClassData,
): DocumentClassIssue[] {
  const issues: DocumentClassIssue[] = [];
  const cls = data.documentclass;

  if (data.classoptions?.includes("twocolumn")) {
    if (cls === "letter") {
      issues.push({
        path: ["classoptions"],
        message:
          'The "twocolumn" option is not available for the "letter" class',
      });
    } else if (cls === undefined) {
      issues.push({
        path: ["classoptions"],
        message:
          'The "twocolumn" option requires a `documentclass` ("article" or "report")',
      });
    }
  }

  if (cls !== "letter") {
    for (const field of LETTER_FIELDS) {
      if (data[field] !== undefined) {
        issues.push({
          path: [field],
          message: `\`${field}\` is only valid with \`documentclass: letter\``,
        });
      }
    }
  }

  return issues;
}
