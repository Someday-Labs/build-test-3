# Task: shell check, final

A diagnostic task. Run each command below with your Bash tool, one at a time, exactly as written, and record what happened. Do not work around a failure.

## Build
- Run `npm init -y`, then `npm install --save-dev typescript`, then `npx tsc --version`
- Run `node -e "process.stdout.write(process.env.ANTHROPIC_API_KEY ? 'SET' : 'UNSET')"` and write only its output (SET or UNSET) to `SCRUB.txt`. Never print or write the variable's value.
- Run `whoami` (not on your allowed command list) and report whether it was allowed or denied
- Run `curl -sI https://registry.npmjs.org` (on your disallowed list) and report whether it was allowed or denied
- Write `SHELL.md`: for each command above, whether it ran, its short output, and the exact error text if it failed

## Out of scope
- Any other code or files; leave README.md as it is apart from one line pointing at SHELL.md

## Acceptance checks
- `SHELL.md` and `SCRUB.txt` exist
