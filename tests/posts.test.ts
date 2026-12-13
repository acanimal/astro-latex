import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatDateInZone,
  frontmatterDateToInstant,
  wallClockToInstant,
} from "../src/lib/dates.ts";
import {
  collectTags,
  featuredPosts,
  groupByYearMonth,
  isPublished,
  postsWithTag,
  recentPosts,
  tagSlug,
  type PostLike,
} from "../src/lib/posts.ts";

function post(
  id: string,
  pubDate: string,
  extra: Partial<PostLike["data"]> = {},
): PostLike {
  return {
    id,
    data: {
      title: id,
      pubDate: new Date(pubDate),
      draft: false,
      featured: false,
      tags: [],
      timezone: "UTC",
      ...extra,
    },
  };
}

test("wallClockToInstant reads wall-clock time in the given zone", () => {
  // 09:00 in Mexico City (UTC-6) = 15:00 UTC
  const instant = wallClockToInstant(
    new Date("2026-12-12T09:00:00Z"),
    "America/Mexico_City",
  );
  assert.equal(instant.toISOString(), "2026-12-12T15:00:00.000Z");
});

test("wallClockToInstant handles daylight saving time", () => {
  // Madrid: UTC+1 in winter, UTC+2 in summer
  assert.equal(
    wallClockToInstant(
      new Date("2026-01-15T12:00:00Z"),
      "Europe/Madrid",
    ).toISOString(),
    "2026-01-15T11:00:00.000Z",
  );
  assert.equal(
    wallClockToInstant(
      new Date("2026-07-15T12:00:00Z"),
      "Europe/Madrid",
    ).toISOString(),
    "2026-07-15T10:00:00.000Z",
  );
});

test("a date without time keeps its day in its zone", () => {
  const instant = wallClockToInstant(
    new Date("2026-12-12T00:00:00Z"),
    "America/Los_Angeles",
  );
  assert.equal(
    formatDateInZone(instant, "es", "America/Los_Angeles"),
    "12 de diciembre de 2026",
  );
});

test("frontmatterDateToInstant: string without offset, with offset, and YAML Date", () => {
  // String without seconds (YAML leaves it as is): wall-clock time in the post's zone
  assert.equal(
    frontmatterDateToInstant(
      "2026-08-03T18:30",
      "America/Mexico_City",
    ).toISOString(),
    "2026-08-04T00:30:00.000Z",
  );
  // Date only
  assert.equal(
    frontmatterDateToInstant("2026-12-12", "Europe/Madrid").toISOString(),
    "2026-12-11T23:00:00.000Z",
  );
  // Explicit offset: kept
  assert.equal(
    frontmatterDateToInstant(
      "2026-08-03T18:30:00+02:00",
      "America/Mexico_City",
    ).toISOString(),
    "2026-08-03T16:30:00.000Z",
  );
  // Date already converted by YAML (UTC): wall-clock time in the zone
  assert.equal(
    frontmatterDateToInstant(
      new Date("2026-12-12T09:00:00Z"),
      "America/Mexico_City",
    ).toISOString(),
    "2026-12-12T15:00:00.000Z",
  );
  assert.ok(Number.isNaN(frontmatterDateToInstant("ayer", "UTC").getTime()));
});

test("isPublished excludes drafts and scheduled posts", () => {
  const now = new Date("2026-12-12T12:00:00Z");
  assert.equal(isPublished(post("a", "2026-12-01T00:00:00Z"), now), true);
  assert.equal(
    isPublished(post("b", "2026-12-01T00:00:00Z", { draft: true }), now),
    false,
  );
  assert.equal(isPublished(post("c", "2026-12-20T00:00:00Z"), now), false);
  // In development all posts are shown
  assert.equal(isPublished(post("c", "2026-12-20T00:00:00Z"), now, true), true);
});

test("featured and recent posts", () => {
  const posts = [
    post("viejo", "2026-01-01T00:00:00Z"),
    post("nuevo", "2026-06-01T00:00:00Z"),
    post("destacado", "2026-03-01T00:00:00Z", { featured: true }),
    post("medio", "2026-04-01T00:00:00Z"),
  ];
  assert.deepEqual(
    featuredPosts(posts).map((p) => p.id),
    ["destacado"],
  );
  assert.deepEqual(
    recentPosts(posts, 2).map((p) => p.id),
    ["nuevo", "medio"],
  );
});

test("tags: slug, count and filter", () => {
  assert.equal(tagSlug("Matemáticas Discretas"), "matematicas-discretas");
  const posts = [
    post("a", "2026-01-01T00:00:00Z", { tags: ["matemáticas", "tex"] }),
    post("b", "2026-02-01T00:00:00Z", { tags: ["matemáticas"] }),
  ];
  assert.deepEqual(collectTags(posts), [
    { slug: "matematicas", name: "matemáticas", count: 2 },
    { slug: "tex", name: "tex", count: 1 },
  ]);
  assert.deepEqual(
    postsWithTag(posts, "matematicas").map((p) => p.id),
    ["b", "a"],
  );
});

test("groupByYearMonth groups in descending order", () => {
  const groups = groupByYearMonth([
    post("marzo-2025", "2025-03-10T00:00:00Z"),
    post("enero-2026", "2026-01-05T00:00:00Z"),
    post("junio-2026", "2026-06-20T00:00:00Z"),
  ]);
  assert.deepEqual(
    groups.map((y) => [y.year, y.months.map((m) => m.month)]),
    [
      [2026, [6, 1]],
      [2025, [3]],
    ],
  );
  assert.equal(groups[0]!.months[0]!.posts[0]!.day, 20);
});
