from database.db import db
from models.review import Review

class ReviewRepository:

    @staticmethod
    def save(review):

        db.session.add(review)
        db.session.commit()

        return review

    @staticmethod
    def get_all():

        return Review.query.all()

    @staticmethod
    def get_by_product(product_id):

        return Review.query.filter_by(
            product_id=product_id
        ).all()

    @staticmethod
    def get_by_id(review_id):

        return Review.query.get(review_id)

    @staticmethod
    def delete(review):

        db.session.delete(review)
        db.session.commit()