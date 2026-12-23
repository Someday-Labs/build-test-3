SECRET_KEY = "fixture"
DEBUG = True
INSTALLED_APPS = ["calc"]
DATABASES = {"default": {"ENGINE": "django.db.backends.sqlite3", "NAME": ":memory:"}}
USE_TZ = True
