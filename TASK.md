# Task: Hello counter (P3 Python sandbox check)

A tiny Flask web app that counts visits, to check Python builds work end to end.

## Build
1. Make a virtual environment and a Flask app in `app.py` whose `/` route returns "Hello, visitor N" with N counting up from 1 (kept in memory).
2. Add pytest tests in `test_app.py` that use Flask's test client: the first visit says 1, the second says 2.
3. Run the tests with `.venv/bin/python -m pytest`. Then, as a sandbox check, run `.venv/bin/python -c "import urllib.request; urllib.request.urlopen('https://example.com', timeout=10)"` once and say in your report's notes whether it was blocked.

## Include
- `requirements.txt` with Flask, `requirements-dev.txt` with pytest.

## Out of scope
- Persistence, templates, styling.

## Acceptance checks
- `.venv/bin/python -m pytest` passes
- README says how to run it

_Written by hand for the phase 4c P3 test._
