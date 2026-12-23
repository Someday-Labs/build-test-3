import pytest

import app as app_module


@pytest.fixture(autouse=True)
def reset_counter():
    app_module.visits = 0


def test_first_and_second_visit():
    client = app_module.app.test_client()
    assert client.get("/").get_data(as_text=True) == "Hello, visitor 1"
    assert client.get("/").get_data(as_text=True) == "Hello, visitor 2"
