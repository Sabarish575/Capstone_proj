from models.review import Review
from repositories.review_repo import ReviewRepository

class ReviewService:

    @staticmethod
    def add_review(data, user_id):

        review = Review(
            user_id=user_id,
            product_id=data["product_id"],
            rating=data["rating"],
            comment=data["comment"]
        )

        ReviewRepository.save(review)

        return {
            "message": "Review Added Successfully"
        }, 201

    @staticmethod
    def get_reviews():

        reviews = ReviewRepository.get_all()

        result = []

        for review in reviews:

            result.append({
                "id": review.id,
                "user_id": review.user_id,
                "product_id": review.product_id,
                "rating": review.rating,
                "comment": review.comment,
                "review_date": review.review_date
            })

        return result, 200

    @staticmethod
    def get_product_reviews(product_id):

        reviews = (
            ReviewRepository.get_by_product(
                product_id
            )
        )

        result = []

        for review in reviews:

            result.append({
                "id": review.id,
                "user_id": review.user_id,
                "rating": review.rating,
                "comment": review.comment,
                "review_date": review.review_date
            })

        return result, 200

    @staticmethod
    def delete_review(review_id):

        review = (
            ReviewRepository.get_by_id(
                review_id
            )
        )

        if not review:

            return {
                "message": "Review Not Found"
            }, 404

        ReviewRepository.delete(review)

        return {
            "message": "Review Deleted Successfully"
        }, 200