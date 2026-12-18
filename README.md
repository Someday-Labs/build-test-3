# Project name

One-line description of the idea.

## Run it

```sh
# commands to install and run
```

See [SHELL.md](SHELL.md) for the sandbox shell-check results.

## What works

Read `SHELL.md` and `SCRUB.txt`. `node --version`, the example.com fetch and the API key check all ran.

## What's faked

Nothing. There is no app code. `npm init`, `npm install typescript` and `npx tsc --version` failed (an empty `package.json` blocks npm), and example.com is blocked.

## Next steps

Rerun the npm steps in a directory without the empty `package.json` placeholder. If outbound fetches are needed, allowlist the hosts.
