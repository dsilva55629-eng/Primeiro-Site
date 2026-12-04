import os
from pathlib import Path

from flask import Flask, jsonify, send_from_directory


PROJECT_ROOT = Path(__file__).resolve().parent.parent
FRONTEND_DIR = PROJECT_ROOT / "frontend"

app = Flask(
    __name__,
    static_folder=str(FRONTEND_DIR),
    static_url_path="",
)
app.config["SECRET_KEY"] = os.environ.get(
    "SECRET_KEY",
    "chave-temporaria-para-desenvolvimento",
)


@app.route("/")
def home():
    return send_from_directory(str(FRONTEND_DIR), "index.html")


@app.route("/saude")
@app.route("/api/health")
def health():
    return jsonify(status="online")


@app.route("/service-worker.js")
def service_worker():
    response = send_from_directory(
        str(FRONTEND_DIR),
        "service-worker.js",
        mimetype="application/javascript",
    )
    response.headers["Service-Worker-Allowed"] = "/"
    response.headers["Cache-Control"] = "no-cache"
    return response
