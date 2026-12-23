# Hello counter

A tiny Flask app that counts visits.

## Run it

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt -r requirements-dev.txt
.venv/bin/python app.py          # serves http://127.0.0.1:5000/
.venv/bin/python -m pytest       # run the tests
```

## What works

- `GET /` returns "Hello, visitor N", N counting up from 1 per server process.
- One pytest test covers the first and second visit.

## What's faked

- The counter is an in-memory global: it resets on restart and isn't shared between worker processes or thread-safe.

## Next steps

1. Persist the counter (file or SQLite).
2. Make increments thread-safe.
3. Add a production server config (e.g. gunicorn).
