from models.prod import Product
from repositories.prod_repo import ProductRepository


class ProductService:

    @staticmethod
    def create_product(data):

        product = Product(
            name=data["name"],
            description=data["description"],
            price=data["price"],
            category=data["category"],
            image_url=data["image_url"],
            stock_quantity=data["stock_quantity"]
        )

        ProductRepository.save(product)

        return {
            "message": "Product Added Successfully"
        }, 201

    @staticmethod
    def get_products():

        products = ProductRepository.get_all()

        result = []

        for p in products:

            result.append({
                "id": p.id,
                "name": p.name,
                "description": p.description,
                "price": float(p.price),
                "category": p.category,
                "image_url": p.image_url,
                "stock_quantity": p.stock_quantity
            })

        return result

    @staticmethod
    def get_product(product_id):

        product = ProductRepository.get_by_id(
            product_id
        )

        if not product:
            return {
                "message": "Product Not Found"
            }, 404

        return {
            "id": product.id,
            "name": product.name,
            "description": product.description,
            "price": float(product.price),
            "category": product.category,
            "image_url": product.image_url,
            "stock_quantity": product.stock_quantity
        }, 200
    
    @staticmethod

    def update_product(product_id, data):

        product = ProductRepository.get_by_id(
            product_id
        )

        if not product:
            return {
                "message":
                "Product Not Found"
            }, 404

        product.name = data["name"]
        product.description = data["description"]
        product.price = data["price"]
        product.category = data["category"]
        product.image_url = data["image_url"]
        product.stock_quantity = data["stock_quantity"]

        ProductRepository.update()

        return {
            "message":
            "Product Updated Successfully"
        }, 200
    


    @staticmethod
    def search_products(keyword):

        products = ProductRepository.search(
            keyword
        )

        result = []

        for p in products:

            result.append({
                "id": p.id,
                "name": p.name,
                "price": float(p.price),
                "category": p.category
            })

        return result
    
    @staticmethod
    def filter_products(category):

        products = (
            ProductRepository
            .filter_by_category(category)
        )

        result = []

        for p in products:

            result.append({
                "id": p.id,
                "name": p.name,
                "price": float(p.price),
                "category": p.category
            })

        return result
    
    @staticmethod

    def delete_product(product_id):

        product = ProductRepository.get_by_id(
            product_id
        )

        if not product:

            return {
                "message":
                "Product Not Found"
            }, 404

        ProductRepository.delete(product)

        return {
            "message":
            "Product Deleted Successfully"
        }, 200