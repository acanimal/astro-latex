/**
 * Documentation coverage: every configuration key and every frontmatter field
 * must be listed in the manual's reference appendix. The sources are read as
 * text because `content.config.ts` depends on the Astro runtime.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FEATURES } from "../src/config.ts";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const REFERENCE = "src/content/books/manual/09-reference.mdx";

/** Property names declared in the given interfaces of `src/config.ts`. */
function interfaceKeys(source: string, names: string[]): string[] {
  const keys: string[] = [];
  for (const name of names) {
    const body = source.match(
      new RegExp(`export interface ${name} \\{([\\s\\S]*?)\\n\\}`),
    )?.[1];
    assert.ok(body, `interface ${name} not found in src/config.ts`);
    for (const [, key] of body.matchAll(/^ {2}(\w+)\??:/gm)) keys.push(key!);
  }
  return keys;
}

/** Configuration options, with nested feature options as `parent.child`. */
function configOptions(): string[] {
  const source = read("src/config.ts");
  const keys = interfaceKeys(source, [
    "SiteConfig",
    "PostsConfig",
    "FeaturesConfig",
    "SocialLink",
    "ShareLink",
  ]);
  const nested = Object.entries(FEATURES).flatMap(([key, value]) =>
    typeof value === "object" && value !== null
      ? Object.keys(value).map((child) => `${key}.${child}`)
      : [],
  );
  // A key with nested options is documented through its children.
  const parents = new Set(nested.map((key) => key.split(".")[0]));
  return [...keys.filter((key) => !parents.has(key)), ...nested];
}

/** Every field of the posts, pages, books and chapters schemas. */
function frontmatterFields(): string[] {
  const source = read("src/content.config.ts");
  const fields = [
    ...source.matchAll(/^\s{2,}(\w+): (?:z\.|timezoneField)/gm),
  ].map((m) => m[1]!);
  return [...new Set(fields)];
}

test("the option extraction finds the expected options", () => {
  const config = configOptions();
  const fields = frontmatterFields();
  // Guards against a silent parse failure that would make the check vacuous.
  assert.ok(config.length >= 20, `only ${config.length} config keys found`);
  assert.ok(fields.length >= 25, `only ${fields.length} fields found`);
  for (const known of ["url", "perPage", "editPost.url", "themeToggle"]) {
    assert.ok(config.includes(known), `config key ${known} not extracted`);
  }
  for (const known of ["pubDate", "timezone", "matter", "recipient", "order"]) {
    assert.ok(fields.includes(known), `field ${known} not extracted`);
  }
});

test("the reference appendix lists every option", () => {
  const reference = read(REFERENCE);
  const missing = [...new Set([...configOptions(), ...frontmatterFields()])]
    .filter((name) => !reference.includes(`\`${name}\``))
    .sort();
  assert.deepEqual(
    missing,
    [],
    `Options missing from ${REFERENCE}: ${missing.join(", ")}`,
  );
});
