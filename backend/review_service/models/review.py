from database.db import db

class Review(db.Model):

    __tablename__ = "reviews"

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

    rating = db.Column(
        db.Integer,
        nullable=False
    )

    comment = db.Column(
        db.Text
    )

    review_date = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )