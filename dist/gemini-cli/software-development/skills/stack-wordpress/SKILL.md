---
name: stack-wordpress
description: Use when writing or fixing a WordPress plugin, ปลั๊กอิน WordPress
---

# stack-wordpress — write WordPress plugins that do not become the next vulnerability report

Use whenever the work touches PHP that runs inside WordPress: a plugin's admin page, form handler, Asynchronous JavaScript and XML (AJAX) call, Representational State Transfer (REST) route, database query, translation, or a release to wordpress.org. A theme follows the same security rules. For plain PHP outside WordPress, this skill does not apply.

Why it matters: in 2025 plugins held 91% of new WordPress vulnerabilities, Broken Access Control was the most exploited class, and 46% had no fix when disclosed ([Patchstack, State of WordPress Security in 2026](https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/) · updated 2026-02-25 · checked 2026-12-09 · single source). Every rule below targets that list.

---

## 1 · Start: read the plugin before touching it

- Open the main plugin file. Its header comment holds `Plugin Name`, `Requires at least`, `Requires PHP`, `Text Domain` and `License` ([header requirements](https://developer.wordpress.org/plugins/plugin-basics/header-requirements/) · checked 2026-12-09). Write code that runs on the lowest `Requires PHP` value, not on the PHP of your machine.
- Find how the repo is built: `composer.json`, `package.json`, `phpcs.xml`. Use the same commands the repo uses, and follow its file layout.
- If the plugin is a fresh start, use the layout in section 2.

| Step | Command |
|---|---|
| Syntax of one file | `php -l path/to/file.php` |
| Syntax of every file | `find . -name '*.php' -not -path './vendor/*' -print0 \| xargs -0 -n1 php -l` |
| Coding standard and security sniffs | `vendor/bin/phpcs -ps . --standard=WordPress` |
| Directory rules | `wp plugin check my-plugin` (needs WordPress Command Line Interface (WP-CLI) and the Plugin Check plugin) |

A full phpcs run on an old plugin prints hundreds of lines. Add `--report=summary` first, then fix by sniff name. Details in [`references/release-and-checks.md`](references/release-and-checks.md).

## 2 · Plugin structure

```
my-plugin/
├─ my-plugin.php        header comment + loader only
├─ readme.txt           wordpress.org description, "Tested up to", changelog
├─ uninstall.php        remove options and tables when the user deletes the plugin
├─ includes/            classes by feature (admin, rest, abilities, db)
├─ languages/           .pot file
└─ assets/
```

- The first line after the header in every PHP file that can be requested directly is `defined( 'ABSPATH' ) || exit;`. Without it, someone can open the file by URL and run it outside WordPress.
- Prefix every function, class, option, hook name and database table with one unique prefix (`myplugin_`, `MyPlugin\`). Two plugins that define `save_settings()` crash the site.
- Hook in, do not run at load: `add_action( 'admin_post_myplugin_save', 'myplugin_handle_save' )`. Load code needed only in the admin screen from `is_admin()` branches.
- Never write to the plugin folder at run time. Use `wp_upload_dir()` for files and the options or custom-table APIs for data.

## 3 · The five checks for every entry point

An entry point is anything a browser, another site or a script can call: an `admin_post_*` or `admin_post_nopriv_*` hook, `wp_ajax_*` or `wp_ajax_nopriv_*`, a REST route, a shortcode attribute, a `$_GET` or `$_POST` read in a page, a cron callback fed from the database.

| Check | Rule | Function |
|---|---|---|
| 1 Who | Ask "may this user do this?" with a capability, not with "is logged in" | `current_user_can( 'manage_options' )` |
| 2 Intent | A state-changing request carries a nonce (number used once, a token that expires) tied to the action | `check_admin_referer` · `check_ajax_referer` · REST: cookie auth needs the `X-WP-Nonce` header |
| 3 In | Unslash, then sanitize or validate every value read from the request | `wp_unslash` then `sanitize_text_field` · `absint` · `sanitize_email` |
| 4 Query | Put values in SQL only through placeholders | `$wpdb->prepare` |
| 5 Out | Escape at the moment of printing, with the function that matches the place | `esc_html` · `esc_attr` · `esc_url` · `wp_kses_post` |

A nonce proves the request came from a page your site rendered. It does not prove the user is allowed. WordPress says nonces "should never be relied on for authentication, authorization, or access control", and to pair them with `current_user_can()` ([Nonces](https://developer.wordpress.org/apis/security/nonces/) · page updated 2026-07-23 · checked 2026-12-09). So check 1 and check 2 both run, every time.

Minimal form handler with all five checks (the form side prints `wp_nonce_field( 'myplugin_save' )` and posts to `admin-post.php`):

```php
<?php
defined( 'ABSPATH' ) || exit;

add_action( 'admin_post_myplugin_save', 'myplugin_handle_save' );

function myplugin_handle_save(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You are not allowed to do this.', 'my-plugin' ), '', array( 'response' => 403 ) );
	}
	check_admin_referer( 'myplugin_save' );

	$title = isset( $_POST['title'] ) ? sanitize_text_field( wp_unslash( $_POST['title'] ) ) : '';
	update_option( 'myplugin_title', $title );

	wp_safe_redirect( admin_url( 'options-general.php?page=my-plugin&saved=1' ) );
	exit;
}
```

Why `admin_post_nopriv_*` needs extra care: that hook runs for visitors who are not logged in. Register it only for a form that is meant to be public, and then the capability check is replaced by rate limiting and validation, which is a design decision to show the owner.

Full examples for the form page, AJAX, escaping by context, `$wpdb->prepare` (including `LIKE` and `IN`) and REST: [`references/security-patterns.md`](references/security-patterns.md).

## 4 · REST routes

- Every `register_rest_route()` has a `permission_callback`. Since WordPress 5.5, leaving it out raises a `_doing_it_wrong` notice, and the callback must return a boolean or a `WP_Error` ([REST API handbook](https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/) · checked 2026-12-09).
- A public route says so on purpose: `'permission_callback' => '__return_true'`. A reviewer reading that line knows it was decided, not forgotten.
- Check a capability that matches the action (`edit_posts`, `manage_options`), not `is_user_logged_in()`.
- Declare each argument in `args` with a `validate_callback` and a `sanitize_callback`. Wrap built-ins such as `is_numeric` in a closure, because WordPress passes extra parameters to the callback.

## 5 · Abilities API and Model Context Protocol (MCP) Adapter (WordPress 6.9+)

The Abilities API, added in WordPress 6.9, registers what a plugin can do as a named function with a schema and a permission check, so other code and AI agents can discover and call it. The MCP Adapter publishes abilities as MCP tools. For QuixChat or any plugin that lets an AI call site functions:

- Register on `wp_abilities_api_init`, name it `my-plugin/action-name` (lowercase letters, digits, dashes, slashes), and give `label`, `description`, `category`, `input_schema`, `output_schema`, `execute_callback` and `permission_callback`.
- The `permission_callback` checks the least capability the action needs. Never `__return_true` for anything that writes or deletes.
- Expose to MCP only what an agent must call: set `meta.mcp.public` per ability. Use a dedicated low-privilege WordPress user for MCP, and read-only abilities on public endpoints.
- The ability inherits all the five checks in section 3: sanitize `input`, escape or encode output, prepare SQL.

Code, version differences (a later release added more registration fields) and the adapter set-up: [`references/abilities-and-mcp.md`](references/abilities-and-mcp.md).

## 6 · Translation (Thai first, English source)

- Write source strings in English, wrapped: `__( 'Save', 'my-plugin' )`, `esc_html__()`, `esc_attr__()`, `_n()` for plurals, `_x()` for context. The text domain is a literal string that equals the plugin slug, never a variable or constant ([Internationalization](https://developer.wordpress.org/plugins/internationalization/how-to-internationalize-your-plugin/) · page updated 2026-11-12 · checked 2026-12-09).
- A string with a value inside uses `sprintf` with numbered placeholders (`%1$s`) and a `/* translators: */` comment on the line before, so a Thai translator can reorder words.
- Thai dates and numbers: use `wp_date()` and `number_format_i18n()`, not `date()`. The Buddhist Era year is a display choice, decided in `i18n-and-locale`.
- Ship a `.pot` template, and a `th` translation file when the owner wants Thai in the box. Details in [`references/release-and-checks.md`](references/release-and-checks.md).

## 7 · Release to wordpress.org

1. Plugin Check passes the "Plugin repo" category, and phpcs shows no security errors.
2. Licence is GPL-compatible for all code and bundled libraries. No obfuscated code, no trial-locked features, no calls to outside servers without opt-in consent, no bundled copy of a library WordPress already ships ([Detailed Plugin Guidelines](https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/) · checked 2026-12-09).
3. `readme.txt` matches the plugin header version, and `Tested up to` is the version you really tested.
4. Submit a zip under 10 MB through the Add page. After approval, code goes to the Subversion (SVN) `trunk/` and each release is copied to `tags/`.

Full checklist and the review facts with dates: [`references/release-and-checks.md`](references/release-and-checks.md). If the plugin is sold outside wordpress.org (a paid QuixChat tier), guideline 7 on outside servers still shapes what the free version may do, so ask the owner which build goes where.

## 8 · Common traps

| Trap | What happens | Do this instead |
|---|---|---|
| Echoing `$_GET['s']` or an option straight into HTML | Stored or reflected Cross-Site Scripting (XSS) | Escape at output with the matching `esc_*` |
| Nonce only, no capability check | Any logged-in subscriber can run an admin action | Add `current_user_can()` before the nonce check |
| `wp_ajax_nopriv_*` on an action that writes | Anyone on the internet can call it | Use `wp_ajax_*` only, or design the public path on purpose |
| `"... WHERE id = $id"` in `$wpdb->query` | SQL injection | `$wpdb->prepare( '... %d', $id )` |
| Quoting a placeholder, `'%s'` | Wrong query, doubled quotes | Leave `%s` and `%d` unquoted; WordPress adds the quotes |
| `sanitize_text_field( $_POST['x'] )` with no `wp_unslash` | Extra backslashes in saved text | `sanitize_text_field( wp_unslash( $_POST['x'] ) )` |
| `esc_html()` on a URL, or `esc_url()` on text | Broken link, or still-unsafe value | Match the function to the context |
| Text domain in a variable | Strings never get extracted for translation | A literal string equal to the slug |
| `register_rest_route` with no `permission_callback` | Notice on every request, and route may be open | Add it, with `__return_true` if public by design |
| Business code in the main file at load | Slow admin, hard to test | Hook into `init`, `admin_menu`, `rest_api_init` |

## 9 · Check before sending

- [ ] `php -l` passes on every changed file, and says which PHP version ran it
- [ ] `phpcs --standard=WordPress` shows no new `WordPress.Security.*` or `WordPress.DB.*` errors
- [ ] Every entry point you added or touched has all five checks of section 3, or a note saying which one is deliberately absent and why
- [ ] Every `register_rest_route` has a `permission_callback`
- [ ] No string-built SQL: `grep -rnE '\$wpdb->(query|get_results|get_var|get_row)\(\s*"' --include=*.php .` and read each hit
- [ ] New user-visible strings use the plugin text domain
- [ ] If you could not run WordPress here, say so: syntax passed, behaviour not run

## References

- [`references/security-patterns.md`](references/security-patterns.md) — open when writing a form, AJAX call, REST route, query or output
- [`references/abilities-and-mcp.md`](references/abilities-and-mcp.md) — open when the plugin exposes functions to an AI agent
- [`references/release-and-checks.md`](references/release-and-checks.md) — open for Plugin Check, PHP_CodeSniffer, translation files and the wordpress.org submission
- [`references/sources.md`](references/sources.md) — links and check dates
- Related skills: `security-gate` (general secure coding) · `i18n-and-locale` (Thai dates and Buddhist Era) · `pdpa-compliance` (personal data the plugin stores) · `ai-engineering/references/mcp-server.md` (MCP in general)
