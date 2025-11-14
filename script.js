// Varsayılan ürünler
const defaultProducts = [
    {
        id: 1,
        name: "iPhone 14 Pro",
        price: 54999,
        description: "A16 Bionic çip, 48MP Ana kamera, Dynamic Island",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-7inch-deeppurple?wid=400&hei=400",
        category: "phones",
        stock: 50
    },
    {
        id: 2,
        name: "MacBook Pro 14\"",
        price: 72999,
        description: "M2 Pro çip, 16GB RAM, 512GB SSD",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=400&hei=400",
        category: "laptops",
        stock: 30
    },
    {
        id: 3,
        name: "iPad Air",
        price: 24999,
        description: "M1 çip, 10.9\" Liquid Retina ekran",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-air-select-wifi-blue-202203?wid=400&hei=400",
        category: "tablets",
        stock: 40
    },
    {
        id: 4,
        name: "AirPods Pro",
        price: 8999,
        description: "Aktif Gürültü Engelleme, Şeffaf Mod",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83?wid=400&hei=400",
        category: "accessories",
        stock: 100
    },
    {
        id: 5,
        name: "Samsung Galaxy S23",
        price: 42999,
        description: "Snapdragon 8 Gen 2, 50MP kamera",
        image: "https://images.samsung.com/is/image/samsung/p6pim/tr/2302/gallery/tr-galaxy-s23-s911-sm-s911bzkdtur-534857074?$650_519_PNG$",
        category: "phones",
        stock: 60
    },
    {
        id: 6,
        name: "Dell XPS 15",
        price: 65999,
        description: "Intel i7, 16GB RAM, NVIDIA RTX 3050",
        image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/notebook-xps-15-9530-nt-blue-gallery-4.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=402&qlt=100,1&resMode=sharp2&size=402,402&chrss=full",
        category: "laptops",
        stock: 25
    }
];

// LocalStorage başlatma
const STORAGE_KEYS = {
    products: 'products',
    cart: 'cart',
    orders: 'orders',
    users: 'users',
    loggedUser: 'loggedUser',
    theme: 'theme'
};

function readStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return parsed ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

if (!localStorage.getItem(STORAGE_KEYS.products)) {
    writeStorage(STORAGE_KEYS.products, defaultProducts);
}

let products = readStorage(STORAGE_KEYS.products, defaultProducts);
let cart = readStorage(STORAGE_KEYS.cart, []);
let orders = readStorage(STORAGE_KEYS.orders, []);
let users = readStorage(STORAGE_KEYS.users, []);
let currentCategory = 'all';
let currentSort = 'default';

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen
    setTimeout(() => {
        const loader = document.querySelector('.loader-wrapper');
        if (loader) loader.classList.add('hidden');
    }, 1000);

    // Giriş kontrolü - Ana sayfa için
    if (document.getElementById('product-list')) {
        checkLoginStatus();
        displayProducts(products);
        updateCartCount();
        initializeFilters();
        initializeSearch();
        initializeScrollEffects();
        updateUsernameDisplay();
    }

    // Sepet sayfası
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }

    // Checkout sayfası
    if (document.getElementById('checkout-items')) {
        displayCheckoutItems();
        formatCardInputs();
    }

    // Siparişler sayfası
    if (document.getElementById('orders-list')) {
        displayOrders();
    }

    // Admin panel
    if (document.getElementById('admin-products')) {
        showAdminProducts();
        showAdminOrders();
        showAdminUsers();
        updateAdminStats();
    }

    // Profil sayfası
    if (document.getElementById('profile-username')) {
        loadProfileData();
    }

    // Tema yükleme
    loadTheme();
});

// Giriş durumu kontrolü
function checkLoginStatus() {
    const loggedUser = localStorage.getItem(STORAGE_KEYS.loggedUser);
    const userBtn = document.querySelector('.user-btn');
    const cartBtn = document.querySelector('.cart-btn');

    if (!loggedUser || loggedUser === 'admin') {
        if (userBtn) {
            userBtn.onclick = () => {
                showToast('Lütfen önce giriş yapın', 'info');
                setTimeout(() => { window.location = 'login.html'; }, 1200);
            };
        }
        if (cartBtn) {
            cartBtn.onclick = () => {
                showToast('Sepeti görüntülemek için giriş yapın', 'info');
                setTimeout(() => { window.location = 'login.html'; }, 1200);
            };
        }
    }
}

