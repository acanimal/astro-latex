import { test } from "node:test";
import assert from "node:assert/strict";
import { isCurrent, primaryLinks, secondaryLinks } from "../src/lib/nav.ts";

const labels = {
  posts: "Posts",
  books: "Books",
  tags: "Tags",
  archives: "Archives",
  search: "Search",
};

const hrefs = (links: { href: string }[]) => links.map((l) => l.href);

test("primaryLinks lists posts, books, pages in order and search", () => {
  const links = primaryLinks({
    labels,
    hasBooks: true,
    pages: [
      { id: "about", title: "About" },
      { id: "uses", title: "Uses" },
    ],
    search: true,
  });
  assert.deepEqual(hrefs(links), [
    "/posts/",
    "/books/",
    "/about/",
    "/uses/",
    "/search/",
  ]);
  assert.equal(links[2]!.label, "About");
});

test("primaryLinks omits books when none is published and search when off", () => {
  const links = primaryLinks({
    labels,
    hasBooks: false,
    pages: [],
    search: false,
  });
  assert.deepEqual(hrefs(links), ["/posts/"]);
});

test("primaryLinks never includes tags or archives", () => {
  const links = primaryLinks({
    labels,
    hasBooks: true,
    pages: [],
    search: true,
  });
  assert.ok(!hrefs(links).includes("/tags/"));
  assert.ok(!hrefs(links).includes("/archives/"));
});

test("secondaryLinks lists tags and archives only when enabled", () => {
  assert.deepEqual(hrefs(secondaryLinks({ labels, archives: true })), [
    "/tags/",
    "/archives/",
  ]);
  assert.deepEqual(hrefs(secondaryLinks({ labels, archives: false })), [
    "/tags/",
  ]);
});

test("isCurrent matches the section and the pages below it", () => {
  assert.ok(isCurrent("/posts/", "/posts/"));
  assert.ok(isCurrent("/posts", "/posts/"));
  assert.ok(isCurrent("/posts/knuth-and-tex/", "/posts/"));
  assert.ok(!isCurrent("/postscript/", "/posts/"));
  assert.ok(!isCurrent("/about/", "/posts/"));
});

test("isCurrent matches the home page only on itself", () => {
  assert.ok(isCurrent("/", "/"));
  assert.ok(!isCurrent("/posts/", "/"));
});
