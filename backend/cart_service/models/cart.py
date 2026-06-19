from database.db import db

class Cart(db.Model):

    __tablename__ = "cart"

    id = db.Column(
        db.BigInteger,
        primary_key=True,
        autoincrement=True
    )

    user_id = db.Column(
        db.BigInteger,
        nullable=False
    )

    product_id = db.Column(
        db.BigInteger,
        nullable=False
    )

    quantity = db.Column(
        db.Integer,
        default=1
    )