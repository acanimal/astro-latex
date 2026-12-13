import { test } from "node:test";
import assert from "node:assert/strict";
import { documentClassIssues } from "../src/lib/document-class.ts";

test("a plain article has no issues", () => {
  assert.deepEqual(documentClassIssues({ documentclass: "article" }), []);
});

test("an article with twocolumn has no issues", () => {
  assert.deepEqual(
    documentClassIssues({
      documentclass: "article",
      classoptions: ["twocolumn"],
    }),
    [],
  );
});

test("a report with twocolumn has no issues", () => {
  assert.deepEqual(
    documentClassIssues({
      documentclass: "report",
      classoptions: ["twocolumn"],
    }),
    [],
  );
});

test("a letter with every letter field has no issues", () => {
  assert.deepEqual(
    documentClassIssues({
      documentclass: "letter",
      classoptions: [],
      address: "1 Main St\nLondon",
      recipient: "Readers",
      opening: "Dear all,",
      closing: "Best,",
      signature: "Ada",
    }),
    [],
  );
});

test("a page without a class and without new fields has no issues", () => {
  assert.deepEqual(documentClassIssues({ classoptions: [] }), []);
});

test("twocolumn with letter is rejected", () => {
  const issues = documentClassIssues({
    documentclass: "letter",
    classoptions: ["twocolumn"],
  });
  assert.equal(issues.length, 1);
  assert.deepEqual(issues[0]!.path, ["classoptions"]);
  assert.match(issues[0]!.message, /twocolumn.*letter/);
});

test("twocolumn without a class is rejected", () => {
  const issues = documentClassIssues({ classoptions: ["twocolumn"] });
  assert.equal(issues.length, 1);
  assert.deepEqual(issues[0]!.path, ["classoptions"]);
});

for (const field of [
  "address",
  "recipient",
  "opening",
  "closing",
  "signature",
] as const) {
  test(`\`${field}\` in an article is rejected`, () => {
    const issues = documentClassIssues({
      documentclass: "article",
      [field]: "x",
    });
    assert.equal(issues.length, 1);
    assert.deepEqual(issues[0]!.path, [field]);
    assert.match(issues[0]!.message, /only valid with `documentclass: letter`/);
  });
}

test("letter fields in a report and in a page without a class are rejected", () => {
  assert.equal(
    documentClassIssues({ documentclass: "report", opening: "Hi" }).length,
    1,
  );
  assert.equal(documentClassIssues({ closing: "Bye" }).length, 1);
});

test("several problems are all reported", () => {
  const issues = documentClassIssues({
    documentclass: "article",
    opening: "Hi",
    signature: "Ada",
  });
  assert.deepEqual(
    issues.map((i) => i.path[0]),
    ["opening", "signature"],
  );
});
