---
title: Cooper Bold Logo Wrangler Plugin
type: entity
summary: The plugin itself: identifiers, version, PHP classes per surface, and bootstrap behavior.
created: 2026-06-12
updated: 2026-12-08
last_verified: 2026-12-08
tags: [wordpress, plugin, logo-soup, cooper-bold, logo-wrangler]
aliases: [logo-soup-plugin, balanced-logos, logo-wrangler, cooper-bold-logo-wrangler]
status: active
sources: [cooper-bold-logo-wrangler.php, includes/, package.json, readme.txt, "commit a5bc12b", "commit 403645d", "commits ea9794d, 7e5876d, 161fd9d, 2afd46e, ffe7d04, 91b0435, 93ec2fb, fd9929d"]
---

# Cooper Bold Logo Wrangler Plugin

WordPress plugin in this repository for displaying normalized logo strips on the front end. Earlier names, oldest first: Cooper Bold Logo Soup, Logo Soup, Logo Soup by Cooper Bold, Balanced Logos ([[0003-plugin-name-cooper-bold-logo-wrangler]]).

## What it is

- **Main file:** `cooper-bold-logo-wrangler.php`
- **Package:** `CooperBoldLogoWrangler` / prefix `COOPBOLO_*` and `coopbolo_*` since 1.3.5 (`CB_LW_*` / `cb_lw_*` before; see [[0007-coopbolo-prefix]])
- **Version:** **1.5.5** on `main` (`COOPBOLO_VERSION`, `Version` header, `package.json`, `block.json`, `readme.txt` Stable tag). 1.5.5 (commit `93ec2fb` + `fd9929d`, 2026-12-07) drops `role="listitem"` from logos copied into carousel slides so screen readers and accessibility checkers no longer report list items outside a list ([[carousel-and-splide]]). 1.5.4 (commit `161fd9d`, 2026-11-24) re-removes the 1.2.x shortcode/class support added in 1.5.3 because the one site that needed it kept those names in its own code, so the plugin registers only `[logo_wrangler]` again. 1.5.2 (`ea9794d`, 2026-11-23) keeps collections saved by 1.2.x rendering after updating, and `7e5876d` adds 2 PHPUnit follow-ups (non-array meta fallback, empty-save behavior). 1.5.0 (`403645d`, 2026-11-09) is the React-free frontend ([[0009-react-free-frontend]]). **WP.org has 1.5.5** since 2026-12-07 (`v1.5.5` tag → `.github/workflows/deploy.yml`). [[0007-coopbolo-prefix]] [[0008-remove-old-product-names]] [[rapidsos-site]] [[wporg-review-thread]]
- **Text domain:** `cooper-bold-logo-wrangler`
- **Upstream:** Wraps `@sanity-labs/logo-soup` npm package
- **Release ZIP:** now ships `src/` + `package.json` alongside compiled `build/` (since 1.3.1) so WP.org reviewers can regenerate assets via `@wordpress/scripts` ([[0004-ship-source-in-release-zip]])

## How it's used in this project

| Surface | Identifier | PHP class |
| --- | --- | --- |
| Block | `cooper-bold/logo-wrangler` | `COOPBOLO_Plugin` (register + render) |
| Shortcode | `logo_wrangler` (the only one since 1.4.0) | `COOPBOLO_Plugin` |
| Render | shared | `COOPBOLO_Renderer` |
| Assets | `build/view.js` | `COOPBOLO_Assets` |
| Collections CPT | `coopbolo_collection` (was `cb_logo_collection` through 1.3.4) | `COOPBOLO_Collections` |

Bootstrap: `plugins_loaded` → `COOPBOLO_Plugin::instance()`. The legacy `balanced-logos.php` loader and the `active_plugins` activate/update migration are **gone since 1.4.0** (commit `a5bc12b`) — the plugin no longer reads or writes `active_plugins` at all; a site with the old loader path still listed there simply has its missing file skipped, and the deactivate hook now only clears the collections `coopbolo_schema_version` option. History and rationale: [[0002-migrate-legacy-plugin-path-activate-only]] (superseded) and [[0008-remove-old-product-names]].

## Key details

- Block metadata: `src/block/block.json`
- Build output: `build/` via `npm run build`
- Repo remote: `github.com/CooperBold/cooper-bold-logo-wrangler` (renamed from `cooper-bold-logo-soup` on 2026-10-30, commit `3b97d49`; the old URL redirects)
- Frontend CSS: `.cb-lw-wrapper` / `.cb-lw-inner` (the duplicated legacy `.cb-balanced-logos-*` classes were removed in 1.4.0; `cb-lw-*` is deliberate, themes target it)

## Related

- [[overview]] · [[rendering-pipeline]] · [[logo-collections]] · [[carousel-and-splide]]
- [[sanity-logo-soup]]
- [[gutenberg-block-balanced-logos]]
