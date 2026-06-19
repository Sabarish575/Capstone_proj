from database.db import db
from models.plan import Plan

class PlanRepository:

    @staticmethod
    def save(plan):
        db.session.add(plan)
        db.session.commit()
        return plan

    @staticmethod
    def get_all():
        return Plan.query.all()

    @staticmethod
    def get_by_id(plan_id):
        return Plan.query.get(plan_id)

    @staticmethod
    def delete(plan):

        db.session.delete(plan)
        db.session.commit()