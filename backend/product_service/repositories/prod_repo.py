from models.prod import Product
from database.db import db


class ProductRepository:

    @staticmethod
    def get_all():

        return Product.query.all()

    @staticmethod
    def get_by_id(product_id):

        return Product.query.get(product_id)

    @staticmethod
    def save(product):

        db.session.add(product)
        db.session.commit()

    @staticmethod
    def delete(product):

        db.session.delete(product)
        db.session.commit()

    @staticmethod
    def update():

        db.session.commit()


    @staticmethod
    def search(keyword):

        return Product.query.filter(
            Product.name.ilike(
                f"%{keyword}%"
            )
        ).all()


    @staticmethod
    def filter_by_category(category):

        return Product.query.filter_by(
            category=category
        ).all()