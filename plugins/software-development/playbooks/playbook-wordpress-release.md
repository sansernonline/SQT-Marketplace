# playbook · wordpress-release — ship a WordPress plugin version

Use when: "ปล่อยปลั๊กอิน WordPress" · a new version goes to wordpress.org or to client sites · a plugin is submitted for the first time · a security fix must go out.
Main principles: [`dev-principles`](../principles/dev-principles/SKILL.md) · [`references/security.md`](../principles/dev-principles/references/security.md) · [`references/operations.md`](../principles/dev-principles/references/operations.md)
Main skills: [`stack-wordpress`](../skills/stack-wordpress/SKILL.md) (section 3 the five checks · section 7 release · [`release-and-checks`](../skills/stack-wordpress/references/release-and-checks.md)) · [`security-gate`](../skills/security-gate/SKILL.md) · `cicd-and-release` · [`software-law`](../skills/software-law/SKILL.md) when the plugin bundles third-party code or is sold to a client

> The agent does not commit, push, tag or upload to wordpress.org unless permitted under rule 9 of `superuser`. Prepare the commands under "รออนุมัติ" (awaiting approval) instead.

## ขั้นตอน · Steps (copy into the todo as written)

1. Read the plugin per `stack-wordpress` section 1 and list every entry point (AJAX, REST, form handler, shortcode, admin page, cron) · ใคร: `Explore` ตัวใหม่
2. Run the five checks of `stack-wordpress` section 3 on every entry point (capability · nonce · sanitize in · escape out · prepared SQL) and the static checks in `release-and-checks`; any entry point without all five blocks the release · ใคร: `security-engineer` ตัวใหม่
3. Run `security-gate`; open findings rated critical or high stop the release. Bundled libraries and their licences go through `software-law` [`open-source-in-products`](../skills/software-law/references/open-source-in-products.md) (GPL-compatible for wordpress.org) · ใคร: `security-engineer` ตัวใหม่
4. Bump the version in the main file header, `readme.txt` "Stable tag" and the changelog section together; update "Tested up to" and translations per `stack-wordpress` section 6 · ใคร: `developer` ตัวใหม่
5. Test on a clean WordPress in Docker (`<project>-wordpress-qa`) with the lowest supported PHP and WordPress versions and the current ones: install, activate, use each entry point, deactivate, uninstall leaves no orphan data · ใคร: `qa-tester` ตัวใหม่
6. Build the release zip from a clean checkout (no dev files, no `node_modules`), then prepare the SVN or deploy action commands per `stack-wordpress` section 7 · ใคร: หัวหน้าทีม (upload: ผู้ใช้ ใน "รออนุมัติ")
7. ตรวจ — five checks on every entry point have evidence, `security-gate` clean, versions match in all three places, the clean-install test passed, the zip holds only shipped files · ใคร: `reviewer` ตัวใหม่

## Done when

A release zip and upload commands are ready, every entry point passed the five checks with evidence, the clean-install test passed on the lowest and current versions, and the user runs the upload.
