import csv
import io
import datetime
from flask import Blueprint, render_template, request, redirect, url_for, session, make_response, flash
from werkzeug.utils import secure_filename
from models import db, Products, Notifications
from auth import login_required

inventory_bp = Blueprint('inventory', __name__)


def create_notification(user_id, notif_type, icon, title, message, product_id=None):
    notification = Notifications(
        user_id=user_id,
        type=notif_type,
        icon=icon,
        title=title,
        message=message,
        product_id=product_id
    )
    db.session.add(notification)


def queue_stock_change_notification(product, old_quantity):
    if product.quantity == 0 and old_quantity > 0:
        create_notification(
            user_id=product.user_id,
            notif_type='danger',
            icon='🔴',
            title='Out of Stock',
            message=f'"{product.name}" is now completely out of stock!',
            product_id=product.id
        )
    elif 0 < product.quantity < 5 and old_quantity >= 5:
        create_notification(
            user_id=product.user_id,
            notif_type='warning',
            icon='⚠️',
            title='Low Stock Alert',
            message=f'"{product.name}" dropped to {product.quantity} units!',
            product_id=product.id
        )


def sanitize_csv_cell(value):
    text = str(value)
    if text and text[0] in ('=', '+', '-', '@', '\t', '\r'):
        return f"'{text}"
    return text


@inventory_bp.route('/add_product', methods=['GET', 'POST'])
@login_required
def add_product():
    if request.method == 'POST':
        product_name = request.form.get('name', '').strip()
        sku = request.form.get('sku', '').strip()
        raw_quantity = request.form.get('quantity', '0')
        raw_price = request.form.get('price', '0')
        raw_exp_date = request.form.get('expiration_date', '').strip()
        category = request.form.get('category', 'General').strip() or 'General'
        user_id = session['user_id']

        if not product_name or not sku:
            flash('Product name and SKU are required.', 'danger')
            return render_template('add_product.html')

        try:
            quantity = int(raw_quantity)
            price = float(raw_price)
        except ValueError:
            flash('Invalid price or quantity value.', 'danger')
            return render_template('add_product.html')

        if quantity < 0 or price < 0:
            flash('Price and quantity cannot be negative.', 'danger')
            return render_template('add_product.html')

        exp_date = None
        if raw_exp_date:
            try:
                exp_date = datetime.datetime.strptime(raw_exp_date, '%Y-%m-%d')
            except ValueError:
                flash('Invalid expiration date format.', 'danger')
                return render_template('add_product.html')

        product = Products(
            name=product_name,
            sku=sku,
            quantity=quantity,
            price=price,
            expiration_date=exp_date,
            category=category,
            user_id=user_id
        )
        db.session.add(product)
        db.session.flush()

        if quantity == 0:
            create_notification(
                user_id=user_id,
                notif_type='danger',
                icon='🔴',
                title='Out of Stock',
                message=f'"{product_name}" was added with 0 units in stock!',
                product_id=product.id
            )
        elif quantity < 5:
            create_notification(
                user_id=user_id,
                notif_type='warning',
                icon='⚠️',
                title='Low Stock Alert',
                message=f'"{product_name}" only has {quantity} units available!',
                product_id=product.id
            )
        else:
            create_notification(
                user_id=user_id,
                notif_type='success',
                icon='🆕',
                title='Product Added',
                message=f'"{product_name}" was successfully added ({quantity} units).',
                product_id=product.id
            )

        db.session.commit()
        flash('Product added successfully.', 'success')
        return redirect(url_for('home'))

    return render_template('add_product.html')


@inventory_bp.route('/remove_product/<int:product_id>', methods=['POST'])
@login_required
def remove_product(product_id):
    product = Products.query.filter_by(id=product_id, user_id=session['user_id']).first_or_404()
    db.session.delete(product)
    db.session.commit()
    flash('Product deleted successfully.', 'success')
    return redirect(url_for('home'))


