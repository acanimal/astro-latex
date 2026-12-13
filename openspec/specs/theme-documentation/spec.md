# theme-documentation Specification

## Purpose
The theme documents itself. A manual typeset with the theme explains every feature and configuration option, and sample posts demonstrate each feature live, so users can learn the theme by reading the site it produces.

## Requirements

### Requirement: Manual shipped as a book
The theme SHALL ship a book titled "The astro-latex Manual" as sample content. It SHALL be published at `/books/manual/` and read through the theme's own book features: table of contents, numbered chapters, chapter navigation and a lettered appendix.

#### Scenario: Reading the manual
- **WHEN** the site is built with the default sample content
- **THEN** `/books/manual/` lists a front-matter preface, numbered chapters and an appendix, and each chapter page links to the previous and next chapter

#### Scenario: Manual in search
- **WHEN** search is enabled and the site is built
- **THEN** searching for a configuration key such as `perPage` returns a manual page

### Requirement: Every configuration option documented
The manual SHALL document every option in the site configuration file: every key of the site, posts and features settings, including nested keys, plus the fields of social and share links. Each option SHALL state its type, its default value and its effect.

#### Scenario: Looking up a feature flag
- **WHEN** a reader looks up `dynamicOgImage` in the manual
- **THEN** they find its type (boolean), its default (`true`) and what changes when it is disabled

#### Scenario: Share link template
- **WHEN** a reader looks up share links
- **THEN** the manual explains the `{url}` and `{title}` placeholders and gives an example

### Requirement: Every frontmatter field documented
The manual SHALL document every frontmatter field accepted by posts, pages, books and book chapters. Each field SHALL state its type, whether it is required, its default and its effect, and the manual SHALL list the values of enumerated fields.

#### Scenario: Looking up a chapter field
- **WHEN** a reader looks up `matter`
- **THEN** the manual lists `front`, `main` and `appendix`, states that `main` is the default and explains how each part is ordered and numbered

#### Scenario: Letter-only fields
- **WHEN** a reader looks up `recipient`
- **THEN** the manual states that it is only valid with the `letter` document class and that the build fails otherwise

### Requirement: Complete reference appendix
The manual SHALL contain a reference appendix with tables of every configuration option and every frontmatter field, grouped by where it applies. Each entry SHALL link to, or name, the chapter that explains it.

#### Scenario: One place for all options
- **WHEN** a reader opens the reference appendix
- **THEN** they find every configuration key and every frontmatter field of posts, pages, books and chapters in its tables

### Requirement: Automated documentation coverage check
The project's test suite MUST fail when a configuration key or frontmatter field is missing from the manual's reference appendix, and the failure MUST name each missing option.

#### Scenario: New option without documentation
- **WHEN** a developer adds a frontmatter field to the posts schema without adding it to the reference appendix and runs the tests
- **THEN** the documentation coverage test fails and names the new field

#### Scenario: Complete documentation
- **WHEN** every option is listed in the reference appendix
- **THEN** the documentation coverage test passes

### Requirement: Showcase posts demonstrate features live
The sample posts SHALL demonstrate the theme's features in use, and each SHALL link to the manual chapter that explains its feature. Every document class and every class option SHALL be demonstrated by at least one published sample. The sample content SHALL also include one draft and one scheduled post.

#### Scenario: Document class coverage
- **WHEN** the site is built with the default sample content
- **THEN** there is at least one published `article`, one `report`, one `letter` and one document using `twocolumn`

#### Scenario: Link to explanation
- **WHEN** a reader opens a showcase post
- **THEN** the post links to the manual chapter that documents the feature it shows

### Requirement: Disabled-by-default features described
The manual SHALL describe features that are disabled in the default configuration, and how to enable them, even though the sample site cannot show them live.

#### Scenario: Edit link
- **WHEN** a reader looks up the "View source" link
- **THEN** the manual explains `editPost.enabled` and `editPost.url` and shows a configuration example

### Requirement: README as entry point
The README SHALL introduce the theme, explain how to get started, summarize the project structure and configuration options, and link to the manual for details. All README content SHALL be in English.

#### Scenario: Finding detailed docs
- **WHEN** a developer reads the README
- **THEN** it points them to the manual for the full documentation of each option

### Requirement: Removing sample content
The README and the manual preface SHALL explain how to remove all sample content (the manual, the example book, the sample posts and pages) so a user can start their own site. After that removal the site MUST still build.

#### Scenario: Starting a fresh blog
- **WHEN** a user follows the removal instructions and adds one post of their own
- **THEN** the site builds without errors and shows only their content
