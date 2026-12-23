from flask import Flask

app = Flask(__name__)
visits = 0


@app.route("/")
def hello():
    global visits
    visits += 1
    return f"Hello, visitor {visits}"


if __name__ == "__main__":
    app.run()
