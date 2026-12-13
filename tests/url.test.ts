import { test } from "node:test";
import assert from "node:assert/strict";
import { withBase, withoutBase } from "../src/lib/url.ts";

test("withBase leaves paths untouched when the base is the root", () => {
  assert.equal(withBase("/posts/", "/"), "/posts/");
  assert.equal(withBase("/", "/"), "/");
});

test("withBase prefixes root-absolute paths with the base", () => {
  assert.equal(withBase("/posts/", "/repo"), "/repo/posts/");
  assert.equal(withBase("/posts/", "/repo/"), "/repo/posts/");
  assert.equal(withBase("/", "/repo"), "/repo/");
  assert.equal(withBase("/favicon.svg", "repo"), "/repo/favicon.svg");
});

test("withBase ignores URLs that are not root-absolute paths", () => {
  for (const url of [
    "https://example.com/x",
    "//cdn.example.com/x",
    "mailto:me@example.com",
    "#section",
    "relative/path",
  ]) {
    assert.equal(withBase(url, "/repo"), url);
  }
});

test("withoutBase strips the base from a pathname", () => {
  assert.equal(withoutBase("/repo/posts/", "/repo/"), "/posts/");
  assert.equal(withoutBase("/repo/", "/repo/"), "/");
  assert.equal(withoutBase("/repo", "/repo/"), "/");
  assert.equal(withoutBase("/posts/", "/"), "/posts/");
  assert.equal(withoutBase("/other/", "/repo/"), "/other/");
});