// Ürünleri görüntüleme
function displayProducts(productList) {
    const container = document.getElementById('product-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (productList.length === 0) {
        container.innerHTML = '<p class="no-products"><i class="fas fa-inbox"></i><br>Ürün bulunamadı.</p>';
        return;
    }

    productList.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <p class="product-price">${product.price.toLocaleString('tr-TR')}₺</p>
                    <span class="product-stock"><i class="fas fa-box"></i> ${product.stock || 0} adet</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})" ${(product.stock || 0) === 0 ? 'disabled' : ''}>
                    <i class="fas fa-shopping-cart"></i> ${(product.stock || 0) === 0 ? 'Stokta Yok' : 'Sepete Ekle'}
                </button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Sepete ürün ekleme - güvenlik kontrolü eklendi
function addToCart(productId) {
    const loggedUser = localStorage.getItem(STORAGE_KEYS.loggedUser);
    if (!loggedUser || loggedUser === 'admin') {
        showToast('Sepete ürün eklemek için giriş yapmalısınız!', 'error');
        setTimeout(() => { window.location = 'login.html'; }, 1200);
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (product.stock <= 0) {
        showToast('Bu ürün stokta yok!', 'error');
        return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        if (cartItem.quantity >= product.stock) {
            showToast('Stokta yeterli ürün yok!', 'error');
            return;
        }
        cartItem.quantity = (cartItem.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    writeStorage(STORAGE_KEYS.cart, cart);
    updateCartCount();
    showToast(`${product.name} sepete eklendi!`, 'success');
}

// Sepet sayısını güncelleme
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCount.textContent = totalItems;
    }
}

// Sepet öğelerini gösterme
function displayCartItems() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Sepetiniz boş</h3>
                <p>Alışverişe başlamak için ürünlere göz atın</p>
                <button onclick="window.location='index.html'" class="hero-btn">
                    <i class="fas fa-shopping-bag"></i> Alışverişe Başla
                </button>
            </div>
        `;
        updateCartSummary();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100'">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p class="cart-item-price">${item.price.toLocaleString('tr-TR')}₺</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity || 1}</span>
                    <button onclick="updateQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

// Miktar güncelleme
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity = (item.quantity || 1) + change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    writeStorage(STORAGE_KEYS.cart, cart);
    displayCartItems();
    updateCartCount();
}

// Sepetten ürün silme
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    writeStorage(STORAGE_KEYS.cart, cart);
    displayCartItems();
    updateCartCount();
    showToast('Ürün sepetten çıkarıldı', 'info');
}

// Sepet özeti güncelleme
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const tax = subtotal * 0.20;
    const total = subtotal + tax;

    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString('tr-TR') + '₺';
    if (taxEl) taxEl.textContent = tax.toLocaleString('tr-TR') + '₺';
    if (totalEl) totalEl.textContent = total.toLocaleString('tr-TR') + '₺';

    // Checkout sayfası için
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTax = document.getElementById('checkout-tax');
    const checkoutTotal = document.getElementById('checkout-total');

    if (checkoutSubtotal) checkoutSubtotal.textContent = subtotal.toLocaleString('tr-TR') + '₺';
    if (checkoutTax) checkoutTax.textContent = tax.toLocaleString('tr-TR') + '₺';
    if (checkoutTotal) checkoutTotal.textContent = total.toLocaleString('tr-TR') + '₺';
}

// Checkout öğelerini gösterme
function displayCheckoutItems() {
    const container = document.getElementById('checkout-items');
    if (!container) return;

    if (cart.length === 0) {
        window.location = 'cart.html';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="checkout-item-info">
                <h4>${item.name}</h4>
                <p>${item.quantity || 1} x ${item.price.toLocaleString('tr-TR')}₺</p>
            </div>
            <span class="checkout-item-total">${((item.price * (item.quantity || 1)).toLocaleString('tr-TR'))}₺</span>
        </div>
    `).join('');

    updateCartSummary();
}

