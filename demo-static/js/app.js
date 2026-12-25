/* InventoryOS — Interactive Static Demo Engine (Vanilla JavaScript + localStorage) */
(function () {
    'use strict';

    const STORAGE_KEY = 'inventoryos_static_demo_state_v1';
    const SESSION_KEY = 'inventoryos_static_demo_session_v1';
    const FLASH_KEY = 'inventoryos_static_demo_flashes_v1';

    const DEMO_SEED = {
        defaultUser: {
            id: 1,
            username: 'demo',
            email: 'demo@inventoryos.example',
            // Demo-only credential for static preview (not real backend security)
            demoPass: 'demo123'
        },
        products: [
            {
                id: 1,
                user_id: 1,
                name: 'Screen Cleaning Spray Kit',
                sku: 'OT-019',
                category: 'Other',
                quantity: 24,
                price: 12.90,
                expiration_date: '2027-06-30',
                created_at: '2026-12-10T09:15:00.000Z'
            },
            {
                id: 2,
                user_id: 1,
                name: 'Thermal Shipping Labels',
                sku: 'GN-088',
                category: 'General',
                quantity: 2,
                price: 14.50,
                expiration_date: '2027-11-30',
                created_at: '2026-12-12T10:20:00.000Z'
            },
            {
                id: 3,
                user_id: 1,
                name: 'Laser Toner Cartridge',
                sku: 'OS-208',
                category: 'Office Supplies',
                quantity: 0,
                price: 64.00,
                expiration_date: '2027-09-15',
                created_at: '2026-12-14T11:05:00.000Z'
            },
            {
                id: 4,
                user_id: 1,
                name: 'A4 Printer Paper (500 Sheets)',
                sku: 'OS-110',
                category: 'Office Supplies',
                quantity: 45,
                price: 8.75,
                expiration_date: '2028-01-20',
                created_at: '2026-12-15T08:40:00.000Z'
            },
            {
                id: 5,
                user_id: 1,
                name: 'Mesh Office Chair',
                sku: 'FN-522',
                category: 'Furniture',
                quantity: 12,
                price: 259.00,
                expiration_date: null,
                created_at: '2026-12-16T14:30:00.000Z'
            },
            {
                id: 6,
                user_id: 1,
                name: 'Standing Desk Frame',
                sku: 'FN-510',
                category: 'Furniture',
                quantity: 3,
                price: 429.00,
                expiration_date: null,
                created_at: '2026-12-18T13:10:00.000Z'
            },
            {
                id: 7,
                user_id: 1,
                name: 'USB-C Multiport Hub',
                sku: 'AC-315',
                category: 'Accessories',
                quantity: 0,
                price: 39.99,
                expiration_date: null,
                created_at: '2026-12-19T16:45:00.000Z'
            },
            {
                id: 8,
                user_id: 1,
                name: '27" 4K IPS Monitor',
                sku: 'MN-401',
                category: 'Electronics',
                quantity: 7,
                price: 349.00,
                expiration_date: null,
                created_at: '2026-12-21T09:50:00.000Z'
            },
            {
                id: 9,
                user_id: 1,
                name: 'Wireless Ergonomic Mouse',
                sku: 'MS-204',
                category: 'Accessories',
                quantity: 4,
                price: 49.50,
                expiration_date: null,
                created_at: '2026-12-22T12:15:00.000Z'
            },
            {
                id: 10,
                user_id: 1,
                name: 'Mechanical Keyboard K75',
                sku: 'KB-102',
                category: 'Electronics',
                quantity: 18,
                price: 89.99,
                expiration_date: null,
                created_at: '2026-12-23T15:00:00.000Z'
            }
        ],
        notifications: [
            {
                id: 1,
                user_id: 1,
                product_id: 6,
                type: 'warning',
                icon: '⚠️',
                title: 'Low Stock Alert',
                message: '"Standing Desk Frame" only has 3 units available!',
                created_at: '2026-12-18T13:11:00.000Z'
            },
            {
                id: 2,
                user_id: 1,
                product_id: 3,
                type: 'danger',
                icon: '🔴',
                title: 'Out of Stock',
                message: '"Laser Toner Cartridge" is now completely out of stock!',
                created_at: '2026-12-19T10:00:00.000Z'
            },
            {
                id: 3,
                user_id: 1,
                product_id: 8,
                type: 'success',
                icon: '🆕',
                title: 'Product Added',
                message: '"27" 4K IPS Monitor" was successfully added (7 units).',
                created_at: '2026-12-21T09:50:00.000Z'
            },
            {
                id: 4,
                user_id: 1,
                product_id: 2,
                type: 'warning',
                icon: '⚠️',
                title: 'Low Stock Alert',
                message: '"Thermal Shipping Labels" dropped to 2 units!',
                created_at: '2026-12-22T08:30:00.000Z'
            },
            {
                id: 5,
                user_id: 1,
                product_id: 9,
                type: 'warning',
                icon: '⚠️',
                title: 'Low Stock Alert',
                message: '"Wireless Ergonomic Mouse" dropped to 4 units!',
                created_at: '2026-12-22T12:16:00.000Z'
            },
            {
                id: 6,
                user_id: 1,
                product_id: 10,
                type: 'success',
                icon: '🆕',
                title: 'Product Added',
                message: '"Mechanical Keyboard K75" was successfully added (18 units).',
                created_at: '2026-12-23T15:00:00.000Z'
            },
            {
                id: 7,
                user_id: 1,
                product_id: 7,
                type: 'danger',
                icon: '🔴',
                title: 'Out of Stock',
                message: '"USB-C Multiport Hub" is now completely out of stock!',
                created_at: '2026-12-24T09:20:00.000Z'
            }
        ],
        nextUserId: 2,
        nextProductId: 11,
        nextNotificationId: 8
    };

    // Simple deterministic obfuscation for local demo storage only (NOT real security)
    function demoToken(value) {
        const str = 'invos-demo::' + String(value || '');
        let h1 = 0xdeadbeef ^ str.length;
        let h2 = 0x41c6ce57 ^ str.length;
        for (let i = 0; i < str.length; i++) {
            const c = str.charCodeAt(i);
            h1 = Math.imul(h1 ^ c, 2654435761);
            h2 = Math.imul(h2 ^ c, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
    }

    function createInitialState() {
        return {
            users: [
                {
                    id: DEMO_SEED.defaultUser.id,
                    username: DEMO_SEED.defaultUser.username,
                    email: DEMO_SEED.defaultUser.email,
                    passwordToken: demoToken(DEMO_SEED.defaultUser.demoPass)
                }
            ],
            products: DEMO_SEED.products.map(p => ({ ...p })),
            notifications: DEMO_SEED.notifications.map(n => ({ ...n })),
            nextUserId: DEMO_SEED.nextUserId,
            nextProductId: DEMO_SEED.nextProductId,
            nextNotificationId: DEMO_SEED.nextNotificationId
        };
    }

    function saveState(state) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function ensureInitialized() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            saveState(createInitialState());
            // Start first-time visitors directly inside the interactive demo account
            localStorage.setItem(SESSION_KEY, String(DEMO_SEED.defaultUser.id));
            return;
        }
        try {
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.products)) {
                throw new Error('Invalid state');
            }
        } catch (err) {
            saveState(createInitialState());
            localStorage.setItem(SESSION_KEY, String(DEMO_SEED.defaultUser.id));
        }
    }

    function getState() {
        ensureInitialized();
        return JSON.parse(localStorage.getItem(STORAGE_KEY));
    }

    function resetDemoData() {
        if (!window.confirm('Reset all demo data back to the initial sample inventory?')) {
            return;
        }
        saveState(createInitialState());
        localStorage.setItem(SESSION_KEY, String(DEMO_SEED.defaultUser.id));
        pushFlash('Demo data restored to initial sample state.', 'success');
        window.location.href = 'index.html';
    }

    function enterDemoMode() {
        ensureInitialized();
        const state = getState();
        let demoUser = state.users.find(u => u.id === DEMO_SEED.defaultUser.id);
        if (!demoUser) {
            const fresh = createInitialState();
            saveState(fresh);
            demoUser = fresh.users[0];
        }
        localStorage.setItem(SESSION_KEY, String(demoUser.id));
        pushFlash('Signed in to the interactive demo account.', 'success');
        window.location.href = 'index.html';
    }

    // Flash messages (sessionStorage mimics Flask flash)
    function pushFlash(message, category) {
        const cat = category || 'danger';
        const list = readFlashes();
        list.push({ message: String(message), category: cat });
        sessionStorage.setItem(FLASH_KEY, JSON.stringify(list));
    }

    function readFlashes() {
        try {
            const raw = sessionStorage.getItem(FLASH_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (err) {
            return [];
        }
    }

    function consumeFlashes() {
        const list = readFlashes();
        sessionStorage.removeItem(FLASH_KEY);
        return list;
    }

    function renderFlashes(containerId, extraMessages) {
        const container = document.getElementById(containerId || 'flashContainer');
        if (!container) return;
        const messages = extraMessages ? extraMessages : consumeFlashes();
        container.innerHTML = '';
        if (!messages.length) return;
        messages.forEach(item => {
            const div = document.createElement('div');
            const isSuccess = item.category === 'success';
            div.className = 'flash-msg ' + (isSuccess ? 'flash-success' : 'flash-danger');
            div.textContent = (isSuccess ? '✓ ' : '⚠️ ') + item.message;
            container.appendChild(div);
        });
    }

    // Auth helpers
    function getCurrentUser() {
        const state = getState();
        const idStr = localStorage.getItem(SESSION_KEY);
        if (!idStr) return null;
        const userId = Number(idStr);
        const user = state.users.find(u => u.id === userId);
        if (!user) {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }
        return user;
    }

    function requireAuth() {
        const user = getCurrentUser();
        if (!user) {
            pushFlash('Please log in to access this page.', 'danger');
            window.location.href = 'login.html';
            return null;
        }
        return user;
    }

    // Notifications helpers (exact match with inventory.py)
    function addNotification(state, userId, type, icon, title, message, productId) {
        state.notifications.push({
            id: state.nextNotificationId++,
            user_id: userId,
            product_id: productId || null,
            type: type,
            icon: icon,
            title: title,
            message: message,
            created_at: new Date().toISOString()
        });
    }

    function queueStockChangeNotification(state, product, oldQuantity) {
        if (product.quantity === 0 && oldQuantity > 0) {
            addNotification(
                state,
                product.user_id,
                'danger',
                '🔴',
                'Out of Stock',
                `"${product.name}" is now completely out of stock!`,
                product.id
            );
        } else if (product.quantity > 0 && product.quantity < 5 && oldQuantity >= 5) {
            addNotification(
                state,
                product.user_id,
                'warning',
                '⚠️',
                'Low Stock Alert',
                `"${product.name}" dropped to ${product.quantity} units!`,
                product.id
            );
        }
    }

    // Formatting & CSV sanitization helpers (exact match with inventory.py)
    function formatCurrency(num) {
        const value = Number(num) || 0;
        return '$' + value.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function sanitizeCsvCell(value) {
        const text = String(value == null ? '' : value);
        if (text && ['=', '+', '-', '@', '\t', '\r'].includes(text[0])) {
            return "'" + text;
        }
        return text;
    }

    function escapeCsvField(value) {
        const str = String(value == null ? '' : value);
        if (/[",\r\n]/.test(str)) {
            return '"' + str.replace(/"/g, '""') + '"';
        }
        return str;
    }

    function downloadCsvForUser(user) {
        const state = getState();
        const products = state.products.filter(p => p.user_id === user.id);
        const rows = [
            ['ID', 'Product Name', 'SKU', 'Category', 'Quantity', 'Price ($)', 'Expiration Date']
        ];

        products.forEach(p => {
            rows.push([
                p.id,
                sanitizeCsvCell(p.name),
                sanitizeCsvCell(p.sku),
                sanitizeCsvCell(p.category),
                p.quantity,
                Number(p.price).toFixed(2),
                p.expiration_date ? p.expiration_date : 'N/A'
            ]);
        });

        const csvContent = rows.map(row => row.map(escapeCsvField).join(',')).join('\r\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const safeName = (user.username || 'user').replace(/[^a-zA-Z0-9_-]/g, '_') || 'user';

        const link = document.createElement('a');
        link.href = url;
        link.download = `inventory_${safeName}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 500);
    }

    // Validation helpers
    function parsePriceAndQty(rawPrice, rawQuantity) {
        const priceNum = Number(rawPrice);
        const qtyStr = String(rawQuantity).trim();
        if (!Number.isFinite(priceNum) || !/^-?\d+$/.test(qtyStr)) {
            return { ok: false, error: 'Invalid price or quantity value.' };
        }
        const qtyNum = parseInt(qtyStr, 10);
        if (priceNum < 0 || qtyNum < 0) {
            return { ok: false, error: 'Price and quantity cannot be negative.' };
        }
        return { ok: true, price: priceNum, quantity: qtyNum };
    }

    function validateDateString(rawDate) {
        const trimmed = String(rawDate || '').trim();
        if (!trimmed) return { ok: true, value: null };
        if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
            return { ok: false, error: 'Invalid expiration date format.' };
        }
        const dateObj = new Date(trimmed + 'T00:00:00Z');
        if (Number.isNaN(dateObj.getTime())) {
            return { ok: false, error: 'Invalid expiration date format.' };
        }
        return { ok: true, value: trimmed };
    }

    // Bind global demo banner reset button on every page
    function bindDemoBanner() {
        const resetBtn = document.getElementById('resetDemoBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', resetDemoData);
        }
    }

    // ==================== PAGE CONTROLLERS ====================

    // 1. Dashboard / Home (index.html)
    function initDashboardPage() {
        const user = getCurrentUser();
        const userNav = document.getElementById('userNav');
        const dashboardContent = document.getElementById('dashboardContent');
        const guestContent = document.getElementById('guestContent');
        const fabBtn = document.getElementById('fabAddBtn');

        renderFlashes('flashContainer');

        if (!user) {
            if (dashboardContent) dashboardContent.classList.add('hidden');
            if (fabBtn) fabBtn.classList.add('hidden');
            if (guestContent) guestContent.classList.remove('hidden');
            if (userNav) {
                userNav.innerHTML = `
                    <a href="login.html" class="btn btn-outline">Login</a>
                    <a href="signup.html" class="btn btn-primary">Get Started</a>
                `;
            }
            const enterDemoBtn = document.getElementById('guestEnterDemoBtn');
            if (enterDemoBtn) {
                enterDemoBtn.addEventListener('click', enterDemoMode);
            }
            return;
        }

        // Logged-in view
        if (guestContent) guestContent.classList.add('hidden');
        if (dashboardContent) dashboardContent.classList.remove('hidden');
        if (fabBtn) fabBtn.classList.remove('hidden');

        if (userNav) {
            userNav.innerHTML = '';
            const badge = document.createElement('span');
            badge.className = 'user-badge';
            badge.textContent = '👋 ' + user.username;

            const settingsLink = document.createElement('a');
            settingsLink.href = 'settings.html';
            settingsLink.className = 'btn-icon';
            settingsLink.title = 'Settings';
            settingsLink.textContent = '⚙️';

            const logoutBtn = document.createElement('button');
            logoutBtn.type = 'button';
            logoutBtn.className = 'btn btn-logout';
            logoutBtn.textContent = 'Logout';
            logoutBtn.addEventListener('click', function () {
                localStorage.removeItem(SESSION_KEY);
                window.location.href = 'index.html';
            });

            userNav.appendChild(badge);
            userNav.appendChild(settingsLink);
            userNav.appendChild(logoutBtn);
        }

        const exportBtn = document.getElementById('exportCsvBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', function (e) {
                e.preventDefault();
                downloadCsvForUser(user);
            });
        }

        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');

        function renderDashboardTable() {
            const state = getState();
            const products = state.products
                .filter(p => p.user_id === user.id)
                .sort((a, b) => b.id - a.id);

            const totalItems = products.length;
            const totalStock = products.reduce((acc, p) => acc + p.quantity, 0);
            const totalValue = products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
            const lowStockCount = products.filter(p => p.quantity < 5).length;

            document.getElementById('statTotalItems').textContent = String(totalItems);
            document.getElementById('statTotalStock').textContent = String(totalStock);
            document.getElementById('statTotalValue').textContent = formatCurrency(totalValue);
            document.getElementById('statLowStock').textContent = String(lowStockCount);

            const tbody = document.getElementById('productsTableBody');
            tbody.innerHTML = '';

            if (products.length === 0) {
                const tr = document.createElement('tr');
                tr.className = 'empty-row';
                tr.innerHTML = '<td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">No products found. Click the <b>+</b> button below to add your first product!</td>';
                tbody.appendChild(tr);
                return;
            }

            products.forEach(p => {
                const tr = document.createElement('tr');
                if (p.quantity === 0) {
                    tr.className = 'out-of-stock';
                } else if (p.quantity < 5) {
                    tr.className = 'low-stock';
                }

                // Name
                const tdName = document.createElement('td');
                const nameDiv = document.createElement('div');
                nameDiv.className = 'product-name';
                nameDiv.style.fontWeight = '600';
                nameDiv.textContent = p.name;
                tdName.appendChild(nameDiv);

                // SKU
                const tdSku = document.createElement('td');
                const skuSpan = document.createElement('span');
                skuSpan.className = 'product-sku';
                skuSpan.style.color = 'var(--text-muted)';
                skuSpan.style.fontFamily = 'monospace';
                skuSpan.style.fontSize = '13px';
                skuSpan.textContent = p.sku;
                tdSku.appendChild(skuSpan);

                // Stock
                const tdStock = document.createElement('td');
                const stockSpan = document.createElement('span');
                if (p.quantity === 0) {
                    stockSpan.style.color = 'var(--danger)';
                    stockSpan.style.fontWeight = '700';
                    stockSpan.textContent = '0 units';
                } else if (p.quantity < 5) {
                    stockSpan.style.color = 'var(--warning)';
                    stockSpan.style.fontWeight = '700';
                    stockSpan.textContent = p.quantity + ' units';
                } else {
                    stockSpan.style.fontWeight = '600';
                    stockSpan.textContent = String(p.quantity);
                }
                tdStock.appendChild(stockSpan);

                // Price
                const tdPrice = document.createElement('td');
                tdPrice.style.fontWeight = '600';
                tdPrice.textContent = formatCurrency(p.price);

                // Status
                const tdStatus = document.createElement('td');
                const statusBadge = document.createElement('span');
                if (p.quantity > 0) {
                    statusBadge.className = 'badge badge-success';
                    statusBadge.textContent = 'In Stock';
                } else {
                    statusBadge.className = 'badge badge-danger';
                    statusBadge.textContent = 'Out of Stock';
                }
                tdStatus.appendChild(statusBadge);

                // Category
                const tdCat = document.createElement('td');
                const catBadge = document.createElement('span');
                catBadge.className = 'badge badge-category product-category';
                catBadge.textContent = p.category;
                tdCat.appendChild(catBadge);

                // Actions
                const tdActions = document.createElement('td');
                tdActions.style.textAlign = 'right';
                const actionWrap = document.createElement('div');
                actionWrap.className = 'action-buttons';
                actionWrap.style.justifyContent = 'flex-end';

                const editBtn = document.createElement('button');
                editBtn.type = 'button';
                editBtn.className = 'action-btn btn-edit';
                editBtn.title = 'Quick Edit';
                editBtn.textContent = '✏️';
                editBtn.dataset.id = String(p.id);
                editBtn.dataset.name = p.name;
                editBtn.dataset.price = String(p.price);
                editBtn.dataset.quantity = String(p.quantity);
                editBtn.dataset.fullEditUrl = 'full_edit.html?id=' + encodeURIComponent(p.id);
                editBtn.addEventListener('click', function () {
                    openQuickEdit(this);
                });

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'action-btn btn-del';
                delBtn.title = 'Delete Product';
                delBtn.textContent = '🗑️';
                delBtn.addEventListener('click', function () {
                    if (!window.confirm('Are you sure you want to permanently delete this product?')) {
                        return;
                    }
                    const current = getState();
                    current.products = current.products.filter(item => !(item.id === p.id && item.user_id === user.id));
                    current.notifications = current.notifications.filter(n => n.product_id !== p.id);
                    saveState(current);
                    renderFlashes('flashContainer', [{ message: 'Product deleted successfully.', category: 'success' }]);
                    renderDashboardTable();
                    applyFilters();
                });

                actionWrap.appendChild(editBtn);
                actionWrap.appendChild(delBtn);
                tdActions.appendChild(actionWrap);

                tr.appendChild(tdName);
                tr.appendChild(tdSku);
                tr.appendChild(tdStock);
                tr.appendChild(tdPrice);
                tr.appendChild(tdStatus);
                tr.appendChild(tdCat);
                tr.appendChild(tdActions);
                tbody.appendChild(tr);
            });

            // Hidden no-match row for search/filter feedback
            const noMatchRow = document.createElement('tr');
            noMatchRow.id = 'noFilterMatchRow';
            noMatchRow.className = 'empty-row hidden';
            noMatchRow.innerHTML = '<td colspan="7" style="text-align: center; padding: 32px; color: var(--text-muted);">No matching products found for your current search or category filter.</td>';
            tbody.appendChild(noMatchRow);
        }

        function applyFilters() {
            const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const selectedCategory = categoryFilter ? categoryFilter.value : '';
            const rows = document.querySelectorAll('#productsTableBody tr');
            let visibleCount = 0;

            rows.forEach(row => {
                if (row.classList.contains('empty-row')) return;
                const nameEl = row.querySelector('.product-name');
                const skuEl = row.querySelector('.product-sku');
                const catEl = row.querySelector('.product-category');

                const name = nameEl ? nameEl.textContent.toLowerCase() : '';
                const sku = skuEl ? skuEl.textContent.toLowerCase() : '';
                const category = catEl ? catEl.textContent.trim() : '';

                const matchesSearch = name.includes(searchText) || sku.includes(searchText);
                const matchesCategory = selectedCategory === '' || category === selectedCategory;

                if (matchesSearch && matchesCategory) {
                    row.style.display = '';
                    visibleCount++;
                } else {
                    row.style.display = 'none';
                }
            });

            const noMatchRow = document.getElementById('noFilterMatchRow');
            if (noMatchRow) {
                const hasDataRows = document.querySelectorAll('#productsTableBody tr:not(.empty-row)').length > 0;
                if (hasDataRows && visibleCount === 0) {
                    noMatchRow.classList.remove('hidden');
                } else {
                    noMatchRow.classList.add('hidden');
                }
            }
        }

        function openQuickEdit(button) {
            const { id, name, price, quantity, fullEditUrl } = button.dataset;
            document.getElementById('editProductId').value = id;
            document.getElementById('editName').value = name;
            document.getElementById('editPrice').value = price;
            document.getElementById('editQuantity').value = quantity;
            document.getElementById('fullEditLink').href = fullEditUrl;

            const modal = document.getElementById('quickEditModal');
            if (modal) modal.classList.add('active');
        }

        function closeModal() {
            const modal = document.getElementById('quickEditModal');
            if (modal) modal.classList.remove('active');
        }

        const closeBtn = document.getElementById('closeModalBtn');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        window.addEventListener('click', function (event) {
            const modal = document.getElementById('quickEditModal');
            if (event.target === modal) closeModal();
        });

        window.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closeModal();
        });

        const quickEditForm = document.getElementById('quickEditForm');
        if (quickEditForm) {
            quickEditForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const productId = Number(document.getElementById('editProductId').value);
                const newName = document.getElementById('editName').value.trim();
                const rawPrice = document.getElementById('editPrice').value;
                const rawQuantity = document.getElementById('editQuantity').value;

                if (!newName) {
                    renderFlashes('flashContainer', [{ message: 'Product name cannot be empty.', category: 'danger' }]);
                    closeModal();
                    return;
                }

                const parsed = parsePriceAndQty(rawPrice, rawQuantity);
                if (!parsed.ok) {
                    renderFlashes('flashContainer', [{ message: parsed.error, category: 'danger' }]);
                    closeModal();
                    return;
                }

                const state = getState();
                const product = state.products.find(p => p.id === productId && p.user_id === user.id);
                if (!product) {
                    renderFlashes('flashContainer', [{ message: 'Product not found.', category: 'danger' }]);
                    closeModal();
                    return;
                }

                const oldQuantity = product.quantity;
                product.name = newName;
                product.price = parsed.price;
                product.quantity = parsed.quantity;

                queueStockChangeNotification(state, product, oldQuantity);
                saveState(state);

                closeModal();
                renderFlashes('flashContainer', [{ message: 'Product updated successfully.', category: 'success' }]);
                renderDashboardTable();
                applyFilters();
            });
        }

        if (searchInput) searchInput.addEventListener('input', applyFilters);
        if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);

        renderDashboardTable();
    }

    // 2. Add Product (add_product.html)
    function initAddProductPage() {
        const user = requireAuth();
        if (!user) return;
        renderFlashes('flashContainer');

        const form = document.getElementById('addProductForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const sku = document.getElementById('sku').value.trim();
            const category = document.getElementById('category').value.trim() || 'General';
            const rawQty = document.getElementById('quantity').value;
            const rawPrice = document.getElementById('price').value;
            const rawExp = document.getElementById('expiration_date').value;

            if (!name || !sku) {
                renderFlashes('flashContainer', [{ message: 'Product name and SKU are required.', category: 'danger' }]);
                return;
            }

            const parsed = parsePriceAndQty(rawPrice, rawQty);
            if (!parsed.ok) {
                renderFlashes('flashContainer', [{ message: parsed.error, category: 'danger' }]);
                return;
            }

            const expParsed = validateDateString(rawExp);
            if (!expParsed.ok) {
                renderFlashes('flashContainer', [{ message: expParsed.error, category: 'danger' }]);
                return;
            }

            const state = getState();
            const product = {
                id: state.nextProductId++,
                user_id: user.id,
                name: name,
                sku: sku,
                category: category,
                quantity: parsed.quantity,
                price: parsed.price,
                expiration_date: expParsed.value,
                created_at: new Date().toISOString()
            };
            state.products.push(product);

            if (product.quantity === 0) {
                addNotification(
                    state,
                    user.id,
                    'danger',
                    '🔴',
                    'Out of Stock',
                    `"${product.name}" was added with 0 units in stock!`,
                    product.id
                );
            } else if (product.quantity < 5) {
                addNotification(
                    state,
                    user.id,
                    'warning',
                    '⚠️',
                    'Low Stock Alert',
                    `"${product.name}" only has ${product.quantity} units available!`,
                    product.id
                );
            } else {
                addNotification(
                    state,
                    user.id,
                    'success',
                    '🆕',
                    'Product Added',
                    `"${product.name}" was successfully added (${product.quantity} units).`,
                    product.id
                );
            }

            saveState(state);
            pushFlash('Product added successfully.', 'success');
            window.location.href = 'index.html';
        });
    }

    // 3. Full Edit Product (full_edit.html)
    function initFullEditPage() {
        const user = requireAuth();
        if (!user) return;
        renderFlashes('flashContainer');

        const params = new URLSearchParams(window.location.search);
        const productId = Number(params.get('id'));
        const state = getState();
        const product = state.products.find(p => p.id === productId && p.user_id === user.id);

        if (!product) {
            pushFlash('Product not found.', 'danger');
            window.location.href = 'index.html';
            return;
        }

        document.getElementById('editSubtitle').textContent = 'Modify all parameters for ' + product.name;
        document.getElementById('name').value = product.name;
        document.getElementById('sku').value = product.sku;
        document.getElementById('category').value = product.category;
        document.getElementById('price').value = product.price;
        document.getElementById('quantity').value = product.quantity;
        document.getElementById('expiration_date').value = product.expiration_date || '';

        const form = document.getElementById('fullEditForm');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const newName = document.getElementById('name').value.trim();
            const newSku = document.getElementById('sku').value.trim();
            const newCategory = document.getElementById('category').value.trim() || 'General';
            const rawPrice = document.getElementById('price').value;
            const rawQty = document.getElementById('quantity').value;
            const rawExp = document.getElementById('expiration_date').value;

            if (!newName || !newSku) {
                renderFlashes('flashContainer', [{ message: 'Product name and SKU are required.', category: 'danger' }]);
                return;
            }

            const parsed = parsePriceAndQty(rawPrice, rawQty);
            if (!parsed.ok) {
                renderFlashes('flashContainer', [{ message: parsed.error, category: 'danger' }]);
                return;
            }

            const expParsed = validateDateString(rawExp);
            if (!expParsed.ok) {
                renderFlashes('flashContainer', [{ message: expParsed.error, category: 'danger' }]);
                return;
            }

            const latest = getState();
            const target = latest.products.find(p => p.id === productId && p.user_id === user.id);
            if (!target) {
                pushFlash('Product not found.', 'danger');
                window.location.href = 'index.html';
                return;
            }

            const oldQuantity = target.quantity;
            target.name = newName;
            target.sku = newSku;
            target.category = newCategory;
            target.price = parsed.price;
            target.quantity = parsed.quantity;
            target.expiration_date = expParsed.value;

            queueStockChangeNotification(latest, target, oldQuantity);
            saveState(latest);

            pushFlash('Product updated successfully.', 'success');
            window.location.href = 'index.html';
        });
    }

    // 4. Notifications (notifications.html)
    function initNotificationsPage() {
        const user = requireAuth();
        if (!user) return;

        const state = getState();
        const notifications = state.notifications
            .filter(n => n.user_id === user.id)
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        const listEl = document.getElementById('notificationsList');
        listEl.innerHTML = '';

        if (notifications.length === 0) {
            listEl.innerHTML = '<div style="background: var(--glass-bg); padding: 40px; border-radius: var(--radius-md); text-align: center; color: var(--text-muted);">✨ All clear! No new notifications.</div>';
        } else {
            notifications.forEach(notif => {
                const card = document.createElement('div');
                card.className = 'notification-card ' + notif.type;
                card.dataset.type = notif.type;

                const iconDiv = document.createElement('div');
                iconDiv.className = 'notif-icon';
                iconDiv.textContent = notif.icon;

                const bodyDiv = document.createElement('div');
                bodyDiv.className = 'notif-body';

                const titleDiv = document.createElement('div');
                titleDiv.className = 'notif-title';
                titleDiv.textContent = notif.title;

                const msgDiv = document.createElement('div');
                msgDiv.className = 'notif-msg';
                msgDiv.textContent = notif.message;

                bodyDiv.appendChild(titleDiv);
                bodyDiv.appendChild(msgDiv);
                card.appendChild(iconDiv);
                card.appendChild(bodyDiv);
                listEl.appendChild(card);
            });
        }

        const emptyFilterEl = document.createElement('div');
        emptyFilterEl.id = 'emptyNotifFilter';
        emptyFilterEl.className = 'hidden';
        emptyFilterEl.style.cssText = 'background: var(--glass-bg); padding: 36px; border-radius: var(--radius-md); text-align: center; color: var(--text-muted);';
        emptyFilterEl.textContent = '✨ No notifications in this category.';
        listEl.appendChild(emptyFilterEl);

        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', function () {
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                const filter = this.dataset.filter;
                const cards = document.querySelectorAll('.notification-card');
                let visible = 0;
                cards.forEach(card => {
                    if (filter === 'all' || card.dataset.type === filter) {
                        card.style.display = 'flex';
                        visible++;
                    } else {
                        card.style.display = 'none';
                    }
                });
                if (cards.length > 0 && visible === 0) {
                    emptyFilterEl.classList.remove('hidden');
                } else {
                    emptyFilterEl.classList.add('hidden');
                }
            });
        });
    }

    // 5. Settings (settings.html)
    function initSettingsPage() {
        const user = requireAuth();
        if (!user) return;
        const resetSettingsBtn = document.getElementById('settingsResetDemoBtn');
        if (resetSettingsBtn) {
            resetSettingsBtn.addEventListener('click', resetDemoData);
        }
    }

    // 6. Edit Profile (profile.html)
    function initProfilePage() {
        const user = requireAuth();
        if (!user) return;
        renderFlashes('flashContainer');

        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        usernameInput.value = user.username;
        emailInput.value = user.email;

        const form = document.getElementById('profileForm');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const newUsername = usernameInput.value.trim();
            const newEmail = emailInput.value.trim();
            const newPassword = passwordInput.value;

            if (!newUsername || !newEmail) {
                renderFlashes('flashContainer', [{ message: 'Username and email cannot be empty.', category: 'danger' }]);
                return;
            }

            const state = getState();
            const target = state.users.find(u => u.id === user.id);
            if (!target) {
                localStorage.removeItem(SESSION_KEY);
                pushFlash('Session expired. Please log in again.', 'danger');
                window.location.href = 'login.html';
                return;
            }

            if (newUsername !== target.username) {
                const taken = state.users.some(u => u.username.toLowerCase() === newUsername.toLowerCase() && u.id !== target.id);
                if (taken) {
                    renderFlashes('flashContainer', [{ message: 'This username is already taken by another account.', category: 'danger' }]);
                    return;
                }
            }

            target.username = newUsername;
            target.email = newEmail;
            if (newPassword) {
                target.passwordToken = demoToken(newPassword);
            }

            saveState(state);
            passwordInput.value = '';
            renderFlashes('flashContainer', [{ message: 'Profile updated successfully!', category: 'success' }]);
        });
    }

    // 7. Login (login.html)
    function initLoginPage() {
        if (getCurrentUser()) {
            window.location.href = 'index.html';
            return;
        }
        renderFlashes('flashContainer');

        const quickDemoBtn = document.getElementById('quickDemoLoginBtn');
        if (quickDemoBtn) {
            quickDemoBtn.addEventListener('click', enterDemoMode);
        }

        const form = document.getElementById('loginForm');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;

            const state = getState();
            const user = state.users.find(u => u.username === username);

            if (user && user.passwordToken === demoToken(password)) {
                localStorage.setItem(SESSION_KEY, String(user.id));
                window.location.href = 'index.html';
            } else {
                renderFlashes('flashContainer', [{ message: 'Invalid username or password.', category: 'danger' }]);
            }
        });
    }

    // 8. Signup (signup.html)
    function initSignupPage() {
        if (getCurrentUser()) {
            window.location.href = 'index.html';
            return;
        }
        renderFlashes('flashContainer');

        const form = document.getElementById('signupForm');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm_password').value;

            if (!username || !email || !password) {
                renderFlashes('flashContainer', [{ message: 'Please fill in all fields.', category: 'danger' }]);
                return;
            }
            if (password !== confirmPassword) {
                renderFlashes('flashContainer', [{ message: 'Passwords do not match.', category: 'danger' }]);
                return;
            }

            const state = getState();
            if (state.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
                renderFlashes('flashContainer', [{ message: 'Username is already taken.', category: 'danger' }]);
                return;
            }

            const newUser = {
                id: state.nextUserId++,
                username: username,
                email: email,
                passwordToken: demoToken(password)
            };
            state.users.push(newUser);
            saveState(state);

            window.location.href = 'success.html';
        });
    }

    // Bootstrapper
    document.addEventListener('DOMContentLoaded', function () {
        ensureInitialized();
        bindDemoBanner();

        const page = document.body.dataset.page;
        switch (page) {
            case 'dashboard':
                initDashboardPage();
                break;
            case 'add-product':
                initAddProductPage();
                break;
            case 'full-edit':
                initFullEditPage();
                break;
            case 'notifications':
                initNotificationsPage();
                break;
            case 'settings':
                initSettingsPage();
                break;
            case 'profile':
                initProfilePage();
                break;
            case 'login':
                initLoginPage();
                break;
            case 'signup':
                initSignupPage();
                break;
            default:
                break;
        }
    });
})();
