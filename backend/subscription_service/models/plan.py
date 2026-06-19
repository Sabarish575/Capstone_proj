from database.db import db

class Plan(db.Model):

    __tablename__ = "plans"

    id = db.Column(
        db.BigInteger,
        primary_key=True,
        autoincrement=True
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    duration = db.Column(
        db.Integer,
        nullable=False
    )

    price = db.Column(
        db.Numeric(10,2),
        nullable=False
    )

    description = db.Column(
        db.String(255)
    )