// Kart input formatları
function formatCardInputs() {
    const cardNumber = document.getElementById('cardnumber');
    const expiry = document.getElementById('expiry');
    const cvv = document.getElementById('cvv');

    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formatted = value.match(/.{1,4}/g);
            e.target.value = formatted ? formatted.join(' ') : '';
        });
    }

    if (expiry) {
        expiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                e.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
            } else {
                e.target.value = value;
            }
        });
    }

    if (cvv) {
        cvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }
}

// Siparişi tamamlama
function completeOrder() {
    if (cart.length === 0) {
        showToast('Sepetiniz boş!', 'error');
        return;
    }

    const fullname = document.getElementById('fullname').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;

    const order = {
        id: Date.now(),
        user: localStorage.getItem('loggedUser'),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0) * 1.20,
        address: { fullname, phone, address, city },
        status: 'Hazırlanıyor',
        date: new Date().toISOString()
    };

    orders.push(order);
    writeStorage(STORAGE_KEYS.orders, orders);

    // Stokları güncelle
    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        if (product) {
            product.stock = (product.stock || 0) - (cartItem.quantity || 1);
        }
    });
    writeStorage(STORAGE_KEYS.products, products);
    cart = [];
    writeStorage(STORAGE_KEYS.cart, cart);

    showToast('Siparişiniz başarıyla oluşturuldu!', 'success');
    setTimeout(() => {
        window.location = 'orders.html';
    }, 2000);
}

// Siparişleri gösterme
function displayOrders() {
    const container = document.getElementById('orders-list');
    if (!container) return;

    const loggedUser = localStorage.getItem('loggedUser');
    const userOrders = orders.filter(order => order.user === loggedUser);

    if (userOrders.length === 0) {
        container.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-box-open"></i>
                <h3>Henüz siparişiniz yok</h3>
                <button onclick="window.location='index.html'" class="hero-btn">
                    <i class="fas fa-shopping-bag"></i> Alışverişe Başla
                </button>
            </div>
        `;
        return;
    }

    const sortedOrders = [...userOrders].reverse();
    container.innerHTML = sortedOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <h3><i class="fas fa-box"></i> Sipariş #${order.id}</h3>
                    <p class="order-date">${new Date(order.date).toLocaleDateString('tr-TR')}</p>
                </div>
                <span class="order-status status-${order.status.toLowerCase().replace(' ', '-')}">${order.status}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <h4>${item.name}</h4>
                            <p>${item.quantity || 1} x ${item.price.toLocaleString('tr-TR')}₺</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <span class="order-total">Toplam: ${order.total.toLocaleString('tr-TR')}₺</span>
            </div>
        </div>
    `).join('');
}

// Filtreleme
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            filterAndSortProducts();
        });
    });
}

// Arama
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(searchTerm) || 
                p.description.toLowerCase().includes(searchTerm)
            );
            displayProducts(filtered);
        });
    }
}

// Sıralama
function sortProducts(sortType) {
    currentSort = sortType;
    filterAndSortProducts();
}

// Filtreleme ve sıralama
function filterAndSortProducts() {
    let filtered = [...products];
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    switch(currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    displayProducts(filtered);
}

// Scroll efektleri
function initializeScrollEffects() {
    const scrollToTop = document.querySelector('.scroll-to-top');
    
    window.addEventListener('scroll', function() {
        if (scrollToTop) {
            if (window.scrollY > 300) {
                scrollToTop.classList.add('visible');
            } else {
                scrollToTop.classList.remove('visible');
            }
        }
    });
}

// Toast bildirimi
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = 'toast show toast-' + type;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Mobil menü
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('show');
    }
}

// Kullanıcı menüsü
function showUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Kullanıcı adını göster ve menü durumunu güncelle
function updateUsernameDisplay() {
    const usernameDisplay = document.getElementById('username-display');
    const loggedInMenu = document.getElementById('loggedInMenu');
    const loggedOutMenu = document.getElementById('loggedOutMenu');
    const loggedUser = localStorage.getItem('loggedUser');
    
    if (usernameDisplay && loggedInMenu && loggedOutMenu) {
        if (loggedUser && loggedUser !== 'admin') {
            usernameDisplay.textContent = loggedUser;
            loggedInMenu.style.display = 'block';
            loggedOutMenu.style.display = 'none';
        } else {
            usernameDisplay.textContent = 'Misafir';
            loggedInMenu.style.display = 'none';
            loggedOutMenu.style.display = 'block';
        }
    }
}

