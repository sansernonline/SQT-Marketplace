# Security patterns · stack-wordpress

Open when writing a form, an AJAX call, a REST route, a database query or any output. Every block starts with `<?php` so it can be syntax-checked on its own. The function names and rules come from the WordPress developer handbook (links and dates in [`sources.md`](sources.md)); the blocks were syntax-checked with `php -l` only, not run inside WordPress (see the note at the end).

**Contents**

- [1 · Admin form: page side and handler side](#1--admin-form-page-side-and-handler-side)
- [2 · AJAX](#2--ajax)
- [3 · Sanitize and validate: input](#3--sanitize-and-validate-input)
- [4 · Escape: output, by place](#4--escape-output-by-place)
- [5 · Database: `$wpdb->prepare`](#5--database-wpdb-prepare)
- [6 · REST route](#6--rest-route)
- [7 · PHP_CodeSniffer names for these checks](#7--php_codesniffer-names-for-these-checks)
- [Note on testing](#note-on-testing)

## 1 · Admin form: page side and handler side

Page side. The nonce field and the `action` hidden field are what route the post to the handler in `SKILL.md` section 3.

```php
<?php
defined( 'ABSPATH' ) || exit;

function myplugin_render_page(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	?>
	<div class="wrap">
		<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="myplugin_save">
			<?php wp_nonce_field( 'myplugin_save' ); ?>
			<input type="text" name="title" value="<?php echo esc_attr( get_option( 'myplugin_title', '' ) ); ?>">
			<?php submit_button( esc_html__( 'Save', 'my-plugin' ) ); ?>
		</form>
	</div>
	<?php
}
```

- `wp_nonce_field( 'myplugin_save' )` prints two hidden fields: the nonce (`_wpnonce`) and the referrer. `check_admin_referer( 'myplugin_save' )` reads them back and stops the request with 403 when they do not match.
- A link that changes state (delete, activate) needs a nonce too: `wp_nonce_url( $url, 'myplugin_delete_' . $id )`, checked with `check_admin_referer( 'myplugin_delete_' . $id )`. Put the id in the action string so one nonce cannot delete a different row.
- A GET request must not change data. Use `post`.

## 2 · AJAX

```php
<?php
defined( 'ABSPATH' ) || exit;

add_action( 'wp_ajax_myplugin_rename', 'myplugin_ajax_rename' );

function myplugin_ajax_rename(): void {
	check_ajax_referer( 'myplugin_rename', 'nonce' );

	$post_id = isset( $_POST['post_id'] ) ? absint( $_POST['post_id'] ) : 0;
	if ( ! $post_id || ! current_user_can( 'edit_post', $post_id ) ) {
		wp_send_json_error( null, 403 );
	}
	$title = isset( $_POST['title'] ) ? sanitize_text_field( wp_unslash( $_POST['title'] ) ) : '';

	wp_update_post( array( 'ID' => $post_id, 'post_title' => $title ) );
	wp_send_json_success();
}
```

- The script side gets its nonce from `wp_create_nonce( 'myplugin_rename' )` through `wp_localize_script` or `wp_add_inline_script`, and sends it in the `nonce` field.
- `check_ajax_referer` checks the nonce but, unlike `check_admin_referer`, not the referrer ([Nonces](https://developer.wordpress.org/apis/security/nonces/) · checked 2026-12-09).
- The action targets one post, so the check is the per-object capability `current_user_can( 'edit_post', $post_id )`, not the broad `edit_posts`; the broad one lets any author rename anyone's post (insecure direct object reference).
- `wp_ajax_nopriv_*` is for visitors who are not logged in. Do not register it for an action that writes.

## 3 · Sanitize and validate: input

WordPress's own order is validate first, sanitize when you must accept and clean, and escape on output. "Sanitization is okay, but validation/rejection is better" ([Security overview](https://developer.wordpress.org/apis/security/) · checked 2026-12-09).

| Value | Do this |
|---|---|
| One line of text | `sanitize_text_field( wp_unslash( $_POST['x'] ) )` |
| Many lines | `sanitize_textarea_field( wp_unslash( $_POST['x'] ) )` |
| Whole number, id | `absint( $_POST['id'] )` |
| Email | `sanitize_email( wp_unslash( $_POST['email'] ) )`, then `is_email()` to reject |
| One of a fixed list | `in_array( $v, array( 'a', 'b' ), true )`, otherwise reject |
| HTML the user may write | `wp_kses_post( wp_unslash( $_POST['x'] ) )` (post-level allow list) |
| URL to store | `esc_url_raw( wp_unslash( $_POST['u'] ) )` |

`$_POST`, `$_GET` and `$_REQUEST` arrive with added slashes, so `wp_unslash()` comes before the sanitizer. Check that the key exists with `isset()` first.

A value from a trusted source (an option your own code saved after sanitizing) is not sanitized again on read, but it is still escaped on output.

## 4 · Escape: output, by place

Escape at the last moment, in the line that prints.

```php
<?php
defined( 'ABSPATH' ) || exit;

$name = get_option( 'myplugin_title', '' );
$url  = get_option( 'myplugin_url', '' );
?>
<h2><?php echo esc_html( $name ); ?></h2>
<a href="<?php echo esc_url( $url ); ?>" title="<?php echo esc_attr( $name ); ?>">
	<?php echo esc_html__( 'Open', 'my-plugin' ); ?>
</a>
<script>
	var settings = <?php echo wp_json_encode( array( 'name' => $name ) ); ?>;
</script>
```

| Place | Function |
|---|---|
| Between tags | `esc_html()` · with translation `esc_html__()` / `esc_html_e()` |
| Inside an attribute | `esc_attr()` |
| `href` or `src` | `esc_url()` |
| Inside JavaScript | `wp_json_encode()`; for a DOM text use `textContent`, not `innerHTML` |
| HTML you allow | `wp_kses_post()` or `wp_kses( $html, $allowed )` |

A translated string is still output. `echo __( 'x', 'my-plugin' )` is not escaped; `esc_html__()` is.

## 5 · Database: `$wpdb->prepare`

Placeholders are `%d` (integer), `%f` (float), `%s` (string) and `%i` (identifier such as a table or column name, added in WordPress 6.2). All placeholders stay unquoted in the query string, and a literal percent sign is written `%%` ([wpdb::prepare](https://developer.wordpress.org/reference/classes/wpdb/prepare/) · checked 2026-12-09).

```php
<?php
defined( 'ABSPATH' ) || exit;

function myplugin_find_items( int $owner_id, string $term ): array {
	global $wpdb;
	$table = $wpdb->prefix . 'myplugin_items';

	return $wpdb->get_results(
		$wpdb->prepare(
			'SELECT id, title FROM %i WHERE owner_id = %d AND title LIKE %s',
			$table,
			$owner_id,
			'%' . $wpdb->esc_like( $term ) . '%'
		)
	);
}

function myplugin_get_by_ids( array $ids ): array {
	global $wpdb;
	$table        = $wpdb->prefix . 'myplugin_items';
	$ids          = array_map( 'absint', $ids );
	$placeholders = implode( ', ', array_fill( 0, count( $ids ), '%d' ) );

	// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- $placeholders holds only %d.
	return $wpdb->get_results( $wpdb->prepare( "SELECT id, title FROM %i WHERE id IN ($placeholders)", $table, ...$ids ) );
}
```

- The `LIKE` wildcards go inside the value, never in the query text, and `esc_like()` escapes any `%` or `_` the user typed.
- The `IN` list builds one `%d` per item and spreads the values as separate arguments. Passing individual arguments or one array both work, but not a mix of both. An empty `$ids` makes an invalid `IN ()`; return early from the caller when there is nothing to look up.
- On a WordPress older than 6.2 there is no `%i`; build the table name from `$wpdb->prefix` plus a fixed string, never from user input.
- For writes, prefer `$wpdb->insert()`, `update()` and `delete()` with a format array (`array( '%d', '%s' )`): they prepare for you.
- A custom table is created with `dbDelta()` on activation, and removed in `uninstall.php`.

## 6 · REST route

```php
<?php
defined( 'ABSPATH' ) || exit;

add_action( 'rest_api_init', function () {
	register_rest_route(
		'myplugin/v1',
		'/items/(?P<id>\d+)',
		array(
			'methods'             => 'POST',
			'callback'            => 'myplugin_rest_rename',
			'permission_callback' => function ( WP_REST_Request $request ) {
				return current_user_can( 'edit_post', (int) $request['id'] );
			},
			'args'                => array(
				'id'    => array(
					'validate_callback' => function ( $param ) {
						return is_numeric( $param );
					},
					'sanitize_callback' => 'absint',
				),
				'title' => array(
					'required'          => true,
					'sanitize_callback' => 'sanitize_text_field',
				),
			),
		)
	);
} );

function myplugin_rest_rename( WP_REST_Request $request ) {
	wp_update_post(
		array(
			'ID'         => $request['id'],
			'post_title' => $request['title'],
		)
	);
	return rest_ensure_response( array( 'id' => $request['id'] ) );
}
```

- The `permission_callback` runs after WordPress has identified the user, so `current_user_can()` works inside it.
- A browser calling the route with its login cookie must send the `X-WP-Nonce` header made from `wp_create_nonce( 'wp_rest' )`, otherwise WordPress treats the call as not logged in ([REST API Authentication](https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/) · checked 2026-12-09).
- A route meant to be public uses `'permission_callback' => '__return_true'` and still validates every argument.
- When the action targets one object, check the capability for that object (`current_user_can( 'edit_post', $request['id'] )`) inside the callback or the permission callback.

## 7 · PHP_CodeSniffer names for these checks

When `phpcs --standard=WordPress` complains, the sniff name tells which rule above it broke. The names in the first three rows are listed on the WordPress Coding Standards wiki (checked 2026-12-09).

| Sniff | Meaning | Fix |
|---|---|---|
| `WordPress.Security.EscapeOutput` | Something is printed without an `esc_*` | Section 4 |
| `WordPress.Security.NonceVerification` | A request value is read with no nonce check before it | Sections 1 and 2 |
| `WordPress.Security.ValidatedSanitizedInput` | A `$_POST` or `$_GET` value is used unsanitized | Section 3 |
| `WordPress.DB.PreparedSQL` family | Query text built by string joining | Section 5 (the wiki lists `PreparedSQLPlaceholders`; the exact `PreparedSQL` code in the ignore comment above is `ยังไม่ได้ตรวจ` against the installed version) |

A `phpcs:ignore` comment needs a reason after `--`, written so the reviewer can check it. If you cannot write the reason, fix the code instead.

## Note on testing

On 2026-12-09 these blocks were checked with `php -l` only. They were not executed inside a WordPress install, so behaviour such as redirects, nonces and REST responses is untested here. Say so in the report when you reuse them.
