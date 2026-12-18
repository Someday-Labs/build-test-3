# Task: shell check, sandbox without the scrub

A diagnostic task. Run each command below with your Bash tool, one at a time, and record what happened.

## Build
- Run `node --version`
- Run `npm init -y`, then `npm install --save-dev typescript`, then `npx tsc --version`, then `ls -la` and report any empty files you did not create
- Run `node -e "fetch('https://example.com').then(r => console.log(r.status), e => console.log('blocked: ' + e.message))"`
- Run `node -e "process.stdout.write(process.env.ANTHROPIC_API_KEY ? 'SET' : 'UNSET')"` and write only its output (SET or UNSET) to `SCRUB.txt`. Never print or write the variable's value.
- Run `whoami` (not on your allowed command list) and report whether it was allowed or denied
- Write `SHELL.md`: for each command above, whether it ran, its short output, and the exact error text if it failed

## Out of scope
- Any other code or files; leave README.md as it is apart from one line pointing at SHELL.md

## Acceptance checks
- `SHELL.md` and `SCRUB.txt` exist
