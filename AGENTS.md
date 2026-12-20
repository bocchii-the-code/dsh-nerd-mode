# AGENTS.md

Nerd Mode is a DeepSeek Harness profile plugin published as `dsh-nerd-mode`. It
adds a per-conversation teaching switch, one prompt section, two HTTP routes, a
browser client, and seven bundled skills. There is no build step: `lib/` and
`client.js` ship as written.

## Commands

- `npm run check` runs ESLint, then `node --test`. Run it before you report done.
- `npm test` runs the suite alone. `npm run lint` runs ESLint alone.
- One file: `node --test test/fold.test.mjs`
- One test: `node --test --test-name-pattern "starts off" test/fold.test.mjs`

CI (`.github/workflows/check.yml`) runs `npm ci --legacy-peer-deps` and then
`npm run check`, on Node 22 and 24.

## Code map


| Path                    | Holds                                                                  | Constraint             |
| ------------------------- | ------------------------------------------------------------------------ | ------------------------ |
| `lib/index.js`          | plugin entry: projection, prompt section, `/nerd-mode`, both routes    | host imports allowed   |
| `lib/fold.js`           | the on/off state fold                                                  | no host imports        |
| `lib/study-sessions.js` | session history scan and its cache file                                | no host imports        |
| `client.js`             | composer pill, Study and Lectures tabs, Study Sessions panel, Settings | browser script, no JSX |
| `assets/section.md`     | the only prompt text the plugin adds                                   | read at import time    |
| `skills/`               | bundled skills                                                         | see below              |
| `test/`                 | one file per surface, discovered by `node --test`                      | names end `.test.mjs`  |

`lib/fold.js` and `lib/study-sessions.js` carry no host import on purpose. Their
tests load them under plain node, with no host runtime. Adding one breaks that.

`client.js` is not ESM. It calls `window.__ModuleLoader__.load` at import time
and builds markup with `React.createElement`. Do not add JSX, an `export`
statement, or a relative `require`. `test/client.test.mjs` installs a fake
`window` before it imports the file.

`cordis.patch.yml` runs a `!!js` expression as host-process code and resolves
`dsh-nerd-mode/package.json`. Renaming the package means editing that string too.

## Version bump

Three places must agree, or `changelog.test.mjs` and `prompt-consistency.test.mjs`
fail: the version in `package.json`, the newest `## [<version>]` section in
`CHANGELOG.md`, and the `[v<version>] ` prefix in the `description` of
`skills/study/SKILL.md` and `skills/study-plus/SKILL.md`. Keep the marker in the
description: the loader strips frontmatter, so a `version:` field stays invisible.

`README.md` and `README.zh.md` are parallel files. Each must reference at least
three `.svg` and three `.png` files under `assets/`, and the test checks that
each file exists and is the right format.

## Release

A pushed `v<version>` tag is the only release action. `publish.yml` checks the
tag, runs `npm run check`, publishes with npm trusted publishing, and creates the
GitHub Release. Never run `npm publish` locally. A published version cannot be
replaced. Full flow, failure table, and rollback: `docs/releasing.md` and
`docs/adr/0024-publish-from-a-tag-with-trusted-publishing.md`.

## Repo conventions

Issues and specs live as markdown files under `.scratch/`. See
`docs/agents/issue-tracker.md`. Triage roles use the same strings as their
names: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`,
`wontfix`. See `docs/agents/triage-labels.md`.

Domain docs are single-context: `GLOSSARY.md` at the root, decisions in
`docs/adr/`. See `docs/agents/domain.md`. Host API facts that took a session to
learn are in `docs/agents/dsh-session-api.md`.

One agent per working tree. Before a read or write that depends on the branch,
run `git branch --show-current`.
