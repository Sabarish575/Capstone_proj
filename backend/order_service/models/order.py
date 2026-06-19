from database.db import db

class Order(db.Model):

    __tablename__ = "orders"

    id = db.Column(
        db.BigInteger,
        primary_key=True,
        autoincrement=True
    )

    user_id = db.Column(
        db.BigInteger,
        nullable=False
    )

    total_amount = db.Column(
        db.Numeric(10,2),
        nullable=False
    )

    discount_amount = db.Column(
        db.Numeric(10,2),
        default=0
    )

    final_amount = db.Column(
        db.Numeric(10,2),
        nullable=False
    )

    status = db.Column(
        db.String(50),
        default="PENDING"
    )

    order_date = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )