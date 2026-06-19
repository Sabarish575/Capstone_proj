from flask import Flask
from flask_cors import CORS

from config import Config

from database.db import (
    db,
    jwt
)

from routes.user_routes import (
    user_bp
)

app = Flask(__name__)

app.config.from_object(
    Config
)

CORS(app)

db.init_app(app)

jwt.init_app(app)

app.register_blueprint(
    user_bp
)

with app.app_context():

    db.create_all()

@app.route("/")
def home():

    return {
        "service":
        "User Service Running"
    }

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5007
    )