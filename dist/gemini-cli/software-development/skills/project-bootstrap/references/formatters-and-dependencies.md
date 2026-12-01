# Formatters, linters and dependencies

This is the detail of `SKILL.md` sections 4 and 5.

## 4 · Formatters and linters — end the style arguments

- `.editorconfig` (indentation · line endings · encoding) for every language · template with `.gitattributes` → `../assets/starter-files.md`
- The formatter fixes style on save (Prettier · dotnet format · black/ruff · `dart format`). The linter catches only real mistakes (ESLint · .NET analyzers · ruff · `flutter analyze`).
- Set `end_of_line = lf` and `.gitattributes` `* text=auto eol=lf`. Otherwise a team mixing Windows with other systems gets pull requests that diff the whole file.
- **The formatter decides for people.** Any setting is fine, but the whole team must use the same one.
- Have CI check it too, instead of trusting that everyone set up their machine the same way.
- When turning it on in an old project, format the whole repo in **one commit with nothing else in it**,
  then add that commit to `.git-blame-ignore-revs`.

## 5 · Dependencies

- **Always commit the lock file**, and install on CI with a command that follows the lock (`npm ci` · `flutter pub get --enforce-lockfile`). Otherwise each day's build gets a different set.
- Check for vulnerabilities in the pipeline (`cicd-and-release`). Update on a schedule: patch monthly, minor quarterly, not only when something breaks.
- A new dependency needs a reason in the pull request (`code-craft`).

**Before adding a library, ask 3 questions:** can the language's standard library do it, is the project still alive, and
does the license allow use in work that is sold (see `research-with-sources/prior-art-review`)?
