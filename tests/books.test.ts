import { test } from "node:test";
import assert from "node:assert/strict";
import {
  bookStructure,
  chapterSlug,
  lastPublished,
  latestChapter,
  neighbors,
  publishedStructure,
  validateBooks,
  type ChapterLike,
  type Matter,
} from "../src/lib/books.ts";

const NOW = new Date("2026-12-13T12:00:00Z");

function chapter(
  id: string,
  extra: Partial<ChapterLike["data"]> & { matter?: Matter } = {},
): ChapterLike {
  return {
    id,
    data: {
      title: id,
      matter: "main",
      pubDate: new Date("2026-12-01T00:00:00Z"),
      draft: false,
      ...extra,
    },
  };
}

test("chapterSlug strips the ordering prefix", () => {
  assert.equal(chapterSlug(chapter("numbers/01-primes")), "primes");
  assert.equal(chapterSlug(chapter("numbers/02_congruences")), "congruences");
  assert.equal(chapterSlug(chapter("numbers/intro")), "intro");
});

test("chapterSlug prefers the frontmatter slug", () => {
  assert.equal(
    chapterSlug(chapter("numbers/01-primes", { slug: "prime-numbers" })),
    "prime-numbers",
  );
});

test("bookStructure orders front, main and appendix matter", () => {
  const list = bookStructure([
    chapter("n/09-tables", { matter: "appendix" }),
    chapter("n/02-congruences"),
    chapter("n/00-preface", { matter: "front" }),
    chapter("n/01-primes"),
  ]);
  assert.deepEqual(
    list.map((c) => [c.slug, c.label]),
    [
      ["preface", null],
      ["primes", "1"],
      ["congruences", "2"],
      ["tables", "A"],
    ],
  );
  assert.equal(list[0]!.book, "n");
});

test("numbering is stable when an earlier chapter is unpublished", () => {
  const list = publishedStructure(
    [
      chapter("n/01-a"),
      chapter("n/02-b", { draft: true }),
      chapter("n/03-c"),
      chapter("n/04-d", { pubDate: new Date("2027-01-01T00:00:00Z") }),
    ],
    NOW,
  );
  assert.deepEqual(
    list.map((c) => [c.slug, c.label]),
    [
      ["a", "1"],
      ["c", "3"],
    ],
  );
});

test("publishedStructure includes everything in development", () => {
  const list = publishedStructure(
    [chapter("n/01-a"), chapter("n/02-b", { draft: true })],
    NOW,
    true,
  );
  assert.equal(list.length, 2);
});

test("a book without published chapters has an empty structure", () => {
  const list = publishedStructure(
    [chapter("n/01-a", { draft: true }), chapter("n/02-b", { draft: true })],
    NOW,
  );
  assert.deepEqual(list, []);
  assert.equal(lastPublished(list), undefined);
});

test("neighbors omits the missing ends", () => {
  const list = [{ id: "a" }, { id: "b" }, { id: "c" }];
  assert.deepEqual(neighbors(list, "a"), { prev: undefined, next: list[1] });
  assert.deepEqual(neighbors(list, "b"), { prev: list[0], next: list[2] });
  assert.deepEqual(neighbors(list, "c"), { prev: list[1], next: undefined });
  assert.deepEqual(neighbors(list, "x"), {});
});

test("lastPublished returns the most recent date", () => {
  const last = lastPublished([
    chapter("n/01-a", { pubDate: new Date("2026-01-01T00:00:00Z") }),
    chapter("n/02-b", { pubDate: new Date("2026-06-01T00:00:00Z") }),
  ]);
  assert.equal(last?.toISOString(), "2026-06-01T00:00:00.000Z");
});

test("latestChapter returns the chapter published last, whatever the order", () => {
  const newest = chapter("n/01-a", {
    pubDate: new Date("2026-06-01T00:00:00Z"),
  });
  const latest = latestChapter([
    newest,
    chapter("n/02-b", { pubDate: new Date("2026-01-01T00:00:00Z") }),
  ]);
  assert.equal(latest, newest);
  assert.equal(latestChapter([]), undefined);
});

test("validateBooks accepts a valid book", () => {
  assert.doesNotThrow(() =>
    validateBooks([{ id: "n" }], [chapter("n/01-a"), chapter("n/02-b")]),
  );
});

test("validateBooks rejects chapters without index", () => {
  assert.throws(
    () => validateBooks([{ id: "n" }], [chapter("orphan/01-a")]),
    /books\/orphan\/.*no index\.md/,
  );
});

test("validateBooks rejects duplicate slugs naming both files", () => {
  assert.throws(
    () =>
      validateBooks(
        [{ id: "n" }],
        [chapter("n/01-primes"), chapter("n/02-primes")],
      ),
    /slug "primes": n\/01-primes and n\/02-primes/,
  );
});

test("validateBooks rejects more than 26 appendices", () => {
  const appendices = Array.from({ length: 27 }, (_, i) =>
    chapter(`n/${String(i).padStart(2, "0")}-app${i}`, { matter: "appendix" }),
  );
  assert.throws(
    () => validateBooks([{ id: "n" }], appendices),
    /27 appendices/,
  );
});
