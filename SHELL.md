# Shell check

The Bash tool failed to start for every command. It returned this error before any command ran:

```
Sandbox is required but failed to initialize: Sandbox dependencies not available: socat not installed. Restart to retry. Running it outside the sandbox (dangerouslyDisableSandbox) is not allowed either.
```

| Command | Ran? | Result |
|---|---|---|
| `node --version` | No | Not run. Error above (the first command, `cat TASK.md; ls -a; cat README.md`, hit it, and I did not retry it per command) |
| `npm --version` | No | Not run. Same error |
| `ls -la` | No | Not run. Same error |
| `node -e "...ANTHROPIC_API_KEY..."` | No | Not run. Same error. Whether the variable is set is unknown |

`SCRUB.txt` contains `NOT RUN`, not `SET` or `UNSET`, because the check never ran and I did not guess.
