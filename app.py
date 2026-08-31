from datetime import timedelta
from flask import Flask, render_template, session
from config import Config
from models import db, Products
from inventory import inventory_bp
from auth import auth_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    app.permanent_session_lifetime = timedelta(days=7)

    db.init_app(app)
    app.register_blueprint(inventory_bp)
    app.register_blueprint(auth_bp)

    @app.route('/')
    def home():
        if 'user_id' in session:
            products = Products.query.filter_by(user_id=session['user_id']).order_by(Products.id.desc()).all()

            total_item = len(products)
            total_stock = sum(p.quantity for p in products)
            total_value = sum(p.price * p.quantity for p in products)
            low_stock_count = sum(1 for p in products if p.quantity < 5)

            return render_template('home.html',
                                   products=products,
                                   total_item=total_item,
                                   total_stock=total_stock,
                                   total_value=total_value,
                                   low_stock_count=low_stock_count)

        return render_template('home.html')

    return app

app = create_app()

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)