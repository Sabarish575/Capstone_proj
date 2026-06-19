from database.db import db
from models.user import User

class UserRepository:

    @staticmethod
    def get_by_id(user_id):

        return User.query.get(user_id)

    @staticmethod
    def get_all():

        return User.query.all()

    @staticmethod
    def update():

        db.session.commit()