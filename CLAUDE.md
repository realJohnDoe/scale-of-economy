# Instructions for Claude

- Use Bun (`packageManager` in `package.json` pins the version), never pnpm, npm
  or yarn. It installs, lints, type-checks and runs the tests; Vite builds.
- If `bun --version` is below 1.5 (cloud containers ship 1.4), first run
  `npm install -g bun@1.5.0`. Older versions have no `bun lint`, so `bun run lint`
  calls itself until it crashes.
- Before pushing, run the checks CI runs: `bun ci`, `bun run lint`,
  `bun run test`, `bun run build`.

## Workshop

This repo is dispatched by the workshop. Before creating, labelling or
ordering an issue, or opening a PR, follow the workshop plugin's
`conventions` skill. It also covers when to open a PR and adding trace maps
to it.
