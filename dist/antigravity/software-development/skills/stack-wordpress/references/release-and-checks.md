# Release and checks · stack-wordpress

Open for Plugin Check, PHP_CodeSniffer (PHPCS) with the WordPress Coding Standards (WPCS), translation files, and sending a plugin to wordpress.org. Facts checked 2026-12-09; links in [`sources.md`](sources.md).

**Contents**

- [1 · PHPCS and WPCS](#1--phpcs-and-wpcs)
- [2 · Plugin Check](#2--plugin-check)
- [3 · Translation files and Thai](#3--translation-files-and-thai)
- [4 · Directory guidelines that shape code](#4--directory-guidelines-that-shape-code)
- [5 · Submission and review](#5--submission-and-review)
- [6 · Release steps](#6--release-steps)

## 1 · PHPCS and WPCS

```bash
composer config allow-plugins.dealerdirect/phpcodesniffer-composer-installer true
composer require --dev wp-coding-standards/wpcs:"^3.0"
vendor/bin/phpcs -ps . --standard=WordPress
```

- From WPCS 3.0.0 on, Composer is the only supported way to install. It needs PHP 7.2 or higher for the tool itself (README checked 2026-12-09).
- Rulesets: `WordPress` (all), `WordPress-Core`, `WordPress-Extra` (adds best practice) and `WordPress-Docs`.
- Put the rules in a `phpcs.xml` in the repo, so every machine and the pipeline run the same thing. Set the text domain and the minimum supported WordPress version there with the property `text_domain` (an array) on `WordPress.WP.I18n`, and `<config name="minimum_wp_version" value="6.9"/>`, which overrides the per-sniff property of the same name; before WPCS 3.0.0 it was `minimum_supported_wp_version` ([Customizable sniff properties](https://github.com/WordPress/WordPress-Coding-Standards/wiki/Customizable-sniff-properties) · checked 2026-12-09).
- Run in the pipeline, per `cicd-and-release`: a failing `WordPress.Security.*` sniff fails the build.

## 2 · Plugin Check

- Plugin Check is the wordpress.org tool that tests a plugin against directory requirements and flags problems in internationalization, accessibility, performance and security. Version 2.2.0 requires WordPress 6.3+ and PHP 7.4+ (plugin page checked 2026-12-09).
- Run it in the admin under Tools > Plugin Check, or `wp plugin check <slug-or-path>`. By default the command line runs static checks only; runtime checks need the checker's `cli.php` loaded with `--require` (same page).
- To be approved in the directory a plugin typically must pass all checks in the "Plugin repo" category. Passing does not guarantee approval, because a person still reviews it (same page).

## 3 · Translation files and Thai

- Make the template: `wp i18n make-pot . languages/my-plugin.pot --slug=my-plugin` ([wp i18n make-pot](https://developer.wordpress.org/cli/commands/i18n/make-pot/) · checked 2026-12-09: `<source> [<destination>]`; `--slug` defaults to the folder name, `--domain` to the plugin's Text Domain header; `--exclude` takes globs, and `node_modules`, `vendor`, `.git` and `*.min.js` are always skipped).
- For a plugin hosted on wordpress.org, translations come from translate.wordpress.org, and since WordPress 4.6 the plugin does not need `load_plugin_textdomain()` when `Requires at least` is 4.6 or higher ([how to internationalize](https://developer.wordpress.org/plugins/internationalization/how-to-internationalize-your-plugin/) · page updated 2026-11-12 · checked 2026-12-09). For a plugin shipped outside the directory with its own `languages/` folder, call `load_plugin_textdomain()` on `init` and set `Domain Path` in the header.
- The text domain equals the plugin slug, lowercase with dashes.
- The handbook page has no Thai-specific rule (checked 2026-12-09). Thai needs no plural forms (one form for all counts), but `_n()` is still the right call so other languages work. The exact plural count for the `th` locale is `ยังไม่ได้ตรวจ`.
- Test Thai on a site set to `th`: long unbroken Thai lines, no spaces between words, can overflow a table cell, so test the layout, not only the strings.
- Dates: `wp_date( get_option( 'date_format' ) )` follows the site language. Buddhist Era years are a display decision, see `i18n-and-locale`.

## 4 · Directory guidelines that shape code

The 18 guidelines are at the Detailed Plugin Guidelines page (page updated 2026-03-11, text last changed 2024-03-15 · checked 2026-12-09). The ones that change what you write:

| # | Rule | What it means in code |
|---|---|---|
| 1 | All code, data, images and bundled libraries are GPL or GPL-compatible | Check the licence of every Composer and npm package before it enters `vendor/` |
| 4 | No obfuscated or minified-only code; source or build tools are public | Keep un-minified source, or link the repo in `readme.txt` |
| 5 | No trialware: features locked or switched off after a trial or quota | A free tier that stops working after N uses is rejected |
| 6 | A service (software as a service, SaaS) is allowed if it gives real function and the readme documents it | A chatbot plugin that calls your cloud API must say so |
| 7 | No contact with outside servers without explicit consent | Opt-in screen before any call or tracking; applies to QuixChat's cloud calls |
| 8 | No third-party executable code; scripts and styles included locally | Do not load JavaScript from a content delivery network (CDN) you do not control |
| 13 | Use WordPress's bundled libraries | Do not ship your own jQuery or PHPMailer |
| 14, 15 | The SVN repository is a release repository; raise the version for every release | One tag per release; bump `Stable tag` and the header version together |
| 17 | Respect trademarks in the slug | A slug may not begin with another product's name without proof of ownership |

## 5 · Submission and review

From the plugin developer FAQ (page updated 2026-11-10 · checked 2026-12-09):

- Upload a `.zip` under 10 MB on the Add page. The plugin must be production-ready, not a placeholder.
- A small plugin with correct code "should be approved within fourteen days of initial review". Replies to reviewers are aimed at ten business days, and a review left open for 3 months ends in rejection.
- Reviewers look for security, compatibility, guideline compliance and presentation, including a missing `readme.txt`, not testing with `WP_DEBUG`, and phoning home.
- After approval, code goes to `trunk/` and each release is a copy to `tags/` named with numbers and periods only. Images go in `assets/`. A push to SVN makes the plugin live at once.
- `Tested up to`: put the version you tested, never above the current release candidate, and not a vague value such as "6.5 or 7".

## 6 · Release steps

1. `php -l` on every file, `phpcs` clean on security sniffs, Plugin Check clean on the "Plugin repo" category.
2. Bump the version in the plugin header, `readme.txt` `Stable tag`, and the changelog, in the same commit.
3. Build the zip from source with no dev files (`vendor/` dev packages, tests, `.git`). Check the zip is under 10 MB.
4. Test on the lowest `Requires at least` and `Requires PHP` you declare, and on the newest WordPress you claim in `Tested up to`.
5. First release: submit through the Add page. Later releases: copy `trunk/` to `tags/<version>` in SVN.
6. Say in the report what was run (syntax, phpcs, Plugin Check) and what was not (a real WordPress install).