// Tema değiştirme
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');

    document.querySelectorAll('.theme-btn i').forEach(icon => {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    });
}

function loadTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.querySelectorAll('.theme-btn i').forEach(icon => {
            icon.className = 'fas fa-sun';
        });
    }
}

// Kayıt olma - geliştirilmiş validasyon
function register() {
    const user = document.getElementById('registerUser').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const pass = document.getElementById('registerPass').value;
    const passConfirm = document.getElementById('registerPassConfirm').value;
    
    if (!user || !email || !pass || !passConfirm) {
        showToast('Tüm alanları doldurun!', 'error');
        return;
    }

    if (user.length < 3) {
        showToast('Kullanıcı adı en az 3 karakter olmalıdır!', 'error');
        return;
    }

    if (pass.length < 6) {
        showToast('Şifre en az 6 karakter olmalıdır!', 'error');
        return;
    }

    if (pass !== passConfirm) {
        showToast('Şifreler eşleşmiyor!', 'error');
        return;
    }

    // Email formatı kontrolü
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Geçerli bir e-posta adresi girin!', 'error');
        return;
    }
    
    if (users.find(u => u.user === user)) {
        showToast('Bu kullanıcı adı zaten alınmış!', 'error');
        return;
    }

    if (users.find(u => u.email === email)) {
        showToast('Bu e-posta adresi zaten kayıtlı!', 'error');
        return;
    }
    
    users.push({ user, email, pass });
    localStorage.setItem('users', JSON.stringify(users));
    showToast('Kayıt başarılı! Giriş yapabilirsiniz.', 'success');
    setTimeout(() => {
        window.location = 'login.html';
    }, 1500);
}

// Giriş yapma - geliştirilmiş
function login() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value;
    
    if (!user || !pass) {
        showToast('Kullanıcı adı ve şifre gereklidir!', 'error');
        return;
    }
    
    const foundUser = users.find(u => u.user === user && u.pass === pass);
    
    if (foundUser) {
        localStorage.setItem('loggedUser', user);
        showToast('Giriş başarılı! Yönlendiriliyorsunuz...', 'success');
        setTimeout(() => {
            window.location = 'index.html';
        }, 1000);
    } else {
        showToast('Kullanıcı adı veya şifre yanlış!', 'error');
    }
}

// Çıkış - iyileştirilmiş
function logout() {
    if (confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
        localStorage.removeItem('loggedUser');
        showToast('Çıkış yapıldı', 'info');
        setTimeout(() => {
            window.location = 'login.html';
        }, 1000);
    }
}

// Admin girişi
function adminLogin() {
    const user = document.getElementById('adminUser').value;
    const pass = document.getElementById('adminPass').value;
    
    if (user === 'admin' && pass === 'admin123') {
        localStorage.setItem('loggedUser', 'admin');
        showToast('Admin girişi başarılı!', 'success');
        setTimeout(() => {
            window.location = 'admin-panel.html';
        }, 1000);
    } else {
        showToast('Admin bilgileri yanlış!', 'error');
    }
}

// Admin: Ürün ekleme
function addProduct() {
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const category = document.getElementById('productCategory').value;
    const image = document.getElementById('productImage').value;
    const desc = document.getElementById('productDesc').value;

    if (!name || !price || !category || !image || !desc) {
        showToast('Tüm alanları doldurun!', 'error');
        return;
    }

    products.push({
        id: Date.now(),
        name,
        price,
        category,
        image,
        description: desc,
        stock: 100
    });
    
    localStorage.setItem('products', JSON.stringify(products));
    showToast('Ürün başarıyla eklendi!', 'success');
    
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productImage').value = '';
    document.getElementById('productDesc').value = '';
    
    showAdminProducts();
    updateAdminStats();
}

