# Inventory Management System

A modern and responsive inventory management system built with **Flask** and **SQLAlchemy**.

The application allows users to create an account, manage products, track stock levels, receive inventory alerts, edit product information, and export inventory data as CSV.

## Features

* User registration and login
* Secure password hashing
* Session-based authentication
* Product management
* Add, edit, and delete products
* Quick product editing
* Stock tracking
* Low-stock alerts
* Out-of-stock notifications
* Product categories
* Inventory search and filtering
* CSV inventory export
* User profile management
* Password and email updates
* Notification center
* Responsive modern UI

## Tech Stack

### Backend

* Python
* Flask
* Flask-SQLAlchemy
* Werkzeug

### Frontend

* HTML5
* CSS3
* JavaScript
* Jinja2

### Database

* SQLite

## Project Structure

```text
inventory-management-system/
│
├── app.py
├── auth.py
├── inventory.py
├── models.py
├── config.py
├── requirements.txt
├── .gitignore
│
├── templates/
│   ├── home.html
│   ├── login.html
│   ├── signup.html
│   ├── success.html
│   ├── profile.html
│   ├── settings.html
│   ├── notifications.html
│   └── ...
│
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/alireza-oman/inventory-management-system.git
cd inventory-management-system
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

## Configuration

The application supports environment variables for configuration.

Example:

```env
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///database.db
```

For production environments, it is recommended to store sensitive configuration values in environment variables instead of hardcoding them.

## Running the Application

Start the Flask development server:

```bash
python app.py
```

The application will be available at:

```text
http://127.0.0.1:5000
```

## Database

The application currently uses **SQLite** as its database.

The database is automatically created when the application starts:

```python
with app.app_context():
    db.create_all()
```

## Authentication

Users can:

* Create an account
* Log in and log out
* Update their username
* Update their email
* Change their password

Passwords are securely hashed using Werkzeug.

## Inventory Management

Users can:

* Add new products
* Edit products
* Delete products
* Quickly update price and quantity
* Search products by name or SKU
* Filter products by category
* Monitor stock levels
* Export inventory data as CSV

## Notifications

The application automatically creates notifications for important inventory events:

* Product added
* Low stock
* Out of stock

## Security

User inventory is isolated by the authenticated user's ID.

Protected routes use a custom `login_required` decorator to prevent unauthenticated access.

Passwords are stored using secure password hashing instead of plain text.

## License

This project is created for learning and development purposes.
