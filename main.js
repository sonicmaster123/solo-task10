// 菜单数据
const menuItems = [
    {
        id: 1,
        name: '经典汉堡',
        price: 28.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        category: '单品'
    },
    {
        id: 2,
        name: '芝士披萨',
        price: 35.00,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
        category: '单品'
    },
    {
        id: 3,
        name: '意大利面',
        price: 25.00,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop',
        category: '单品'
    },
    {
        id: 4,
        name: '炸鸡套餐',
        price: 32.00,
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop',
        category: '单品'
    },
    {
        id: 5,
        name: '沙拉拼盘',
        price: 22.00,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
        category: '单品'
    },
    {
        id: 6,
        name: '咖啡饮品',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
        category: '单品'
    }
];

// 固定套餐数据
const fixedCombos = [
    {
        id: 101,
        name: '套餐A',
        price: 25.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        description: '经典汉堡+中可+薯条',
        items: [
            { id: 1, name: '经典汉堡', price: 28.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
            { id: 7, name: '中可', price: 8.00, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
            { id: 8, name: '薯条', price: 10.00, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop' }
        ],
        category: '固定套餐'
    },
    {
        id: 102,
        name: '套餐B',
        price: 32.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        description: '鸡腿堡+中可+鸡块',
        items: [
            { id: 9, name: '鸡腿堡', price: 25.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
            { id: 7, name: '中可', price: 8.00, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
            { id: 10, name: '鸡块', price: 12.00, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop' }
        ],
        category: '固定套餐'
    }
];

// 自选套餐选项
const customComboOptions = {
    main: [
        { id: 1, name: '汉堡', price: 28.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
        { id: 9, name: '鸡腿堡', price: 25.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
        { id: 11, name: '鱼堡', price: 26.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' }
    ],
    snack: [
        { id: 8, name: '薯条', price: 10.00, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop' },
        { id: 10, name: '鸡块', price: 12.00, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop' },
        { id: 12, name: '洋葱圈', price: 9.00, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop' }
    ],
    drink: [
        { id: 7, name: '可乐', price: 8.00, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
        { id: 13, name: '雪碧', price: 8.00, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
        { id: 14, name: '芬达', price: 8.00, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' }
    ]
};

// 自选套餐组合价
const customComboPrice = 28.00;

// 购物车数据
let cart = [];

// 自选套餐当前选择
let customComboSelection = {
    main: null,
    snack: null,
    drink: null
};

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
    
    // 渲染单品分类标题
    const singleItemTitle = document.createElement('div');
    singleItemTitle.className = 'category-title';
    singleItemTitle.textContent = '单品';
    menuContainer.appendChild(singleItemTitle);
    
    // 创建单品网格容器
    const singleItemsGrid = document.createElement('div');
    singleItemsGrid.className = 'menu-cards-grid';
    
    // 渲染单品
    menuItems.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card';
        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-card-image">
            <div class="menu-card-content">
                <h3 class="menu-card-name">${item.name}</h3>
                <p class="menu-card-price">¥${item.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" data-id="${item.id}" data-type="single">加入购物车</button>
            </div>
        `;
        singleItemsGrid.appendChild(menuCard);
    });
    
    menuContainer.appendChild(singleItemsGrid);
    
    // 渲染固定套餐分类标题
    const fixedComboTitle = document.createElement('div');
    fixedComboTitle.className = 'category-title';
    fixedComboTitle.textContent = '超值套餐';
    menuContainer.appendChild(fixedComboTitle);
    
    // 创建固定套餐网格容器
    const fixedCombosGrid = document.createElement('div');
    fixedCombosGrid.className = 'menu-cards-grid';
    
    // 渲染固定套餐
    fixedCombos.forEach(combo => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card combo-card';
        menuCard.innerHTML = `
            <div class="combo-badge">套餐</div>
            <img src="${combo.image}" alt="${combo.name}" class="menu-card-image">
            <div class="menu-card-content">
                <h3 class="menu-card-name">${combo.name}</h3>
                <p class="combo-description">${combo.description}</p>
                <p class="menu-card-price">¥${combo.price.toFixed(2)}</p>
                <button class="add-to-cart-btn combo-btn" data-id="${combo.id}" data-type="fixed-combo">加购</button>
            </div>
        `;
        fixedCombosGrid.appendChild(menuCard);
    });
    
    menuContainer.appendChild(fixedCombosGrid);
    
    // 渲染自选套餐分类标题
    const customComboTitle = document.createElement('div');
    customComboTitle.className = 'category-title';
    customComboTitle.textContent = '自选套餐';
    menuContainer.appendChild(customComboTitle);
    
    // 渲染自选套餐卡片
    const customComboCard = document.createElement('div');
    customComboCard.className = 'menu-card custom-combo-card';
    customComboCard.innerHTML = `
        <div class="combo-badge">自选</div>
        <div class="custom-combo-header">
            <h3 class="menu-card-name">自选套餐</h3>
            <p class="combo-price">组合价 ¥${customComboPrice.toFixed(2)}</p>
        </div>
        
        <div class="combo-section">
            <h4 class="combo-section-title">主食</h4>
            <div class="combo-options" id="main-options">
                ${customComboOptions.main.map(item => `
                    <div class="combo-option" data-type="main" data-id="${item.id}">
                        <span class="option-name">${item.name}</span>
                        <span class="option-price">¥${item.price.toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="combo-section">
            <h4 class="combo-section-title">小食</h4>
            <div class="combo-options" id="snack-options">
                ${customComboOptions.snack.map(item => `
                    <div class="combo-option" data-type="snack" data-id="${item.id}">
                        <span class="option-name">${item.name}</span>
                        <span class="option-price">¥${item.price.toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="combo-section">
            <h4 class="combo-section-title">饮料</h4>
            <div class="combo-options" id="drink-options">
                ${customComboOptions.drink.map(item => `
                    <div class="combo-option" data-type="drink" data-id="${item.id}">
                        <span class="option-name">${item.name}</span>
                        <span class="option-price">¥${item.price.toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="custom-combo-footer">
            <button class="add-to-cart-btn custom-combo-btn" id="custom-combo-btn" disabled>加入购物车</button>
        </div>
    `;
    menuContainer.appendChild(customComboCard);
}

// 设置事件监听器
function setupEventListeners() {
    // 加入购物车按钮
    menuContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const itemId = parseInt(e.target.dataset.id);
            const itemType = e.target.dataset.type;
            
            if (itemType === 'single') {
                addToCart(itemId);
            } else if (itemType === 'fixed-combo') {
                addFixedComboToCart(itemId);
            }
        }
        
        // 自选套餐选项点击
        if (e.target.closest('.combo-option')) {
            const option = e.target.closest('.combo-option');
            const type = option.dataset.type;
            const id = parseInt(option.dataset.id);
            
            selectCustomComboOption(type, id);
        }
    });
    
    // 自选套餐加入购物车按钮
    menuContainer.addEventListener('click', (e) => {
        if (e.target.id === 'custom-combo-btn' && !e.target.disabled) {
            addCustomComboToCart();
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
        const cartItemId = e.target.dataset.cartItemId;
        
        if (e.target.classList.contains('quantity-btn')) {
            if (e.target.classList.contains('increase')) {
                updateQuantity(cartItemId, 1);
            } else if (e.target.classList.contains('decrease')) {
                updateQuantity(cartItemId, -1);
            }
        }
        
        // 拆分套餐商品
        if (e.target.classList.contains('split-btn')) {
            splitComboItem(cartItemId);
        }
    });

    // 结算按钮
    checkoutBtn.addEventListener('click', () => {
        checkout();
    });
}

// 添加单品到购物车
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId && !i.isComboItem);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1,
            cartItemId: generateCartItemId(),
            isComboItem: false
        });
    }

    updateCartUI();
    showNotification(`${item.name} 已加入购物车`);
}

// 添加固定套餐到购物车
function addFixedComboToCart(comboId) {
    const combo = fixedCombos.find(c => c.id === comboId);
    if (!combo) return;
    
    // 生成套餐组ID
    const comboGroupId = generateComboGroupId();
    
    // 计算套餐优惠后的单价
    const totalOriginalPrice = combo.items.reduce((sum, item) => sum + item.price, 0);
    const discountRatio = combo.price / totalOriginalPrice;
    
    // 将套餐内每个商品加入购物车，标记为套餐商品
    combo.items.forEach(item => {
        cart.push({
            ...item,
            quantity: 1,
            cartItemId: generateCartItemId(),
            isComboItem: true,
            comboGroupId: comboGroupId,
            comboName: combo.name,
            originalPrice: item.price,
            price: parseFloat((item.price * discountRatio).toFixed(2))
        });
    });

    updateCartUI();
    showNotification(`${combo.name} 已加入购物车`);
}

// 选择自选套餐选项
function selectCustomComboOption(type, id) {
    // 更新选择
    customComboSelection[type] = id;
    
    // 更新UI显示选中状态
    const options = document.querySelectorAll(`.combo-option[data-type="${type}"]`);
    options.forEach(option => {
        option.classList.remove('selected');
        if (parseInt(option.dataset.id) === id) {
            option.classList.add('selected');
        }
    });
    
    // 检查是否所有选项都已选择
    const allSelected = customComboSelection.main && 
                        customComboSelection.snack && 
                        customComboSelection.drink;
    
    // 更新按钮状态
    const customComboBtn = document.getElementById('custom-combo-btn');
    if (customComboBtn) {
        customComboBtn.disabled = !allSelected;
    }
}

// 添加自选套餐到购物车
function addCustomComboToCart() {
    // 检查是否所有选项都已选择
    if (!customComboSelection.main || 
        !customComboSelection.snack || 
        !customComboSelection.drink) {
        showNotification('请先选择主食、小食和饮料');
        return;
    }
    
    // 获取选中的商品
    const mainItem = customComboOptions.main.find(i => i.id === customComboSelection.main);
    const snackItem = customComboOptions.snack.find(i => i.id === customComboSelection.snack);
    const drinkItem = customComboOptions.drink.find(i => i.id === customComboSelection.drink);
    
    const comboItems = [mainItem, snackItem, drinkItem];
    
    // 生成套餐组ID
    const comboGroupId = generateComboGroupId();
    
    // 计算套餐优惠后的单价
    const totalOriginalPrice = comboItems.reduce((sum, item) => sum + item.price, 0);
    const discountRatio = customComboPrice / totalOriginalPrice;
    
    // 将套餐内每个商品加入购物车，标记为套餐商品
    comboItems.forEach(item => {
        cart.push({
            ...item,
            quantity: 1,
            cartItemId: generateCartItemId(),
            isComboItem: true,
            comboGroupId: comboGroupId,
            comboName: '自选套餐',
            originalPrice: item.price,
            price: parseFloat((item.price * discountRatio).toFixed(2))
        });
    });
    
    // 重置选择
    customComboSelection = {
        main: null,
        snack: null,
        drink: null
    };
    
    // 重置UI选中状态
    document.querySelectorAll('.combo-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // 重置按钮状态
    const customComboBtn = document.getElementById('custom-combo-btn');
    if (customComboBtn) {
        customComboBtn.disabled = true;
    }

    updateCartUI();
    showNotification('自选套餐已加入购物车');
}

// 拆分套餐商品
function splitComboItem(cartItemId) {
    const itemIndex = cart.findIndex(i => i.cartItemId === cartItemId);
    if (itemIndex === -1) return;
    
    const item = cart[itemIndex];
    
    if (!item.isComboItem) return;
    
    // 获取同一套餐组的所有商品
    const comboGroupItems = cart.filter(i => i.comboGroupId === item.comboGroupId);
    
    // 恢复原价
    comboGroupItems.forEach(comboItem => {
        comboItem.isComboItem = false;
        comboItem.price = comboItem.originalPrice;
        delete comboItem.comboGroupId;
        delete comboItem.comboName;
        delete comboItem.originalPrice;
    });
    
    updateCartUI();
    showNotification('套餐已拆分为单品');
}

// 更新数量
function updateQuantity(cartItemId, change) {
    const itemIndex = cart.findIndex(i => i.cartItemId === cartItemId);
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
    
    // 按套餐组分组
    const groupedItems = {};
    const singleItems = [];
    
    cart.forEach(item => {
        if (item.isComboItem && item.comboGroupId) {
            if (!groupedItems[item.comboGroupId]) {
                groupedItems[item.comboGroupId] = {
                    comboName: item.comboName,
                    items: []
                };
            }
            groupedItems[item.comboGroupId].items.push(item);
        } else {
            singleItems.push(item);
        }
    });
    
    // 渲染套餐组
    for (const groupId in groupedItems) {
        const group = groupedItems[groupId];
        
        // 套餐组标题
        const groupHeader = document.createElement('div');
        groupHeader.className = 'combo-group-header';
        groupHeader.innerHTML = `
            <span class="combo-group-name">【套餐】${group.comboName}</span>
            <button class="split-btn" data-cart-item-id="${group.items[0].cartItemId}">拆分</button>
        `;
        cartItems.appendChild(groupHeader);
        
        // 套餐内商品
        group.items.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item combo-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">
                        <span class="original-price">¥${item.originalPrice.toFixed(2)}</span>
                        ¥${item.price.toFixed(2)}
                    </p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-cart-item-id="${item.cartItemId}">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn increase" data-cart-item-id="${item.cartItemId}">+</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    // 渲染单品
    singleItems.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">¥${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-cart-item-id="${item.cartItemId}">-</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn increase" data-cart-item-id="${item.cartItemId}">+</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// 生成购物车项目唯一ID
function generateCartItemId() {
    return 'cart_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// 生成套餐组唯一ID
function generateComboGroupId() {
    return 'combo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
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
