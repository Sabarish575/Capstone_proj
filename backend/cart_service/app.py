from flask import Flask
from flask_cors import CORS

from config import Config

from database.db import db
from database.db import jwt

from routes.cart_routes import cart_bp

app = Flask(__name__)

app.config.from_object(Config)

CORS(app)

db.init_app(app)

jwt.init_app(app)

app.register_blueprint(cart_bp)

with app.app_context():
    db.create_all()

@app.route("/")
def home():

    return {
        "service":
        "Cart Service Running"
    }

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5003
    )