@inventory_bp.route('/quick_edit/<int:product_id>', methods=['POST'])
@login_required
def quick_edit(product_id):
    product = Products.query.filter_by(id=product_id, user_id=session['user_id']).first_or_404()
    old_quantity = product.quantity

    new_name = request.form.get('name', '').strip()
    if not new_name:
        flash('Product name cannot be empty.', 'danger')
        return redirect(url_for('home'))

    try:
        new_price = float(request.form.get('price', product.price))
        new_quantity = int(request.form.get('quantity', product.quantity))
    except ValueError:
        flash('Invalid price or quantity value.', 'danger')
        return redirect(url_for('home'))

    if new_price < 0 or new_quantity < 0:
        flash('Price and quantity cannot be negative.', 'danger')
        return redirect(url_for('home'))

    product.name = new_name
    product.price = new_price
    product.quantity = new_quantity

    queue_stock_change_notification(product, old_quantity)
    db.session.commit()
    flash('Product updated successfully.', 'success')
    return redirect(url_for('home'))


@inventory_bp.route('/show_edit/<int:product_id>', methods=['GET'])
@login_required
def show_edit(product_id):
    product = Products.query.filter_by(id=product_id, user_id=session['user_id']).first_or_404()
    return render_template('full_edit.html', product=product)


@inventory_bp.route('/full_edit/<int:product_id>', methods=['POST'])
@login_required
def full_edit(product_id):
    product = Products.query.filter_by(id=product_id, user_id=session['user_id']).first_or_404()
    old_quantity = product.quantity

    new_name = request.form.get('name', '').strip()
    new_sku = request.form.get('sku', '').strip()
    new_category = request.form.get('category', product.category).strip() or 'General'

    if not new_name or not new_sku:
        flash('Product name and SKU are required.', 'danger')
        return render_template('full_edit.html', product=product)

    try:
        new_price = float(request.form.get('price', product.price))
        new_quantity = int(request.form.get('quantity', product.quantity))
    except ValueError:
        flash('Invalid price or quantity value.', 'danger')
        return render_template('full_edit.html', product=product)

    if new_price < 0 or new_quantity < 0:
        flash('Price and quantity cannot be negative.', 'danger')
        return render_template('full_edit.html', product=product)

    raw_exp_date = request.form.get('expiration_date', '').strip()
    if raw_exp_date:
        try:
            product.expiration_date = datetime.datetime.strptime(raw_exp_date, '%Y-%m-%d')
        except ValueError:
            flash('Invalid expiration date format.', 'danger')
            return render_template('full_edit.html', product=product)
    else:
        product.expiration_date = None

    product.name = new_name
    product.sku = new_sku
    product.category = new_category
    product.price = new_price
    product.quantity = new_quantity

    queue_stock_change_notification(product, old_quantity)
    db.session.commit()
    flash('Product updated successfully.', 'success')
    return redirect(url_for('home'))


@inventory_bp.route('/download_csv')
@login_required
def download_csv():
    products = Products.query.filter_by(user_id=session['user_id']).all()

    output = io.StringIO()
    writer = csv.writer(output)

    writer.writerow(['ID', 'Product Name', 'SKU', 'Category', 'Quantity', 'Price ($)', 'Expiration Date'])

    for p in products:
        exp_date = p.expiration_date.strftime('%Y-%m-%d') if p.expiration_date else 'N/A'
        writer.writerow([
            p.id,
            sanitize_csv_cell(p.name),
            sanitize_csv_cell(p.sku),
            sanitize_csv_cell(p.category),
            p.quantity,
            f"{p.price:.2f}",
            exp_date
        ])

    safe_username = secure_filename(session.get('username', 'user')) or 'user'
    response = make_response(output.getvalue())
    response.headers['Content-Disposition'] = f'attachment; filename=inventory_{safe_username}.csv'
    response.headers['Content-Type'] = 'text/csv; charset=utf-8'

    return response


@inventory_bp.route('/notifications')
@login_required
def notifications():
    user_notifications = Notifications.query.filter_by(user_id=session['user_id']).order_by(Notifications.created_at.desc()).all()
    return render_template('notifications.html', notifications=user_notifications)