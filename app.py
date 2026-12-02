import os
from datetime import timedelta
from flask import Flask, render_template, session
from flask_wtf.csrf import CSRFProtect
from config import Config
from models import db, Products
from inventory import inventory_bp
from auth import auth_bp

csrf = CSRFProtect()


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    app.permanent_session_lifetime = timedelta(days=7)

    db.init_app(app)
    csrf.init_app(app)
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
    debug_mode = os.environ.get('FLASK_DEBUG', 'false').lower() == 'true'
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=debug_mode, port=port)