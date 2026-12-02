from functools import wraps
from flask import Blueprint, render_template, redirect, request, url_for, session, flash
from werkzeug.security import generate_password_hash, check_password_hash
from models import db, Users

auth_bp = Blueprint('auth', __name__, url_prefix='/auth')


def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please log in to access this page.', 'danger')
            return redirect(url_for('auth.login'))
        return f(*args, **kwargs)

    return decorated_function


@auth_bp.route('/signup', methods=['GET', 'POST'])
def signup():
    if 'user_id' in session:
        return redirect(url_for('home'))

    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        confirmation = request.form.get('confirm_password', '')

        if not username or not email or not password:
            flash('Please fill in all fields.', 'danger')
            return redirect(url_for('auth.signup'))

        if password != confirmation:
            flash('Passwords do not match.', 'danger')
            return redirect(url_for('auth.signup'))

        if Users.query.filter_by(username=username).first():
            flash('Username is already taken.', 'danger')
            return redirect(url_for('auth.signup'))

        hashed_password = generate_password_hash(password)
        user = Users(username=username, password=hashed_password, email=email)

        db.session.add(user)
        db.session.commit()
        return redirect(url_for('auth.signup_success'))

    return render_template('signup.html')


@auth_bp.route('/signup/success')
def signup_success():
    return render_template('success.html')


@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if 'user_id' in session:
        return redirect(url_for('home'))

    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')

        user = Users.query.filter_by(username=username).first()

        if user and check_password_hash(user.password, password):
            session['user_id'] = user.id
            session['username'] = user.username
            session.permanent = True
            return redirect(url_for('home'))
        else:
            flash('Invalid username or password.', 'danger')

    return render_template('login.html')


@auth_bp.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('home'))


@auth_bp.route('/settings')
@login_required
def settings():
    return render_template('settings.html')


@auth_bp.route('/profile', methods=['GET', 'POST'])
@login_required
def profile():
    user = db.session.get(Users, session['user_id'])
    if not user:
        session.clear()
        flash('Session expired. Please log in again.', 'danger')
        return redirect(url_for('auth.login'))

    if request.method == 'POST':
        new_username = request.form.get('username', '').strip()
        new_email = request.form.get('email', '').strip()
        new_password = request.form.get('password', '')

        if not new_username or not new_email:
            flash('Username and email cannot be empty.', 'danger')
            return render_template('profile.html', user=user)

        if new_username != user.username:
            existing_user = Users.query.filter_by(username=new_username).first()
            if existing_user:
                flash('This username is already taken by another account.', 'danger')
                return render_template('profile.html', user=user)

        user.username = new_username
        user.email = new_email

        if new_password:
            user.password = generate_password_hash(new_password)

        db.session.commit()
        session['username'] = user.username
        flash('Profile updated successfully!', 'success')

    return render_template('profile.html', user=user)