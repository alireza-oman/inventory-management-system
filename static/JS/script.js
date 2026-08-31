// باز کردن مودال ویرایش سریع
function openQuickEdit(productId, name, price, quantity) {
    document.getElementById('editProductId').value = productId;
    document.getElementById('editName').value = name;
    document.getElementById('editPrice').value = price;
    document.getElementById('editQuantity').value = quantity;

    // تنظیم لینک ویرایش کامل و اکشن فرم
    document.getElementById('fullEditLink').href = '/show_edit/' + productId;
    document.getElementById('quickEditForm').action = '/quick_edit/' + productId;

    // نمایش مودال
    const modal = document.getElementById('quickEditModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// بستن مودال
function closeModal() {
    const modal = document.getElementById('quickEditModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// بستن مودال با کلیک روی پس‌زمینه
window.onclick = function(event) {
    const modal = document.getElementById('quickEditModal');
    if (event.target === modal) {
        closeModal();
    }
};

// تأیید حذف محصول
function confirmDelete(event) {
    if (!confirm('Are you sure you want to permanently delete this product?')) {
        event.preventDefault();
        return false;
    }
    return true;
}

// سیستم همزمان جستجو و فیلتر دسته‌بندی
function applyFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedCategory = categoryFilter ? categoryFilter.value : '';

    const rows = document.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const nameElement = row.querySelector('.product-name');
        const skuElement = row.querySelector('.product-sku');
        const categoryElement = row.querySelector('.product-category');

        const name = nameElement ? nameElement.textContent.toLowerCase() : '';
        const sku = skuElement ? skuElement.textContent.toLowerCase() : '';
        const category = categoryElement ? categoryElement.textContent.trim() : '';

        const matchesSearch = name.includes(searchText) || sku.includes(searchText);
        const matchesCategory = selectedCategory === '' || category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// گوش دادن به تغییرات جستجو و دسته‌بندی
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
});