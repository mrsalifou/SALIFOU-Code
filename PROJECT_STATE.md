# Project state — SALIFOU Code

Living memory of this fork, written for any AI agent picking up work here. Read this first, then [AGENTS.md](AGENTS.md) (contribution rules), then the nearest `DOCUMENTATION.md` of the module you touch. Module contracts and invariants are owned by the `DOCUMENTATION.md` files and `.agents/skills/`; this file owns the fork's identity, current state, machine recipes, decisions and open items. When your change alters any of those, update this file in the same change and keep entries dated.

## What this is

SALIFOU Code is a fork of OpenChamber v2.12.1 (upstream: github.com/openchamber/openchamber), built by **HINOVER** (owner correction 2026-12-30 — earlier records and commits said "Hinovers Solutions"; user-facing strings now say HINOVER, internal `hinovers*` identifiers are unchanged). Naming history: the fork was first rebranded "Hinovers Code" (2026-12-27/28), then renamed whole-product to "SALIFOU Code" (2026-12-29, owner's choice); internal code identifiers still carry the older names. The fork exists to:

- Keep the agent engine's data in SALIFOU-only directories (`~/.config/salifou-code`). Every server host applies `applyHinoversDataIsolation` before its server modules load; the managed OpenCode launch re-applies it as a backstop. Reason and contract: [packages/web/server/lib/DOCUMENTATION.md](packages/web/server/lib/DOCUMENTATION.md).
- Update only from its own feed: GitHub Releases of `mrsalifou/SALIFOU-Code`, never the upstream OpenChamber feeds, which would offer to replace this app with a different product. See *Update system and releases* below.
- Rebrand the product surface: `productName` "SALIFOU Code", `appId` `dev.salifou.code`, deep-link scheme `salifou-code://` (`DEEP_LINK_PROTOCOL` in `early-startup.mjs`), CLI command `salifou-code`, data dir `salifou-code`, user-facing strings. The logo assets are still the Hinovers Code mark (`scripts/brand/hinovers-logo.mjs`).

Internal identifiers keep their old names on purpose: `@openchamber/*` packages, the `openchamber-control/` folder, the `openchamber-ui` protocol, the `OPENCHAMBER_*` environment variables (the isolation contract reads `OPENCHAMBER_DATA_DIR`), and the `hinovers*` code identifiers (`applyHinoversDataIsolation`, `hinovers-isolation.ts`, `hinoversCodeUpdaterEnabled`). Renaming them is not part of this fork's rebrand; a blind replace that touches them corrupts code (see the 2026-12-29 repair below).

Package map: `web` (server + CLI), `ui` (shared React UI), `electron` (desktop shell), `mobile` (Capacitor), `vscode` (extension), `sdk` (host/guest panel contracts), `account-core`, `extensions`, `docs`.

## State (2026-12-29)

- The public repo starts as a single root commit (owner's choice, 2026-12-30 — see *Publishing and pushing*): an orphan commit of the current tree becomes `main` + the `v2.12.1` tag. The local shallow chain (`39b3bfa` → `a38dbe5` rebrand → `e983378` update wiring) stays on the local branch `salifou-code` for provenance and is never pushed. Working tree clean.
- The rebrand work in `a38dbe5`: the rebrand, the isolation feature, the logo generator, the repair of the rebrand's broken mechanical renames, and the whole-product rename to SALIFOU Code.
- The repair (2026-12-29): the first rebrand's `OpenChamber` → `Hinovers Code` find/replace corrupted 14 identifiers (it inserted a space inside names such as `createOpenChamberControlService`), broke one relative import in `managed-opencode-env.ts` (the server would have crashed at startup), and left 5 i18n call sites pointing at renamed keys. All repaired; the isolation feature and updater-disable behavior were then behavior-tested directly.
- `bun run check:changed` passes in full against `--base upstream/main` (see Verification and the gate base trap under *Publishing and pushing*). Updater tests 5/5.
- Committing and publishing were approved by the owner as part of creating the public repo; the SSH key is registered and the push plan is in *Publishing and pushing*.
- 2026-12-29: built the Windows installer (unsigned) with the workarounds documented under *Building the Windows installer*. The first installer broke in use two ways (server crash at import; install-folder collision with OpenChamber) — both fixed, see *Two fixes the first install exposed*.
- 2026-12-29 (rename): whole-product rename to **SALIFOU Code** — 3,150 replacements over 253 files (`dev.hinovers.code`→`dev.salifou.code`, `Hinovers Code`→`SALIFOU Code`, `hinovers-code`→`salifou-code`, `Hinovers-only`→`SALIFOU-only`) plus 5 hand fixes the bulk pass could not know (see *Renaming recipe*). Gate green afterwards; residual `hinovers` occurrences are only the kept identifiers and the company name.
- 2026-12-29: cleaned the broken first-install leftovers from the dev machine: the orphaned registry entry (Hinovers GUID), two dead shortcuts, `%APPDATA%\Hinovers Code` userData, and `~/.config/hinovers-code` (default splash colors only). OpenChamber's own install (`%LOCALAPPDATA%\Programs\@openchamberelectron`) was restored to its original state by the installer's undo and is untouched.
- 2026-12-29 (update system): the fork now updates from its own GitHub Releases feed — see *Update system and releases* below. Updater tests 5/5, gate green.
- 2026-12-29 (launch-verified): the SALIFOU Code build starts cleanly — server listens, bundled OpenCode 2.6.7 engine resolves and starts, data dir `~/.config/salifou-code` created. The startup update check (triggered by the UI store) used to log an error because the fork ships no feed file (`app-update.yml` missing → ENOENT); `updater-check.mjs` now treats a missing feed file as "no update". (At the time this completed the then-current no-feed policy; the feed has since been wired to the fork's own releases.) Gate green.

- 2026-12-30 (version line + company name): the version resets to **0.1.0** (root + electron/web/ui/sdk/vscode package.json + bun.lock workspace entries; the release workflow's tag check will expect `v0.1.0` next). The changelog still carries upstream's 2.12.1 entry — the 0.1.0 What's-new entry lands with the About-screen phase. Company name corrected to **HINOVER** in user-facing spots (electron package author/maintainer/vendor, integration-catalog publisher, mockups); the Linux maintainer email is still upstream's `security@openchamber.dev` — the owner may want their own.
- 2026-12-30 (theme port — first app change): created `salifou-light.json` / `salifou-dark.json` in `packages/ui/src/lib/theme/themes/` from the owner's extracted reference palette (light primary `#106afd`, dark `#3d8bfd`, cool near-white surfaces, blue glass tints, cool syntax sets), registered them in the theme index and made them the default light/dark themes. The CSS generator derives glass/elevation/edge tokens from a theme, so the whole app recolors; the picker lists them as "SALIFOU Code". A saved theme selection overrides the default (the isolated `~/.config/salifou-code` profile starts clean). Verified by importing the theme index under bun: both schemas pass `requireTheme`, defaults resolve.
- 2026-12-30 (UI overhaul — editing approved): the owner approved the mockup direction (blue glass palette, popup goal/todo model explicitly "I like", ZCode-style sidebar) and said to proceed with the real app. Additional requirement: **the sidebar must be resizable by dragging and hideable**. Remaining open design inputs: Dioula/Mooré translations (demo falls back to English), confirmation to remove the other 14 locales, and the reference font identity (OCR cannot extract typefaces; Plus Jakarta Sans is the current stand-in).
- 2026-12-30 (UI proposal phase): the owner requested a full UI overhaul — glass effects on controls, a ZCode-style project sidebar (chats/sessions/discussions grouped under project names, foldable), a full-page Settings screen, About/tour rebranded to SALIFOU Code, version reset to 0.1.0, and a five-language set (English, French, Hausa, Dioula, Mooré) chosen at first launch. DESIGN.md is binding for all UI work; the ledger DESIGN.learnings.md was created at the first delivery. An interactive HTML proposal sits at the workspace root (`mockups/salifou-code-ui.html`, outside the repo; its logo reference is the monochrome `SALIFOU Code.png` next to it) pending owner review. Hard rule for all image work: never put image bytes in model context (NVIDIA screening is down); scripts only.
- 2026-12-30 (variant E reference): the Sky Glass reference demo is saved as `glass-demo.html` at the workspace root (outside the repo, beside `mockups/`); it implements variant E of `hinovers-code/DESIGN.md` (chat/agent segmented control, glass orbs, floating controls, task runner).

## Verification (this machine)

Windows, Node v26, bun 1.4.5 (the repo pins bun@1.5.0; 1.4.5 works).

- Full gate: `$env:NODE_OPTIONS="--max-old-space-size=8192"; bun run check:changed`. The dead-code step (knip/oxc-parser) OOMs under the default Node heap here; 8 GB passes. Run a check as its own command — piping to `tail`, `head` or `grep` hides its exit code, so a failed check looks green.
- One test file: `bun test <file>`. Several: `bun run --cwd packages/<package> test <files>`. A web UI file that imports vitest: `bunx vitest run <file>` from `packages/web`.
- Server types only: `bun run --cwd packages/web type-check:server`.
- Anti-slop findings in specific files: `bun x oxlint -c oxlint.anti-slop.config.ts <file>`.
- Dev server: `bun run dev` → http://localhost:5180. Saved project actions (desktop build, VS Code extension, mobile) are in `.openchamber/project.json`.
- A behavior change needs a direct behavior test, not a source-text match (AGENTS.md). Working pattern for the isolation module: import it under bun, pass a copied env object, assert the resolved values and that explicit variables win.

## Building the Windows installer

`bun run electron:build` runs the chain: build:web-assets → prepare:opencode-server → prepare:ripgrep → build:notifier → bundle:main → rebuild:native → package.mjs. Output: `packages/electron/dist/SALIFOU Code-<version>-win-<arch>.exe` (NSIS, one-click, per-user, unsigned without a code-signing certificate).

On this machine (checked 2026-12-29) two chain steps fail as shipped, with verified workarounds:

- **build:notifier (Rust) cannot compile here.** The Windows SDK is not installed (VS 2026 has no SDK component: `Windows Kits\10` holds only Catalogs and Redist), and `vswhere -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64` returns nothing even though `link.exe` exists under VS 18 Community, so rustc and node-gyp cannot find the compiler. The GNU toolchain also fails (no dlltool/binutils). Workaround in use: the fork's `native/notifier` source is unchanged from upstream v2.12.1, so `openchamber-notifier.exe` (161,280 bytes) was extracted from the official `OpenChamber-2.12.1-win-x64.exe` GitHub release asset, whose SHA-256 matched the published digest, and staged into `resources/notifier/`. To build it from source instead: install the Windows 11 SDK through Visual Studio Installer, then `bun run --cwd packages/electron build:notifier`.
- **rebuild:native is unnecessary, though it fails.** node-gyp cannot find VS (same detection problem), but node-pty 1.2.0-beta.19 ships win32-x64 N-API prebuilds that were verified to load and spawn a pty inside Electron 45.8.1, and electron-builder's `files` config excludes bun-pty, so the terminal runtime falls back to node-pty. Skip the step.
- With the notifier staged, run the final steps directly: `bun run build:web-assets`, `bun run bundle:main`, `node ./scripts/package.mjs` from `packages/electron`. The after-pack check (`scripts/packaged-app-contents.cjs`) requires the notifier to exist and verifies the packaged conpty binding's architecture; it has no skip switch.
- Disk: the installer build needs roughly 4 GB free. The npm cache had grown to 23 GB and was cleaned on 2026-12-29; recheck free space before a build.

### Two fixes the first install exposed (2026-12-29)

- **Renamed manifest keys must have their readers renamed too.** The rebrand renamed `packages/web/package.json`'s bin key and the root package name, but `web-package-paths.ts` still read the old keys. The packaged server called `path.resolve(dir, undefined)` at import time, so every start died with "the OpenChamber server did not start in time" and the UI fell back to its setup/error pages. Fixed to read the renamed keys; the unit test and three `DOCUMENTATION.md` sentences were updated with it. When renaming a package.json key, grep for every reader before building.
- **The default install folder came from the package name.** electron-builder's `APP_FILENAME` is derived from `@openchamber/electron` (`@openchamberelectron`), which the fork keeps, so the first installer wrote into the same `%LOCALAPPDATA%\Programs` folder as an installed OpenChamber and the two apps fought over one directory. `resources/installer-user-folder.nsh` now defaults `$INSTDIR` to `%LOCALAPPDATA%\Programs\${PRODUCT_NAME}` ("SALIFOU Code"), beside OpenChamber.
- **This machine's bun is 1.4.5; the repo pins 1.5.0.** `bun test` on `web-package-paths.test.js` fails on 1.4.5 because `stripTypeScriptTypes` is missing from its `node:module`. Verify that module with `node --input-type=module -e "await import('./packages/web/server/lib/web-package-paths.ts')"` (Node 26 strips the types) or install bun 1.5.

### Renaming recipe (used for the SALIFOU Code rename, 2026-12-29)

Bulk replace of exact strings (`dev.hinovers.code`, `Hinovers Code`, `hinovers-code`, `Hinovers-only`) over an allowlist of text-file extensions, skipping build artifacts, then a residual grep classified every remaining occurrence. The bulk pass cannot know about these — check each after any rename:

- Readers of renamed manifest keys (`web-package-paths.ts` bin key + monorepo name, and their test).
- Process-name pairs: `resources/installer.nsh` hard-link names must equal `packages/web/server/lib/process-title.ts` values.
- Substring process detection: `packages/web/bin/lib/cli-process.ts` matches the product word inside command lines.
- Service identifiers that use a different suffix (`cli-startup.ts` `STARTUP_SERVICE_ID` was `dev.hinovers.web`, not `…code`).
- Data-path readers outside the isolation module (`opencode-server/mcp-pool-cwd.mjs` joins `.config/<dir>/chats` by hand).
- Source directories whose names collide with build artifacts: `packages/web/opencode-server` is source, `resources/opencode-server` is output — skip lists keyed on directory name must not swallow the former.
- i18n: keys containing the old name were renamed consistently in all 17 locales (keys and call sites share the substring, so a global replace keeps them in sync); parity check confirms.

## Update system and releases

The fork updates from its own GitHub Releases feed, so installed apps pick up new features from the UI (commit `e50a578`):

- Feed constants in `packages/electron/updater-feed.mjs`: production feed is the GitHub provider `mrsalifou/SALIFOU-Code`; canary and stable-mirror URLs point at that repo's releases. `pickUpdaterSource()` always returns `'github'` — the fork never consults an OpenChamber CDN or mirror.
- Gate: `hinoversCodeUpdaterEnabled` in `updater-capability.mjs` returns `true` (the name keeps the old prefix on purpose).
- `packages/electron/package.json` `build.publish` = github/mrsalifou/SALIFOU-Code. Verified safe for local builds: electron-builder's `--publish` default is `undefined` with no CI policy, so local packaging does not attempt to publish.
- `.github/workflows/release.yml`: minimal Windows-only release workflow triggered by `v*` tags; builds with `GH_TOKEN` and `--publish always`, uploading the NSIS installer and electron-updater metadata (`latest.yml`). The upstream matrix workflow was replaced.
- `.github/workflows/vscode-extension.yml`: tag trigger removed (workflow_dispatch only) so tags do not fire the extension pipeline.
- Upstream workflows left in place: `docs-source.yml` may fire on push-to-main (paths filter includes package.json) and on release published; `label-merge-conflict.yml` is repo-guarded (inert on this repo); `pr-intake.yml` is PR-only; canary/mirror workflows are schedule/manual.
- Seed plan: after the first push, tag `v2.12.1` so CI publishes a release whose version equals the installed one — update checks then find the release (no 404 before the first feature release) and offer nothing spurious. Before any release exists, a missing feed file reports "no update" (`updater-check.mjs` ENOENT fix).
- **Seed release failure and root cause (2026-12-30).** The first two `v2.12.1` tag runs built successfully but published nothing (no release, no error). Cause: `scripts/package.mjs` spawned electron-builder through `bun x`, and `bun x` rewrites what reaches the child — verified locally: `npm_lifecycle_event=release` did not survive the hop, and `bun x .` could not even resolve a local package (bun 1.4.5). On CI (bun 1.5.0) the `--publish always` flag evidently did not survive either, so electron-builder fell into its silent path: policy not `"always"` and no CI tag seen → `getOrCreateRelease` returns null → every asset logs "skipped publishing" → exit 0, no release, no error. electron-builder's GitHub publisher creates the release only when the policy is `"always"` or `getCiTag()` sees a tag; both channels were broken by the hop. Fix: `package.mjs` now resolves `electron-builder/cli.js` with `createRequire` and spawns it with `process.execPath` (node) — argv and env pass through unmodified, independent of the bun version. The workflow additionally tees the output to `publish-log.txt`, uploads it as an artifact, and mirrors key publish lines as run annotations (readable via the check-runs API without admin rights).
- **The draft-release trap (2026-12-30, found via the ci-logs branch).** After the spawn fix, runs still showed "no release" — but the CI log showed the publisher creating release `503225565` and uploading the installer, blockmap and `latest.yml` (201 Created) into it. electron-builder's GitHub publisher **defaults to `releaseType: "draft"`** (schema default; human-review safeguard). Drafts are invisible to the public API by tag and to `electron-updater`, so every read said "no release" while the publish actually worked. Fix: `build.publish.releaseType: "release"` in `packages/electron/package.json` (future tags publish directly); the existing v2.12.1 draft must be published once in the GitHub UI (its assets are complete). Note: re-running the workflow does not publish an existing draft — `getOrCreateRelease` reuses it as-is.
- Diagnostic channel: the Release workflow commits `publish-log.txt` to the `ci-logs` branch each run (public, readable via raw.githubusercontent.com; the contents API returns empty above 1 MB — use the raw URL). CI run logs and artifacts need admin rights; the ci-logs branch does not.
- Tests: `bun test packages/electron/updater-feed.test.mjs` → 5/5 (2026-12-29).
- Reason for the design: [packages/electron/DOCUMENTATION.md](packages/electron/DOCUMENTATION.md) (*Why the update feed is the fork's own GitHub releases*).

## Publishing and pushing

- Remotes: `origin` = `git@github.com:mrsalifou/SALIFOU-Code.git` (public, created by the owner in the browser, empty), `upstream` = `https://github.com/openchamber/openchamber.git`.
- HTTPS push/fetch is unreliable on this connection: a 47.6 MiB pack at ~157 KB/s upload makes GitHub answer HTTP 408 mid-push, and full-history fetches die with curl 18 after hundreds of MB. Use SSH for everything GitHub (`origin` is SSH; for `upstream` fetches use `-c url."git@github.com:".insteadOf="https://github.com/"`).
- SSH works (2026-12-29): `~/.ssh/id_ed25519` (empty passphrase, comment `salifou-code-deploy`), `~/.ssh/config` pins github.com to `User git` + that key with `IdentitiesOnly`, `known_hosts` verified against GitHub's published fingerprint `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`. The owner registered the public key; `ssh -T git@github.com` answers "Hi mrsalifou!". A 47 MiB push over SSH reached GitHub's unpack stage, so SSH transfers are viable. The MCP GitHub PAT (login mrsalifou) is denied for repo writes; do not rely on it.
- **The public repo starts as a single root commit (owner's choice, 2026-12-30).** The local checkout was a depth-1 shallow clone, and GitHub rejects pushes of shallow history ("did not receive expected object" / index-pack failure). Fetching the full upstream history (~800 MB per GitHub's API; the connection sustains ~80 KB/s download and every interrupted download restarts from zero — one attempt died at 285 MB after an hour) was rejected as impractical. So: one orphan commit of the current tree becomes `main` (the repo's default branch) and carries the `v2.12.1` tag; the old shallow chain (`39b3bfa` → `a38dbe5` → `e983378`) stays on the local branch `salifou-code` for provenance and is never pushed. Provenance of the fork lives in this file and the root commit message.
- Future pushes: every branch that is pushed must descend from the orphan root (the shallow chain cannot be pushed). New feature branches start from `main`. If the full history is ever wanted, fetch it separately and merge/cherry-pick deliberately.
- Seed release: pushing the `v2.12.1` tag triggers `.github/workflows/release.yml`, which builds the Windows installer and publishes the release + `latest.yml` to the update feed. The workflow installs the Rust toolchain (`dtolnay/rust-toolchain@stable`) because GitHub's Windows runners ship the MSVC toolchain and Windows SDK but not Rust, and `build:notifier` compiles the Rust notifier crate. The tag must equal `v<version>` in `packages/electron/package.json` (the workflow enforces this).
- Gate base: once `origin/main` exists (after the first push), the default `bun run check:changed` works again. Until then (or when comparing against the fork base) pass an explicit base: `--base upstream/main` or a local ref.

## Traps

- **No new comments in package source.** The `openchamber/no-comments` ratchet fails the gate on any comment a change adds. Allowed forms: `// external: <url or #issue>`, a `SAFETY:` note, linter directives, JSDoc `@param`-style blocks in plain `.js`/`.mjs`. A design reason goes in the nearest `DOCUMENTATION.md`. i18n message catalogs are exempt.
- **`packages/electron/main.mjs` is frozen at 5114 lines.** The size ratchet fails any over-limit file that grows. Put new behavior in its own module in the feature's folder and import it; do not make room by deleting unrelated code.
- **i18n keys contain literal spaces** from the rebrands' find/replace, for example `settings.remoteInstances.page.phase.installingSALIFOU Code` and `settings.openchamber.about.actions.updateSALIFOU CodeToVersion`. They exist consistently in all 17 locales and the parity check passes. Call sites must match them exactly. Do not point a call at a space-free key unless you rename the key in all 17 locale files in the same change.
- **Never `git stash` in this checkout.** It takes other sessions' edits and concurrent writes can break restoration (AGENTS.md). For isolation run `git worktree add --detach <temp dir>/<name> HEAD`, then `bun install --frozen-lockfile` there.
- **The isolation contract:** explicit `OPENCHAMBER_DATA_DIR`, `OPENCODE_CONFIG_DIR` and `XDG_DATA_HOME` always win over the defaults; `applyHinoversDataIsolation(env)` mutates the env object it is given and returns the data-dir string; it is idempotent. Default data dir: `~/.config/salifou-code`.

## Picking this up

1. Read this file, then AGENTS.md.
2. `git status` and `git log --oneline -3`; confirm the State section above still matches reality.
3. Run the gate before changing anything; it should pass. If it fails before your first edit, say so and stop.
4. Take the owner's brief, or an Open item. When you finish, update the State, Decisions or Open items sections if your change moved any of them.

## Decisions

Dated, append-only. One line each: what, why, where it is recorded.

- 2026-12-27/28 — Rebrand scope is the product surface only; internal identifiers keep `openchamber` names. Evidence: `@openchamber/*` packages and `OPENCHAMBER_*` env vars deliberately untouched.
- 2026-12-28 — Auto-update off for the fork: upstream feeds belong to OpenChamber and would offer to replace the app. `updater-capability.mjs` + electron `DOCUMENTATION.md`.
- 2026-12-28 — Data isolation via `hinovers-isolation.ts`, applied by every server host before its server modules load, with the managed launch as backstop. web `server/lib/DOCUMENTATION.md`.
- 2026-12-29 — The repair restored the original identifiers instead of completing the rename, because the rebrand scope keeps internal names.
- 2026-12-29 — Malformed i18n keys left as they are for now; normalization is a separate follow-up so the repair stays minimal.
- 2026-12-29 — Whole-product rename to SALIFOU Code (owner's choice), company name "Hinovers Solutions" kept; internal `hinovers*`/`openchamber*` identifiers kept. Renaming recipe above.
- 2026-12-29 — A missing update feed file (`app-update.yml` ENOENT) reports "no update" instead of throwing, so the no-update-feed fork does not log update-check errors at startup. `updater-check.mjs` + its test.
- 2026-12-29 — The fork updates from its own GitHub Releases feed (`mrsalifou/SALIFOU-Code`), not from upstream: the owner ships features through this repo and wants installed apps to update from the UI. Gate re-enabled, `pickUpdaterSource` pinned to `'github'`, Windows-only tag-triggered release workflow. *Update system and releases* above.
- 2026-12-29 — Push over SSH, not HTTPS: this connection's upload (~157 KB/s) makes GitHub time out (HTTP 408) on a 47 MiB pack. Key staged at `~/.ssh/id_ed25519`; owner registered it 2026-12-30. *Publishing and pushing* above.
- 2026-12-30 — The public repo starts as a single orphan root commit instead of the shallow upstream chain: GitHub rejects shallow pushes and the full ~800 MB history is impractical on this connection (owner chose "Clean single-commit start"). Provenance recorded in this file + the commit message. *Publishing and pushing* above.
- 2026-12-30 — `package.mjs` spawns electron-builder with node instead of `bun x`: the `bun x` hop rewrote argv/env (locally proven for `npm_lifecycle_event` and local-package resolution; on CI it broke the publish policy), making the seed release silently skip publishing. Node spawn is bun-version-independent. *Update system and releases* above.
- 2026-12-30 — `build.publish.releaseType: "release"`: electron-builder defaults to draft releases; the update feed needs published ones. *Update system and releases* above.
- 2026-12-30 — Company name is **HINOVER** (owner correction); version line resets to **0.1.0** (owner decision: "The tool version must start from this version and it's '0.1.0'").
- 2026-12-30 — UI overhaul proceeds in the real app after mockup approval; sidebar must be drag-resizable and hideable; goal/todo renders as the approved floating popup card.
- 2026-12-30 — DESIGN.md gains variant E "Sky Glass" (iOS-style liquid glass on a luminous sky): interview option 5 (EN/FR, "You choose" renumbered to 6), signal-table column E (+3/+2 rows), §6 token block. Reference `glass-demo.html` is not in the repo yet.

## Open items

- Finish the seed push (SSH key now registered): create the orphan root commit of the current tree, move `main` and the `v2.12.1` tag onto it, push `main` (becomes the default branch on the empty repo) and then the tag; verify the Release workflow publishes the installer + `latest.yml`. Full order in *Publishing and pushing*.
- Optional: local rebuild (`bun run bundle:main` + `node ./scripts/package.mjs` from `packages/electron`) to verify `win-unpacked/resources/app-update.yml` embeds the new feed before the first CI release.
- UI overhaul phases (in the real app): design tokens (blue glass palette) → sidebar (ZCode-style grouping + drag-resize + hide) → goal/todo popup card → full-page settings → About screen (SALIFOU Code info, 0.1.0, What's new from a new changelog entry, no Canary/instance line) → tour walkthrough → logo assets from the owner's `SALIFOU Code.png` (512×512 monochrome; script-only processing, never through the model) → five-language set decision.
- Normalize the space-containing i18n keys across the 17 locale files and their call sites (mechanical; a handful of keys).
- User-facing strings still saying "OpenChamber" (for example the `assertUpdaterCapability` error messages in `updater-capability.mjs`); sweep the rest deliberately, not blindly.
- Windows data dir: the isolation resolves `~/.config/salifou-code` on every platform, including Windows. Confirm this is intended or switch to the platform data directory.
- Logo assets: still the Hinovers Code mark (`bun run logo:generate` rewrites the Electron and web icons in place; a preview PNG sits in the workspace root, outside the repo). The owner may want a SALIFOU Code mark.
