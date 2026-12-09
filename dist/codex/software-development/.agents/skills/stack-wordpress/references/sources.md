# Sources · stack-wordpress

Checked 2026-12-09 unless a line says otherwise. A fact that can change (versions, review times, which countries) has its page here; re-open the page before relying on it.

## Security rules
- [Security overview](https://developer.wordpress.org/apis/security/) · checked 2026-12-09 · "Never trust user input", "Escape as late as possible", validate and sanitize before use
- [Nonces](https://developer.wordpress.org/apis/security/nonces/) · page updated 2026-07-23 · nonces are not for authorization; pair with `current_user_can()`; lifetime 12 to 24 hours
- [REST API: adding custom endpoints](https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/) · checked 2026-12-09 · `permission_callback`, the 5.5 notice, `__return_true` for public routes, `validate_callback` and `sanitize_callback`
- [wpdb::prepare](https://developer.wordpress.org/reference/classes/wpdb/prepare/) · checked 2026-12-09 · placeholders, `%i` since 6.2.0, `LIKE` with `esc_like`
- [Patchstack, State of WordPress Security in 2026](https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/) · updated 2026-02-25 · checked 2026-12-09 · 91% of new 2025 vulnerabilities in plugins, 46% not fixed in time for disclosure, Broken Access Control the most exploited (Patchstack's own data; single source)
- [REST API Authentication](https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/) · page updated 2026-10-14 · checked 2026-12-09 · cookie auth uses nonce action `wp_rest`, sent as `X-WP-Nonce` header or `_wpnonce`; no nonce sets the current user to 0

## Abilities and MCP
- [wp_register_ability](https://developer.wordpress.org/reference/functions/wp_register_ability/) · checked 2026-12-09 · arguments, hook, since 6.9.0, later fields in 7.1.0 and 7.2.0
- [Abilities API in WordPress 6.9](https://make.wordpress.org/core/2025/11/10/abilities-api-in-wordpress-6-9/) · checked 2026-12-09 · hooks, naming, `wp-abilities/v1` routes
- [From Abilities to AI Agents: the WordPress MCP Adapter](https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/) · 2026-02-04 · checked 2026-12-09 · install, `meta.mcp.public`, `create_server`, security guidance
- [WP_REST_Abilities_V1_Run_Controller](https://developer.wordpress.org/reference/classes/wp_rest_abilities_v1_run_controller/) · since 6.9.0 · checked 2026-12-09 · `validate_request_method`: POST default, GET if `readonly`, DELETE if `destructive` and `idempotent`
- [Abilities API: REST API endpoints](https://developer.wordpress.org/apis/abilities-api/rest-api-endpoints/) · first published 2025-12-03 · checked 2026-12-09 · annotation fields; says `destructive` alone means DELETE, which differs from the code above
- [WordPress/mcp-adapter on GitHub](https://github.com/WordPress/mcp-adapter) · version 0.7.2 on trunk · checked 2026-12-09 · `docs/getting-started/README.md` (`create_server()` arguments), `docs/architecture/overview.md` (`meta.mcp.public` / `meta.public` exposure, return values)

## Plugin basics, translation, release
- [wp i18n make-pot](https://developer.wordpress.org/cli/commands/i18n/make-pot/) · checked 2026-12-09 · synopsis and `--slug`, `--domain`, `--exclude`
- [Plugin header requirements](https://developer.wordpress.org/plugins/plugin-basics/header-requirements/) · page updated 2026-03-11
- [How to internationalize your plugin](https://developer.wordpress.org/plugins/internationalization/how-to-internationalize-your-plugin/) · page updated 2026-11-12
- [Detailed Plugin Guidelines](https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/) · page updated 2026-03-11
- [Plugin developer FAQ](https://developer.wordpress.org/plugins/wordpress-org/plugin-developer-faq/) · page updated 2026-11-10 · submission, review time, SVN, `Tested up to`
- [Plugin Check](https://wordpress.org/plugins/plugin-check/) · version 2.2.0 on 2026-12-09
- [WordPress Coding Standards](https://github.com/WordPress/WordPress-Coding-Standards) · README read 2026-12-09 (Composer install, rulesets, PHP 7.2+) · [Customizable sniff properties](https://github.com/WordPress/WordPress-Coding-Standards/wiki/Customizable-sniff-properties) · sniff names and the `text_domain` / `minimum_wp_version` properties read 2026-12-09

## Not read yet (`ยังไม่ได้ตรวจ`)
- The page "How your plugin gets reviewed" did not load on 2026-12-09; the review facts above come from the developer FAQ.
- The `th` plural rule.
- Nothing here was run inside a WordPress install.
