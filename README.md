# <img src="docs/references/badges/salifou-logo.png" width="32" height="32" align="absmiddle" /> SALIFOU Code

[![GitHub stars](https://img.shields.io/github/stars/mrsalifou/SALIFOU-Code?style=flat&labelColor=100F0F&color=66800B)](https://github.com/mrsalifou/SALIFOU-Code/stargazers)
[![GitHub release](https://img.shields.io/github/v/release/mrsalifou/SALIFOU-Code?style=flat&labelColor=100F0F&color=205EA6)](https://github.com/mrsalifou/SALIFOU-Code/releases/latest)
[![Discord](https://img.shields.io/badge/Discord-join.svg?style=flat&labelColor=100F0F&color=8B7EC8&logo=discord&logoColor=FFFCF0)](https://discord.gg/zKyhDxk9z)

## The home for coding agents

**Work with one agent or coordinate dozens. Choose your models, run on your own machines and pick up where you left off from any device.**

Open a project and ask an agent to trace a bug. Review its proposed fix line by line, compare it with another model's approach or pick up the same conversation on your phone.

SALIFOU Code is open source and maintained by HINOVER. It is a fork of the OpenChamber project, and the desktop and web apps include OpenCode. If you already use Claude Code, connect your local CLI through Claude Agent. There's also a VS Code extension.

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/references/desktop_dark.png"><img src="docs/references/desktop_light.png" alt="SALIFOU Code desktop app"></picture>

## What you can do with SALIFOU Code

### Let a lead manage part of your project

A lead directs other agents, checks their work and decides what to tackle next. For example: "Make uploads resume after a restart. Have one agent reproduce the failure and another fix it. Show me the passing test. Ask before changing the API."

### Goals that continue on their own

Give a session a finish line with **Session Goals**. SALIFOU Code checks the result after every turn and keeps the agent working until it completes the goal, gets blocked, or reaches the limit you set. It can continue after you close the app.

### Compare and combine runs

Use **Multi-run** to give the same task to up to five models, each in its own session and optionally its own worktree. See what each one actually built, choose the best result, or use **Fusion** to combine the strongest parts into a new session.

### Guided changes walkthroughs

**Changes Walkthrough** turns a large diff into an AI-guided tour of the change. It groups related edits into steps, puts them in the order the change makes sense, and explains how the pieces fit together.

### Inspect a running app

Open your app beside the conversation with **Preview**. Point at an element to send the agent its screenshot, styles, position, and browser errors. No more trying to explain "this thing here." The desktop app can do the same with any web page in its built-in browser.

### GitHub context from issue to pull request

Start a session from a GitHub issue or pull request with its context attached. Send failed checks or review comments back to the agent, then update or merge the pull request from SALIFOU Code.

### Continue on another device

Open the same projects and sessions from Desktop, Web/PWA, VS Code, iOS, or Android. Check progress, answer questions, review changes, and reattach to a running terminal.

### Private remote access

Pair a device with a one-time QR code and connect through **Private Relay** without opening ports or exposing a public server. The connection is end-to-end encrypted and can be revoked at any time. Direct connections, LAN/VPN access, Cloudflare/Ngrok tunnels, and SSH are also supported.

### Track work across projects

See which sessions are working, waiting, finished, or failed, along with approvals, scheduled tasks, provider limits, token use, and costs. Organize sessions into folders and keep notes, todos, and reusable project actions nearby.

### Schedule recurring work

Run a prompt once, daily, weekly, or on a cron schedule. Scheduled tasks can use Session Goals, so they continue toward an outcome instead of stopping after one response.

## Use it where you work

| Surface | Role |
| --- | --- |
| **Desktop** | The complete workspace for macOS, Windows, and Linux, with multiple windows, Mini Chat, remote machines, SSH, and native notifications |
| **Web / PWA** | Open your workspace in a browser, install it as an app, and stay up to date through background notifications |
| **VS Code** | Keep sessions beside your code, send selections to the agent, open results in the editor, and compare parallel runs |
| **iOS / Android** | Review and steer work away from your desk, receive completion alerts, and use the terminal with touch controls |
| **CLI / Server** | Run SALIFOU Code on a workstation or server, schedule work, manage remote access, and keep it available after login |

## Quick start

### Desktop — Windows

Download the latest SALIFOU Code installer from [GitHub Releases](https://github.com/mrsalifou/SALIFOU-Code/releases/latest). The desktop app bundles the matching OpenCode CLI, so no separate OpenCode installation is required.

### Other platforms — build from source

The Windows installer is the only prebuilt download. For macOS, Linux, and the other surfaces (Web/PWA, CLI, the VS Code extension, and mobile), build from source — see [CONTRIBUTING.md](CONTRIBUTING.md) for the setup and the review contract.

### CLI

The CLI command is `salifou-code`. It ships with the source tree and the desktop app, needs Node.js 24.14+, and bundles the matching OpenCode server (no separate OpenCode installation required).

```bash
salifou-code status
salifou-code connect-url --qr
salifou-code tunnel start --provider cloudflare --mode quick --qr
salifou-code startup enable
salifou-code logs
salifou-code stop
salifou-code update
```

SALIFOU Code binds to localhost by default. Use `--lan` only on a trusted network and protect browser access with `--ui-password`.

## Guides

Go deeper with the SALIFOU Code guides:

- [Quick start](packages/docs/content/docs/quickstart.mdx)
- [Installation](packages/docs/content/docs/install.mdx)
- [Build instructions](CONTRIBUTING.md#getting-started)
- [Connect devices](packages/docs/content/docs/connect-devices.mdx)
- [Private Relay](packages/docs/content/docs/private-relay.mdx)
- [Multi-run](packages/docs/content/docs/multi-run.mdx)
- [Session Goals](packages/docs/content/docs/session-goals.mdx)
- [Changes Walkthrough](packages/docs/content/docs/walkthrough.mdx)
- [Preview and dev servers](packages/docs/content/docs/preview.mdx)
- [GitHub workflows](packages/docs/content/docs/github.mdx)
- [Mobile](packages/docs/content/docs/mobile.mdx)
- [Security](packages/docs/content/docs/security.mdx)
- [Troubleshooting](packages/docs/content/docs/troubleshooting.mdx)

For self-hosting details, see the [reverse proxy guide](docs/REVERSE_PROXY.md). For custom theme authoring, see the [custom themes guide](docs/CUSTOM_THEMES.md).

## Why OpenCode?

SALIFOU Code uses [OpenCode](https://opencode.ai) to run coding agents. We chose it because it is open source, has a solid API, and is easy to extend.

SALIFOU Code handles the rest of the workflow. You can decide what to try, keep the agent on track, review the result, connect from another device, and ship the change.

SALIFOU Code is an independent project built by HINOVER. It is not affiliated with the OpenCode team, and it is a fork of the OpenChamber project.

## Contributing

Bug fixes are welcome as PRs that link their bug report. For a feature or behavior change, the surest way is a [feature request](https://github.com/mrsalifou/SALIFOU-Code/issues/new?template=feature_request.yml) first; once it is marked `accepted`, a PR is welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR; it has the setup and the review contract. Documentation authoring guidance lives in [`packages/docs`](packages/docs/README.md).

Bugs go to [issues](https://github.com/mrsalifou/SALIFOU-Code/issues/new/choose). Questions go to [Q&A discussions](https://github.com/mrsalifou/SALIFOU-Code/discussions/categories/q-a).

## Acknowledgments

Special thanks to:

- [OpenChamber](https://github.com/openchamber/openchamber) for the project this fork is built on
- [OpenCode](https://opencode.ai) for the API and open-source architecture SALIFOU Code builds on
- [Pierre](https://pierrejs-docs.vercel.app/) for the diff viewer and syntax highlighting
- The [T3 Code](https://github.com/pingdotgg/t3code) team for their browser adapter for [libghostty-vt](https://github.com/ghostty-org/ghostty), which our terminal is built on
- [Yulia Ivashko](https://github.com/yulia-ivashko), who built the firework celebration that plays on every successful push
- Everyone who contributed code, reported bugs, or shared ideas

## License

MIT