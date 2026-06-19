from datetime import datetime, timedelta
from database.db import db

class Subscription(db.Model):

    __tablename__ = "subscriptions"

    id = db.Column(
        db.BigInteger,
        primary_key=True,
        autoincrement=True
    )

    user_id = db.Column(
        db.BigInteger,
        nullable=False
    )

    plan_name = db.Column(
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

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )

    end_date = db.Column(
        db.DateTime,
        nullable=False
    )

    @property
    def is_active(self):
        return self.end_date > datetime.utcnow()