// Данные товаров
const products = [
    {
        id: 1,
        name: 'Ноутбук',
        price: 45990,
        description: 'Мощный ноутбук для работы и развлечений',
        icon: '💻'
    },
    {
        id: 2,
        name: 'Смартфон',
        price: 29990,
        description: 'Современный смартфон с отличной камерой',
        icon: '📱'
    },
    {
        id: 3,
        name: 'Наушники',
        price: 8990,
        description: 'Беспроводные наушники с шумоподавлением',
        icon: '🎧'
    },
    {
        id: 4,
        name: 'Планшет',
        price: 35990,
        description: 'Планшет с большим экраном',
        icon: '📲'
    },
    {
        id: 5,
        name: 'Умные часы',
        price: 15990,
        description: 'Умные часы с фитнес-трекером',
        icon: '⌚'
    },
    {
        id: 6,
        name: 'Клавиатура',
        price: 4990,
        description: 'Механическая игровая клавиатура',
        icon: '⌨️'
    },
    {
        id: 7,
        name: 'Мышь',
        price: 2990,
        description: 'Эргономичная беспроводная мышь',
        icon: '🖱️'
    },
    {
        id: 8,
        name: 'Монитор',
        price: 25990,
        description: '27" Full HD монитор',
        icon: '🖥️'
    },
    {
        id: 9,
        name: 'Камера',
        price: 55990,
        description: 'Цифровая зеркальная камера',
        icon: '📷'
    }
];

// Корзина
let cart = [];

// Загрузка корзины из localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Сохранение корзины в localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Отображение товаров
function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price.toLocaleString()} ₽</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Добавить в корзину
            </button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Добавление товара в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification('Товар добавлен в корзину');
}

// Обновление счетчика корзины
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Показать/скрыть корзину
function toggleCart() {
    const modal = document.getElementById('cartModal');
    if (modal.style.display === 'block') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'block';
        displayCart();
    }
}

// Отображение корзины
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
        totalPrice.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.icon} ${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Удалить</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    totalPrice.textContent = total.toLocaleString();
}

// Обновление количества товара
function updateQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        saveCart();
        updateCartCount();
        displayCart();
    }
}

// Удаление товара из корзины
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCart();
}

// Оформление заказа
function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsList = cart.map(item => `${item.name} x ${item.quantity}`).join('\n');

    alert(`Спасибо за заказ!\n\nВаши товары:\n${itemsList}\n\nИтого: ${total.toLocaleString()} ₽\n\nМы свяжемся с вами для подтверждения.`);

    cart = [];
    saveCart();
    updateCartCount();
    toggleCart();
}

// Уведомление
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Добавление анимаций
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Закрытие модального окна при клике вне его
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    displayProducts();
});
