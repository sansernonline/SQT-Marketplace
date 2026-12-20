# Abilities API and MCP Adapter · stack-wordpress

Open when the plugin should let an AI agent (or other code) call something the plugin can do. Facts checked 2026-12-09 against the pages in [`sources.md`](sources.md). Behaviour was not run inside WordPress; the code below was syntax-checked with `php -l` only.

**Contents**

- [1 · What it is](#1--what-it-is)
- [2 · Register a category and an ability](#2--register-a-category-and-an-ability)
- [3 · Calling and REST](#3--calling-and-rest)
- [4 · MCP Adapter](#4--mcp-adapter)
- [5 · Least-privilege rules for abilities](#5--least-privilege-rules-for-abilities)
- [6 · Version notes](#6--version-notes)

## 1 · What it is

- The Abilities API arrived in WordPress 6.9. An ability is a named unit of work with a description, an input and output schema (JSON Schema), a permission check and an execute function ([function reference](https://developer.wordpress.org/reference/functions/wp_register_ability/) · checked 2026-12-09).
- The MCP Adapter (Model Context Protocol, the open standard that lets an AI client call tools) turns abilities into MCP tools. It installs from GitHub releases or with `composer require wordpress/mcp-adapter`, and registers a default server called `mcp-adapter-default-server` ([WordPress Developer Blog, 2026-02-04](https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/) · checked 2026-12-09).
- Why a plugin author cares: an ability is the one place where "who may call this" and "what shape of input is allowed" are written down. An agent that calls it gets the same checks as any other caller, if you write them.

## 2 · Register a category and an ability

Register on the right hooks. Registering outside `wp_abilities_api_init` raises a `_doing_it_wrong` notice. Categories go on `wp_abilities_api_categories_init`.

```php
<?php
defined( 'ABSPATH' ) || exit;

add_action( 'wp_abilities_api_categories_init', function () {
	wp_register_ability_category(
		'myplugin-support',
		array(
			'label'       => __( 'Support', 'my-plugin' ),
			'description' => __( 'Read support tickets.', 'my-plugin' ),
		)
	);
} );

add_action( 'wp_abilities_api_init', function () {
	wp_register_ability(
		'my-plugin/count-open-tickets',
		array(
			'label'               => __( 'Count open tickets', 'my-plugin' ),
			'description'         => __( 'Returns how many support tickets are open. Read only.', 'my-plugin' ),
			'category'            => 'myplugin-support',
			'input_schema'        => array(
				'type'       => 'object',
				'properties' => array(
					'queue' => array(
						'type' => 'string',
						'enum' => array( 'all', 'mine' ),
					),
				),
			),
			'output_schema'       => array(
				'type'       => 'object',
				'properties' => array(
					'open' => array( 'type' => 'integer' ),
				),
			),
			'execute_callback'    => 'myplugin_ability_count_open',
			'permission_callback' => function () {
				return current_user_can( 'edit_posts' );
			},
			'meta'                => array(
				'show_in_rest' => true,
			),
		)
	);
} );

function myplugin_ability_count_open( $input ): array {
	global $wpdb;
	$table = $wpdb->prefix . 'myplugin_tickets';
	$mine  = isset( $input['queue'] ) && 'mine' === $input['queue'];

	if ( $mine ) {
		$open = (int) $wpdb->get_var(
			$wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s AND owner_id = %d', $table, 'open', get_current_user_id() )
		);
	} else {
		$open = (int) $wpdb->get_var(
			$wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s', $table, 'open' )
		);
	}

	return array( 'open' => $open );
}
```

Rules from the function reference (checked 2026-12-09):

- `$name` must be namespaced, `prefix/ability-name`. Use lowercase letters, digits, dashes and slashes, and an action-like name.
- `label`, `description`, `category`, `execute_callback` are required. `permission_callback` is required unless `required_capabilities` lists at least one capability (that field is newer, see section 6).
- `input_schema` is required when the ability takes input; `output_schema` is optional, and when it is left out the output is not validated. Write it anyway, so a wrong shape is caught.
- `execute_callback` receives the prepared input when an input schema exists, and nothing otherwise. It returns a result or a `WP_Error`.
- The `description` is what an AI agent reads to decide when to call the ability. Say what it does, what it does not do, and whether it writes.

## 3 · Calling and REST

- `wp_get_ability( 'my-plugin/count-open-tickets' )` returns the ability and `->execute( $input )` runs it. Do this on `init` or later. `wp_has_ability()` checks it exists; `wp_get_abilities()` lists all.
- With `meta.show_in_rest` set to `true`, the ability is listed and run through the core REST namespace `wp-abilities/v1` (`GET /abilities`, `GET /abilities/{name}`, and `GET|POST|DELETE /abilities/{name}/run`). Every one of these routes needs an authenticated user ([Abilities API in WordPress 6.9](https://make.wordpress.org/core/2025/11/10/abilities-api-in-wordpress-6-9/) · checked 2026-12-09).
- The `run` route's HTTP method follows `meta.annotations` (fields `instructions`, `readonly`, `destructive`, `idempotent`). Core code: `POST` by default, `GET` when `readonly` is true, `DELETE` when `destructive` and `idempotent` are both true; any other method gets a 405 error before input checks and the permission callback ([`WP_REST_Abilities_V1_Run_Controller::validate_request_method`](https://developer.wordpress.org/reference/classes/wp_rest_abilities_v1_run_controller/) · since 6.9.0 · checked 2026-12-09). The handbook page [REST API endpoints](https://developer.wordpress.org/apis/abilities-api/rest-api-endpoints/) (first published 2025-12-03, checked 2026-12-09) says `destructive: true` alone means `DELETE`; the code wins, so set both flags for a delete-style ability.

## 4 · MCP Adapter

- An ability is private by default. It is visible to the default MCP server when `meta.mcp.public` is `true`, or, when `meta.mcp.public` is not set, when `meta.public` is `true` ([mcp-adapter architecture overview](https://github.com/WordPress/mcp-adapter/blob/trunk/docs/architecture/overview.md) · version 0.7.2 on trunk · checked 2026-12-09). You can set this in your own registration, or for abilities registered by someone else through the `wp_register_ability_args` filter:

```php
<?php
defined( 'ABSPATH' ) || exit;

add_filter( 'wp_register_ability_args', function ( array $args, string $name ): array {
	if ( 'my-plugin/count-open-tickets' === $name ) {
		$args['meta']['mcp']['public'] = true;
	}
	return $args;
}, 10, 2 );
```

- For your own MCP server with a chosen list of abilities, call `create_server()` on the adapter that the `mcp_adapter_init` hook passes in (the plugin sets up the `WP\MCP\Core\McpAdapter` singleton itself), passing, in this order: server id, REST namespace, REST route, name, description, version, an array of transport classes (`\WP\MCP\Transport\HttpTransport::class`), an error handler class (`\WP\MCP\Infrastructure\ErrorHandling\ErrorLogMcpErrorHandler::class`), an observability handler (`null` = default), and the array of ability names to expose as tools. The hook passes the adapter as its argument; `create_server()` returns the adapter, or a `WP_Error` for wrong timing, a duplicate server id or a bad handler class ([mcp-adapter getting started](https://github.com/WordPress/mcp-adapter/blob/trunk/docs/getting-started/README.md) · version 0.7.2 on trunk · checked 2026-12-09). The adapter is pre-1.0, so re-read the page when upgrading.

## 5 · Least-privilege rules for abilities

From the WordPress Developer Blog (2026-02-04, checked 2026-12-09):

- Each ability checks the minimum capability it needs.
- Do not return `__return_true` from the permission callback of anything destructive.
- Give MCP access its own WordPress user with a low-privilege role, never an administrator account.
- Prefer read-only abilities on public endpoints.
- Consider custom authentication, and log and monitor use.

Added by this skill (our rule, not from the blog):

- Expose to MCP only the abilities an agent needs. Everything else keeps `meta.mcp.public` and `meta.public` unset.
- Treat `input` from an agent like input from the internet: the schema narrows it, you still sanitize it and prepare SQL (`SKILL.md` section 3).
- Text an agent reads from your site (a ticket body, a post) can carry instructions meant for the agent. Return data, not text that will be pasted into an instruction. Threat classes for this are in `security-audit/references/classes-ai-mcp.md`.
- A write ability needs a human-in-the-loop decision by the owner of the site; ask before shipping one.

## 6 · Version notes

The function reference lists later additions: `meta.public` in 7.1.0 and `required_capabilities` in 7.2.0 (checked 2026-12-09). Plugin code that must run on 6.9 uses `permission_callback` and `meta.show_in_rest`, and does not rely on those two. Check the `Requires at least` header in the plugin against the version that introduced each field.
