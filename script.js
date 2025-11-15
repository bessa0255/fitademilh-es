// ===== DADOS DE PRODUTOS =====
const products = [];

// ===== ESTADO DA APLICAÇÃO =====
let currentUser = null;
let cart = [];
let allProducts = [...products];
let filteredProducts = [...products];
let currentTheme = localStorage.getItem('theme') || 'light';

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadTheme();
    checkLogin();
});

function initializeApp() {
    // Configurar event listeners de autenticação
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

// ===== AUTENTICAÇÃO =====
function switchTab(tab) {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (tab === 'register') {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    } else {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    }
}

function handleRegister(e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validações
    if (!fullName.trim()) {
        alert('Por favor, insira seu nome completo');
        return;
    }

    if (!email.includes('@')) {
        alert('Por favor, insira um email válido');
        return;
    }

    if (!phone.trim() || phone.length < 10) {
        alert('Por favor, insira um telefone válido');
        return;
    }

    if (password.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres');
        return;
    }

    if (password !== confirmPassword) {
        alert('As senhas não correspondem');
        return;
    }

    // Criar usuário
    const user = {
        name: fullName,
        email: email,
        phone: phone,
        password: password
    };

    // Salvar no localStorage
    localStorage.setItem('user', JSON.stringify(user));
    
    alert('Cadastro realizado com sucesso! Por favor, faça login.');
    
    // Limpar formulário e voltar para login
    document.getElementById('registerForm').reset();
    switchTab('login');
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Buscar usuário no localStorage
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
        alert('Usuário não encontrado. Por favor, faça cadastro primeiro.');
        return;
    }

    if (user.email !== email) {
        alert('Email incorreto');
        return;
    }

    if (user.password !== password) {
        alert('Senha incorreta');
        return;
    }

    // Login bem-sucedido
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    loginSuccess();
}

function loginSuccess() {
    // Esconder modal de autenticação
    document.getElementById('authModal').classList.remove('active');
    
    // Mostrar aplicação principal
    document.getElementById('mainApp').classList.remove('hidden');
    
    // Atualizar dados do usuário
    updateUserDisplay();
    
    // Carregar carrinho
    loadCart();
    
    // Exibir produtos
    renderProducts(filteredProducts);
    
    // Limpar formulários
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
}

function checkLogin() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loginSuccess();
    }
}

function logout() {
    if (confirm('Tem certeza que deseja sair?')) {
        currentUser = null;
        cart = [];
        localStorage.removeItem('currentUser');
        localStorage.removeItem('cart');
        
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('authModal').classList.add('active');
        document.getElementById('loginForm').reset();
        document.getElementById('registerForm').reset();
        
        // Voltar para aba de cadastro
        document.getElementById('registerForm').classList.add('active');
        document.getElementById('loginForm').classList.remove('active');
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns[0].classList.add('active');
        tabBtns[1].classList.remove('active');
    }
}

// ===== PRODUTOS =====
function renderProducts(productsToRender) {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';

    // Criar 12 caixas vazias
    for (let i = 0; i < 12; i++) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-empty"></div>
            <div class="product-info-empty">
                <div class="skeleton-line"></div>
                <div class="skeleton-line short"></div>
            </div>
        `;
        container.appendChild(card);
    }
}

function showAllProducts() {
    filteredProducts = [...allProducts];
    renderProducts(filteredProducts);
    closeAllSubmenus();
}

function filterByCategory(category) {
    filteredProducts = allProducts.filter(p => p.category === category);
    renderProducts(filteredProducts);
    closeAllSubmenus();
}

function filterByDiscount(minDiscount) {
    filteredProducts = allProducts.filter(p => p.discount >= minDiscount);
    renderProducts(filteredProducts);
    closeAllSubmenus();
}

function applyFilters() {
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || 10000;
    const type = document.getElementById('productType').value;

    filteredProducts = allProducts.filter(product => {
        const discountedPrice = product.price * (1 - product.discount / 100);
        return discountedPrice >= minPrice && 
               discountedPrice <= maxPrice && 
               (type === '' || product.category === type);
    });

    renderProducts(filteredProducts);
    closeAllSubmenus();
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm.trim()) {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filteredProducts);
}

// ===== CARRINHO =====
function addToCart(productId) {
    // Função desativada - sem produtos
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartItemsDiv.innerHTML = '';

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; padding: 20px; color: var(--text-light);">Carrinho vazio</p>';
        cartTotal.textContent = 'R$ 0.00';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        const itemTotal = discountedPrice * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R$ ${discountedPrice.toFixed(2)}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
        `;
        cartItemsDiv.appendChild(cartItem);
    });

    cartTotal.textContent = `R$ ${total.toFixed(2)}`;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const configSidebar = document.getElementById('configSidebar');
    
    sidebar.classList.toggle('hidden');
    configSidebar.classList.add('hidden');
}

function checkout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio');
        return;
    }

    const total = cart.reduce((sum, item) => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        return sum + (discountedPrice * item.quantity);
    }, 0);

    alert(`Compra finalizada com sucesso!\nTotal: R$ ${total.toFixed(2)}\n\nObrigado por comprar na Fita de Milhões!`);
    
    cart = [];
    saveCart();
    updateCartUI();
    document.getElementById('cartSidebar').classList.add('hidden');
}

// ===== CONFIGURAÇÕES =====
function toggleConfig() {
    const sidebar = document.getElementById('configSidebar');
    const cartSidebar = document.getElementById('cartSidebar');
    
    sidebar.classList.toggle('hidden');
    cartSidebar.classList.add('hidden');
}

function updateUserDisplay() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userEmail').textContent = currentUser.email;
    }
}

function editUsername() {
    const newName = prompt('Digite seu novo nome:', currentUser.name);
    
    if (newName && newName.trim()) {
        currentUser.name = newName.trim();
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserDisplay();
        alert('Nome atualizado com sucesso!');
    }
}

function changeTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    loadTheme();
}

function loadTheme() {
    const body = document.body;
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
    } else {
        body.classList.remove('dark-theme');
    }
}

// ===== MENU =====
function toggleSubmenu(menuId) {
    const menu = document.getElementById(menuId);
    const allSubmenus = document.querySelectorAll('.submenu');
    
    allSubmenus.forEach(submenu => {
        if (submenu.id !== menuId) {
            submenu.classList.add('hidden');
        }
    });

    menu.classList.toggle('hidden');
}

function closeAllSubmenus() {
    const allSubmenus = document.querySelectorAll('.submenu');
    allSubmenus.forEach(submenu => {
        submenu.classList.add('hidden');
    });
}

// Fechar submenus ao clicar em outro lugar
document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-item')) {
        closeAllSubmenus();
    }
});

// Permitir busca ao pressionar Enter
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});
