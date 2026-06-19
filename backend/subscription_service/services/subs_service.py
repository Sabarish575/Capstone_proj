from datetime import datetime, timedelta

from models.subscription import Subscription

from repositories.subscription_repo import (
    SubscriptionRepository
)

from models.plan import Plan
from repositories.plan_repo import PlanRepository

class SubscriptionService:

    @staticmethod
    def get_plans():

        plans = PlanRepository.get_all()

        result = []

        for plan in plans:

            result.append({
                "id": plan.id,
                "name": plan.name,
                "duration": plan.duration,
                "price": float(plan.price),
                "description": plan.description
            })

        return result, 200

    @staticmethod
    def subscribe(data, user_id):

        plan_id = data.get("plan_id")

        if not plan_id:
            return {
                "message": "plan_id is required"
            }, 400

        plan = PlanRepository.get_by_id(plan_id)

        if not plan:
            return {
                "message": "Plan Not Found"
            }, 404

        existing = (
            SubscriptionRepository
            .get_active_subscription_by_user_and_plan(
                user_id, plan.name
            )
        )

        if existing:
            return {
                "message":
                "You already have an active subscription "
                "for this plan"
            }, 409

        now = datetime.utcnow()
        end_date = now + timedelta(days=plan.duration)

        subscription = Subscription(
            user_id=user_id,
            plan_name=plan.name,
            duration=plan.duration,
            price=plan.price,
            end_date=end_date
        )

        SubscriptionRepository.save(subscription)

        return {
            "message":
            "Subscription Created Successfully",
            "subscription": {
                "id": subscription.id,
                "plan_name": subscription.plan_name,
                "duration": subscription.duration,
                "price": float(subscription.price),
                "end_date": subscription.end_date.isoformat()
            }
        }, 201


    @staticmethod
    def get_subscriptions(user_id):

        subscriptions = (
            SubscriptionRepository
            .get_by_user(user_id)
        )

        result = []

        for sub in subscriptions:

            result.append({
                "id": sub.id,
                "plan_name": sub.plan_name,
                "duration": sub.duration,
                "price": float(sub.price),
                "created_at": sub.created_at.isoformat()
                    if sub.created_at else None,
                "end_date": sub.end_date.isoformat()
                    if sub.end_date else None,
                "is_active": sub.is_active
            })

        return result, 200


    @staticmethod
    def cancel_subscription(
        subscription_id, user_id
    ):

        subscription = (
            SubscriptionRepository
            .get_by_id(subscription_id)
        )

        if not subscription:

            return {
                "message":
                "Subscription Not Found"
            }, 404

        if subscription.user_id != int(user_id):

            return {
                "message":
                "Access Denied"
            }, 403

        SubscriptionRepository.delete(subscription)

        return {
            "message":
            "Subscription Cancelled"
        }, 200


    @staticmethod
    def has_active_subscription(user_id):

        subscription = (
            SubscriptionRepository
            .get_active_by_user(user_id)
        )

        return subscription is not None


    @staticmethod
    def get_active_subscription(user_id):

        subscription = (
            SubscriptionRepository
            .get_active_by_user(user_id)
        )

        if not subscription:
            return None

        return {
            "id": subscription.id,
            "plan_name": subscription.plan_name,
            "duration": subscription.duration,
            "price": float(subscription.price),
            "end_date": subscription.end_date.isoformat()
        }


    @staticmethod
    def create_plan(data):

        plan = Plan(
            name=data["name"],
            duration=data["duration"],
            price=data["price"],
            description=data["description"]
        )

        PlanRepository.save(plan)

        return {
            "message":
            "Plan Created Successfully"
        }, 201

    @staticmethod
    def update_plan(plan_id, data):

        plan = PlanRepository.get_by_id(plan_id)

        if not plan:
            return {
                "message": "Plan Not Found"
            }, 404

        plan.name = data.get("name", plan.name)
        plan.duration = data.get("duration", plan.duration)
        plan.price = data.get("price", plan.price)
        plan.description = data.get("description", plan.description)

        PlanRepository.save(plan)

        return {
            "message": "Plan Updated Successfully"
        }, 200

    @staticmethod
    def delete_plan(plan_id):

        plan = PlanRepository.get_by_id(plan_id)

        if not plan:
            return {
                "message": "Plan Not Found"
            }, 404

        PlanRepository.delete(plan)

        return {
            "message": "Plan Deleted Successfully"
        }, 200
