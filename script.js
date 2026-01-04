// ===== Shopping Cart Functionality =====
let cart = [];

// Update cart count display on all pages
function updateCartDisplay() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}

// Initialize cart from localStorage
function initializeCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.title === item.title);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    saveCart();
    updateCartDisplay();
}

// Remove item from cart
function removeFromCart(title) {
    cart = cart.filter(item => item.title !== title);
    saveCart();
    updateCartDisplay();
    renderCartItems();
}

// Add to cart functionality
function setupCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const title = productCard.querySelector('h3').textContent;
            const price = parseFloat(productCard.querySelector('.price').textContent.replace('KSh ', '').replace(',', ''));
            const description = productCard.querySelector('.product-description').textContent;
            const image = productCard.querySelector('img').src;
            
            const item = { title, price, description, image };
            addToCart(item);
            
            // Visual feedback
            this.textContent = 'Added! ✓';
            this.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.backgroundColor = '';
            }, 1500);
        });
    });
}

// ===== Theme Toggle Functionality =====
function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        // Update icon
        if (document.body.classList.contains('dark-mode')) {
            this.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            this.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
}

// ===== Dynamic Greeting and Date =====
function setupGreeting() {
    const greetingElement = document.getElementById('greeting');
    const dateElement = document.getElementById('current-date');
    
    if (greetingElement && dateElement) {
        const now = new Date();
        const hour = now.getHours();
        let greeting;
        
        if (hour < 12) {
            greeting = 'Good morning';
        } else if (hour < 18) {
            greeting = 'Good afternoon';
        } else {
            greeting = 'Good evening';
        }
        
        greetingElement.textContent = `${greeting}! Welcome to BookHaven`;
        
        // Format date
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const formattedDate = now.toLocaleDateString('en-US', options);
        dateElement.textContent = `Today is ${formattedDate}`;
    }
}

// ===== Form Validation =====
function setupFormValidation() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const messageError = document.getElementById('message-error');
        
        // Real-time email validation
        emailInput.addEventListener('input', function() {
            if (this.value && !this.value.includes('@')) {
                emailError.textContent = 'Email must contain @';
                this.style.borderColor = '#e74c3c';
            } else {
                emailError.textContent = '';
                this.style.borderColor = '';
            }
        });
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Clear previous errors
            nameError.textContent = '';
            emailError.textContent = '';
            messageError.textContent = '';
            
            // Validate name
            if (!nameInput.value.trim()) {
                nameError.textContent = 'Name is required';
                nameInput.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                nameInput.style.borderColor = '';
            }
            
            // Validate email
            if (!emailInput.value.trim()) {
                emailError.textContent = 'Email is required';
                emailInput.style.borderColor = '#e74c3c';
                isValid = false;
            } else if (!emailInput.value.includes('@')) {
                emailError.textContent = 'Email must contain @';
                emailInput.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                emailInput.style.borderColor = '';
            }
            
            // Validate message
            if (!messageInput.value.trim()) {
                messageError.textContent = 'Message is required';
                messageInput.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                messageInput.style.borderColor = '';
            }
            
            // If form is valid, show success message
            if (isValid) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
}

// ===== Cart Modal Functionality =====
function setupCartModal() {
    const cartModal = document.getElementById('cart-modal');
    const cartButtons = document.querySelectorAll('.cart');
    const closeModal = document.querySelector('.close-modal');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    // Open cart modal when cart is clicked
    cartButtons.forEach(button => {
        button.addEventListener('click', function() {
            renderCartItems();
            cartModal.classList.add('active');
        });
    });
    
    // Close modal when X is clicked
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            cartModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                alert('Thank you for your order! This is a demo, so no actual purchase will be made.');
                cart = [];
                saveCart();
                updateCartDisplay();
                renderCartItems();
            }
        });
    }
}

// Render cart items in modal
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <p style="font-size: 0.9rem;">Add some books to get started!</p>
            </div>
        `;
        cartTotalElement.textContent = 'KSh 0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <p>${item.description.substring(0, 60)}...</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease" data-title="${item.title}">−</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn increase" data-title="${item.title}">+</button>
                    </div>
                </div>
                <div class="cart-item-price">KSh ${itemTotal.toLocaleString()}</div>
                <button class="remove-item" data-title="${item.title}">Remove</button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = html;
    cartTotalElement.textContent = `KSh ${total.toLocaleString()}`;
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            removeFromCart(title);
        });
    });
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.quantity-btn.increase').forEach(button => {
        button.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            adjustQuantity(title, 1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            adjustQuantity(title, -1);
        });
    });
}

// Adjust item quantity
function adjustQuantity(title, change) {
    const item = cart.find(cartItem => cartItem.title === title);
    
    if (item) {
        item.quantity += change;
        
        // Remove item if quantity reaches 0
        if (item.quantity <= 0) {
            removeFromCart(title);
        } else {
            saveCart();
            updateCartDisplay();
            renderCartItems();
        }
    }
}

// ===== Initialize Everything on Page Load =====
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    setupCartButtons();
    setupThemeToggle();
    setupGreeting();
    setupFormValidation();
    setupCartModal();
});
