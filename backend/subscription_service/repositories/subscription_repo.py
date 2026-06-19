from datetime import datetime
from database.db import db
from models.subscription import Subscription

class SubscriptionRepository:

    @staticmethod
    def save(subscription):

        db.session.add(subscription)
        db.session.commit()

        return subscription

    @staticmethod
    def get_all():

        return Subscription.query.all()

    @staticmethod
    def get_by_user(user_id):

        return Subscription.query.filter_by(
            user_id=user_id
        ).all()

    @staticmethod
    def get_active_by_user(user_id):

        return Subscription.query.filter(
            Subscription.user_id == user_id,
            Subscription.end_date > datetime.utcnow()
        ).first()

    @staticmethod
    def get_active_subscription_by_user_and_plan(
        user_id, plan_name
    ):

        return Subscription.query.filter(
            Subscription.user_id == user_id,
            Subscription.plan_name == plan_name,
            Subscription.end_date > datetime.utcnow()
        ).first()

    @staticmethod
    def get_by_id(subscription_id):

        return Subscription.query.get(
            subscription_id
        )

    @staticmethod
    def delete(subscription):

        db.session.delete(subscription)
        db.session.commit()