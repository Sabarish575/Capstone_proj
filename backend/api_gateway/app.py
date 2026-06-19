from flask import Flask
from flask_cors import CORS

from routes.gateway_routes import (
    gateway_bp
)

app = Flask(__name__)

CORS(app)

app.register_blueprint(
    gateway_bp
)

@app.route("/")
def home():

    return {
        "service":
        "API Gateway Running"
    }

if __name__ == "__main__":

    app.run(
        port=8000,
        debug=True
    )