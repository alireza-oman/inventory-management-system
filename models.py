import datetime
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


def utc_now():
    return datetime.datetime.now(datetime.timezone.utc)


class Users(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(64), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    email = db.Column(db.String(120), nullable=False)

    products = db.relationship('Products', backref='owner', lazy=True, cascade='all, delete-orphan')
    notifications = db.relationship('Notifications', backref='user', lazy=True, cascade='all, delete-orphan')


class Products(db.Model):
    __tablename__ = 'products'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    name = db.Column(db.String(200), nullable=False)
    price = db.Column(db.Float, nullable=False, default=0.0)
    quantity = db.Column(db.Integer, nullable=False, default=0)
    sku = db.Column(db.String(200), nullable=False)
    expiration_date = db.Column(db.DateTime, nullable=True)
    category = db.Column(db.String(100), default='General')
    created_at = db.Column(db.DateTime, default=utc_now)

    notifications = db.relationship('Notifications', backref='product', lazy=True, cascade='all, delete-orphan')


class Notifications(db.Model):
    __tablename__ = 'notifications'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id', ondelete='CASCADE'), nullable=True)
    type = db.Column(db.String(20), default='warning')  # danger, warning, success
    icon = db.Column(db.String(10), default='⚠️')
    title = db.Column(db.String(100), nullable=False)
    message = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=utc_now)