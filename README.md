# Inventory Management System

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.1.2-000000?style=flat-square&logo=flask&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/Flask--SQLAlchemy-3.1.1-D71F00?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)

**Language:** [English](#english) | [فارسی](#persian)

---

<a id="english"></a>

## Overview

A responsive web application for managing product inventory, tracking stock levels, monitoring automated alerts, and exporting inventory data to CSV. Built with **Flask**, **Flask-SQLAlchemy**, and **SQLite**.

## Screenshots

<!-- Replace the image paths below after uploading your screenshots -->

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Quick Edit Modal
![Quick Edit](docs/screenshots/quick-edit.png)

### Notification Center
![Notifications](docs/screenshots/notifications.png)

## Features

**Inventory Management**
* Add, edit, and delete products with SKU, category, price, stock quantity, and optional expiration date
* Quick inline editing modal for rapid price and stock updates
* Real-time client-side search by product name or SKU
* Category filtering and low-stock / out-of-stock visual indicators
* One-click CSV export of user inventory

**Notifications & Monitoring**
* Dashboard overview metrics (total items, total stock, total inventory value, low-stock count)
* Automated alerts for newly added items, low-stock thresholds, and out-of-stock products
* Filterable notification center by alert type

**Authentication & Account**
* User registration, login, and session management
* Profile management for updating username, email, and password

## Security

* **CSRF Protection:** All state-changing forms and delete actions are protected using `Flask-WTF` (`CSRFProtect`) and restricted to `POST` requests.
* **Password Security:** Passwords are hashed using Werkzeug's secure hashing utilities and never stored in plain text.
* **Data Isolation:** All inventory queries and modifications are strictly scoped to the authenticated user's ID.
* **XSS & CSV Protection:** Client-side modal data is passed safely via `data-*` attributes instead of inline JS interpolation, and exported CSV cells are sanitized against formula injection.
* **Session Hardening:** Cookies enforce `HttpOnly`, `SameSite=Lax`, and `Secure` (in production), with environment-based `SECRET_KEY` configuration.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Python, Flask, Flask-SQLAlchemy, Flask-WTF, Werkzeug |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript, Jinja2 |
| **Database** | SQLite |

## Project Structure

```text
inventory-management-system/
├── app.py
├── auth.py
├── config.py
├── inventory.py
├── models.py
├── requirements.txt
├── .env.example
├── .gitignore
├── LICENSE
├── docs/
│   └── screenshots/
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
└── templates/
    ├── add_product.html
    ├── full_edit.html
    ├── home.html
    ├── login.html
    ├── notifications.html
    ├── profile.html
    ├── settings.html
    ├── signup.html
    └── success.html
```

## Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/alireza-oman/inventory-management-system.git](https://github.com/alireza-oman/inventory-management-system.git)
cd inventory-management-system
```

### 2. Create and activate a virtual environment

```bash
python -m venv venv
```

**Windows:**
```powershell
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Copy `.env.example` and set your environment variables (recommended for production):

```env
SECRET_KEY=change-this-to-a-random-secret-key
DATABASE_URL=sqlite:///database.db
FLASK_DEBUG=false
PORT=5000
```

### 5. Run the application

```bash
python app.py
```

The application will be available at `http://127.0.0.1:5000`. The SQLite database is created automatically on first run.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<a id="persian"></a>

<div dir="rtl">

## سیستم مدیریت انبار (Inventory Management System)

یک اپلیکیشن وب واکنش‌گرا برای مدیریت موجودی محصولات، پیگیری سطح انبار، دریافت اعلان‌های هوشمند و خروجی گرفتن از داده‌ها در قالب CSV. این پروژه با **Flask**، **Flask-SQLAlchemy** و **SQLite** توسعه داده شده است.

> تصاویر رابط کاربری در بخش [Screenshots](#screenshots) قابل مشاهده است.

## امکانات

**مدیریت انبار و محصولات**
* افزودن، ویرایش و حذف محصولات همراه با کد کالا (SKU)، دسته‌بندی، قیمت، تعداد موجودی و تاریخ انقضای اختیاری
* مودال ویرایش سریع (Quick Edit) برای به‌روزرسانی فوری قیمت و موجودی
* جستجوی آنی سمت کلاینت بر اساس نام محصول یا SKU
* فیلتر بر اساس دسته‌بندی و نمایش وضعیت کمبود یا اتمام موجودی
* خروجی گرفتن از لیست محصولات کاربر در قالب فایل CSV با یک کلیک

**اعلان‌ها و مانیتورینگ**
* کارت‌های آمار در داشبورد (تعداد کل اقلام، مجموع موجودی، ارزش کل انبار و تعداد کالاهای رو به اتمام)
* ثبت خودکار اعلان برای افزودن محصول جدید، کاهش موجودی و اتمام موجودی
* مرکز اعلان‌ها با قابلیت فیلتر کردن بر اساس نوع هشدار

**احراز هویت و حساب کاربری**
* ثبت‌نام، ورود، خروج و مدیریت نشست (Session)
* مدیریت پروفایل برای ویرایش نام کاربری، ایمیل و رمز عبور

## امنیت

* **محافظت در برابر CSRF:** تمام فرم‌ها و عملیات حذف با `Flask-WTF` (`CSRFProtect`) محافظت شده و عملیات حذف صرفاً به درخواست‌های `POST` محدود شده است.
* **امنیت رمز عبور:** رمزهای عبور با الگوریتم‌های امن Werkzeug هش می‌شوند و به‌صورت متن ساده ذخیره نمی‌شوند.
* **ایزوله‌سازی داده‌های کاربران:** تمام کوئری‌ها و عملیات ویرایش/حذف صرفاً روی داده‌های متعلق به کاربر احراز هویت‌شده انجام می‌شود.
* **محافظت در برابر XSS و CSV Injection:** انتقال داده‌ها به مودال ویرایش سریع به‌جای تزریق مستقیم در جاوااسکریپت از طریق صفت‌های `data-*` انجام می‌شود و سلول‌های خروجی CSV در برابر تزریق فرمول پاک‌سازی می‌شوند.
* **ایمن‌سازی نشست‌ها:** کوکی‌های Session دارای تنظیمات `HttpOnly`، `SameSite=Lax` و `Secure` (در محیط Production) هستند و `SECRET_KEY` از طریق متغیرهای محیطی مدیریت می‌شود.

## تکنولوژی‌های استفاده‌شده

| لایه | تکنولوژی‌ها |
| :--- | :--- |
| **Backend** | Python, Flask, Flask-SQLAlchemy, Flask-WTF, Werkzeug |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript, Jinja2 |
| **Database** | SQLite |

## نصب و راه‌اندازی

### ۱. دریافت پروژه

<div dir="ltr">

```bash
git clone [https://github.com/alireza-oman/inventory-management-system.git](https://github.com/alireza-oman/inventory-management-system.git)
cd inventory-management-system
```

</div>

### ۲. ساخت و فعال‌سازی محیط مجازی

<div dir="ltr">

```bash
python -m venv venv
```

**Windows:**
```powershell
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

</div>

### ۳. نصب وابستگی‌ها

<div dir="ltr">

```bash
pip install -r requirements.txt
```

</div>

### ۴. تنظیم متغیرهای محیطی

بر اساس فایل `.env.example` متغیرهای محیطی را تنظیم کنید (برای محیط Production ضروری است):

<div dir="ltr">

```env
SECRET_KEY=change-this-to-a-random-secret-key
DATABASE_URL=sqlite:///database.db
FLASK_DEBUG=false
PORT=5000
```

</div>

### ۵. اجرای برنامه

<div dir="ltr">

```bash
python app.py
```

</div>

برنامه روی آدرس `http://127.0.0.1:5000` در دسترس خواهد بود و دیتابیس SQLite در اولین اجرا به‌صورت خودکار ساخته می‌شود.

## لایسنس

این پروژه تحت لایسنس **MIT** منتشر شده است. برای جزئیات بیشتر فایل [LICENSE](LICENSE) را ببینید.

</div>
