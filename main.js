// 菜单数据
const menuItems = [
    {
        id: 1,
        name: '经典汉堡',
        price: 28.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'
    },
    {
        id: 2,
        name: '芝士披萨',
        price: 35.00,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
    },
    {
        id: 3,
        name: '意大利面',
        price: 25.00,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop'
    },
    {
        id: 4,
        name: '炸鸡套餐',
        price: 32.00,
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop'
    },
    {
        id: 5,
        name: '沙拉拼盘',
        price: 22.00,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
    },
    {
        id: 6,
        name: '咖啡饮品',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop'
    }
];

// 购物车数据
let cart = [];

// DOM 元素
const menuContainer = document.getElementById('menuContainer');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalPrice = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

// 初始化应用
function init() {
    renderMenu();
    setupEventListeners();
}

// 渲染菜单
function renderMenu() {
    menuContainer.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card';
        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-card-image">
            <div class="menu-card-content">
                <h3 class="menu-card-name">${item.name}</h3>
                <p class="menu-card-price">¥${item.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" data-id="${item.id}">加入购物车</button>
            </div>
        `;
        menuContainer.appendChild(menuCard);
    });
}

// 设置事件监听器
function setupEventListeners() {
    // 加入购物车按钮
    menuContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const itemId = parseInt(e.target.dataset.id);
            addToCart(itemId);
        }
    });

    // 打开购物车
    cartIcon.addEventListener('click', () => {
        openCartModal();
    });

    // 关闭购物车
    closeCart.addEventListener('click', () => {
        closeCartModal();
    });

    // 点击遮罩层关闭购物车
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });

    // 购物车项目操作
    cartItems.addEventListener('click', (e) => {
        const itemId = parseInt(e.target.dataset.id);
        
        if (e.target.classList.contains('quantity-btn')) {
            if (e.target.classList.contains('increase')) {
                updateQuantity(itemId, 1);
            } else if (e.target.classList.contains('decrease')) {
                updateQuantity(itemId, -1);
            }
        }
    });

    // 结算按钮
    checkoutBtn.addEventListener('click', () => {
        checkout();
    });
}

// 添加到购物车
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCartUI();
    showNotification(`${item.name} 已加入购物车`);
}

// 更新数量
function updateQuantity(itemId, change) {
    const itemIndex = cart.findIndex(i => i.id === itemId);
    if (itemIndex === -1) return;

    cart[itemIndex].quantity += change;

    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
    }

    updateCartUI();
}

// 更新购物车UI
function updateCartUI() {
    // 更新购物车数量
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // 更新购物车列表
    renderCartItems();

    // 更新总价
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `¥${total.toFixed(2)}`;
}

// 渲染购物车项目
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>购物车是空的</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">¥${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// 打开购物车弹窗
function openCartModal() {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 关闭购物车弹窗
function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// 结算
function checkout() {
    if (cart.length === 0) {
        showNotification('购物车是空的，请先添加商品');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showNotification(`结算成功！共 ${itemCount} 件商品，总计 ¥${total.toFixed(2)}`);
    
    // 清空购物车
    cart = [];
    updateCartUI();
    closeCartModal();
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 0.95rem;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 显示通知
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    // 3秒后隐藏
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
