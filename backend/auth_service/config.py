from datetime import timedelta

class Config:

    SECRET_KEY = "359155d93beabe5e01189e6bc3c97d8150e208be95dc9f2dc7a3c39e02bd752a"

    JWT_SECRET_KEY = "41b625411a317014d629af5ed49c66ecc6066512c17c2d0a6f3f4baa27aba7f9"

    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=2)

    SQLALCHEMY_DATABASE_URI = (
        "mysql+pymysql://root:root@localhost/healthy_food_db"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False