// Admin: Ürünleri göster
function showAdminProducts() {
    const container = document.getElementById('admin-products');
    if (!container) return;
    
    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-description">${p.description}</p>
                <p class="product-price">${p.price.toLocaleString('tr-TR')}₺</p>
                <p class="product-category"><i class="fas fa-tag"></i> ${p.category}</p>
                <p class="product-stock"><i class="fas fa-box"></i> Stok: ${p.stock || 0}</p>
                <button class="delete-btn" onclick="deleteProduct(${p.id})">
                    <i class="fas fa-trash"></i> Sil
                </button>
            </div>
        </div>
    `).join('');
}

// Admin: Ürün silme
function deleteProduct(productId) {
    if (confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        showToast('Ürün silindi!', 'success');
        showAdminProducts();
        updateAdminStats();
    }
}

// Admin: Siparişleri göster
function showAdminOrders() {
    const container = document.getElementById('admin-orders');
    if (!container) return;

    if (!orders.length) {
        container.innerHTML = '<p class="no-data"><i class="fas fa-inbox"></i><br>Henüz sipariş yok</p>';
        return;
    }

    const sortedOrders = [...orders].reverse();
    container.innerHTML = sortedOrders.map(order => `
        <div class="admin-order-card">
            <div class="order-header">
                <div>
                    <h4>Sipariş #${order.id}</h4>
                    <p>Kullanıcı: ${order.user}</p>
                    <p>${new Date(order.date).toLocaleDateString('tr-TR')}</p>
                </div>
                <span class="order-status">${order.status}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `<p>• ${item.name} (${item.quantity}x)</p>`).join('')}
            </div>
            <div class="order-footer">
                <span class="order-total">${order.total.toLocaleString('tr-TR')}₺</span>
            </div>
        </div>
    `).join('');
}

// Admin: Kullanıcıları göster
function showAdminUsers() {
    const container = document.getElementById('admin-users');
    if (!container) return;

    if (users.length === 0) {
        container.innerHTML = '<p class="no-data"><i class="fas fa-inbox"></i><br>Henüz kullanıcı yok</p>';
        return;
    }

    container.innerHTML = users.map(user => `
        <div class="admin-user-card">
            <i class="fas fa-user-circle"></i>
            <div>
                <h4>${user.user}</h4>
                <p>${user.email}</p>
            </div>
        </div>
    `).join('');
}

// Admin: İstatistikleri güncelle
function updateAdminStats() {
    const totalProducts = document.getElementById('total-products');
    const totalOrders = document.getElementById('total-orders');
    const totalUsers = document.getElementById('total-users');
    const totalRevenue = document.getElementById('total-revenue');

    if (totalProducts) totalProducts.textContent = products.length;
    if (totalOrders) totalOrders.textContent = orders.length;
    if (totalUsers) totalUsers.textContent = users.length;
    if (totalRevenue) {
        const revenue = orders.reduce((sum, order) => sum + order.total, 0);
        totalRevenue.textContent = revenue.toLocaleString('tr-TR') + '₺';
    }
}

// Admin: Tab değiştirme
function showTab(tabName, trigger) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

    const currentTab = document.getElementById(`${tabName}-tab`);
    if (currentTab) currentTab.classList.add('active');
    if (trigger) trigger.classList.add('active');
}

// Profil verilerini yükleme
function loadProfileData() {
    const loggedUser = localStorage.getItem('loggedUser');
    const user = users.find(u => u.user === loggedUser);

    if (user) {
        document.getElementById('profile-username').textContent = user.user;
        document.getElementById('profile-email').textContent = user.email;
    }

    const userOrders = orders.filter(o => o.user === loggedUser);
    const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);

    document.getElementById('user-total-orders').textContent = userOrders.length;
    document.getElementById('user-total-spent').textContent = totalSpent.toLocaleString('tr-TR') + '₺';

    const recentOrders = document.getElementById('recent-orders');
    if (userOrders.length === 0) {
        recentOrders.innerHTML = '<p class="no-data">Henüz sipariş yok</p>';
    } else {
        recentOrders.innerHTML = userOrders.slice(0, 3).map(order => `
            <div class="recent-order">
                <div>
                    <h4>Sipariş #${order.id}</h4>
                    <p>${new Date(order.date).toLocaleDateString('tr-TR')}</p>
                </div>
                <span class="order-total">${order.total.toLocaleString('tr-TR')}₺</span>
            </div>
        `).join('');
    }
}

// Profil düzenleme
function editProfile() {
    showToast('Profil düzenleme özelliği yakında eklenecek!', 'info');
}

// Dışarı tıklayınca menüyü kapat
document.addEventListener('click', function(e) {
    const userDropdown = document.getElementById('userDropdown');
    const userBtn = document.querySelector('.user-btn');

    if (!userDropdown || !userBtn) return;
    if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove('show');
    }
});
