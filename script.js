// منتجات طبيعية مغربية
const products = [
    {
        id: 1,
        name: "عسل الزعتر",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "450" },
            { weight: "500غ", price: "230" },
            { weight: "250غ", price: "125" }
        ],
        description: "عسل الزعتر الطبيعي المغربي، غني بالفوائد العلاجية ومضادات الأكسدة",
        icon: "🍯",
        benefits: ["مضاد للبكتيريا", "يقوي المناعة", "مفيد للجهاز التنفسي", "طبيعي 100%"],
        origin: "المغرب"
    },
    {
        id: 2,
        name: "عسل الذغموس",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "400" },
            { weight: "500غ", price: "200" },
            { weight: "250غ", price: "120" }
        ],
        description: "عسل الذغموس المغربي الأصيل، معروف بطعمه المميز وفوائده الصحية",
        icon: "🍯",
        benefits: ["مضاد للالتهابات", "يحسن الهضم", "مقوي عام", "طعم مميز"],
        origin: "المغرب"
    },
    {
        id: 3,
        name: "عسل الأعشاب",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "300" },
            { weight: "500غ", price: "160" },
            { weight: "250غ", price: "90" }
        ],
        description: "عسل الأعشاب الطبيعي المتنوع، يجمع فوائد عدة أنواع من الأعشاب الطبية",
        icon: "🍯",
        benefits: ["متعدد الفوائد", "مهدئ طبيعي", "يقوي المناعة", "مضاد للأكسدة"],
        origin: "المغرب"
    },
    {
        id: 4,
        name: "عسل السدر",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "250" },
            { weight: "500غ", price: "130" },
            { weight: "250غ", price: "70" }
        ],
        description: "عسل السدر الطبيعي، من أجود أنواع العسل المعروفة بفوائدها العلاجية",
        icon: "🍯",
        benefits: ["مضاد حيوي طبيعي", "يعالج الجروح", "مقوي للمناعة", "سهل الهضم"],
        origin: "المغرب"
    },
    {
        id: 5,
        name: "عسل الخروب",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "250" },
            { weight: "500غ", price: "130" },
            { weight: "250غ", price: "70" }
        ],
        description: "عسل الخروب الطبيعي، غني بالمعادن والفيتامينات المفيدة للصحة",
        icon: "🍯",
        benefits: ["غني بالمعادن", "مفيد للهضم", "مضاد للأكسدة", "طعم لذيذ"],
        origin: "المغرب"
    },
    {
        id: 6,
        name: "عسل الكالبتوس",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "220" },
            { weight: "500غ", price: "120" },
            { weight: "250غ", price: "65" }
        ],
        description: "عسل الكالبتوس الطبيعي، مفيد للجهاز التنفسي ومهدئ للسعال",
        icon: "🍯",
        benefits: ["مفيد للتنفس", "مهدئ للسعال", "مضاد للبكتيريا", "منعش"],
        origin: "المغرب"
    },
    {
        id: 7,
        name: "عسل الليمون",
        category: "honey",
        sizes: [
            { weight: "1 كلغ", price: "100" },
            { weight: "500غ", price: "60" },
            { weight: "250غ", price: "35" }
        ],
        description: "عسل الليمون الطبيعي، منعش ومفيد للجهاز المناعي",
        icon: "🍯",
        benefits: ["غني بفيتامين C", "منعش طبيعي", "يقوي المناعة", "طعم حمضي لذيذ"],
        origin: "المغرب"
    },
    {
        id: 8,
        name: "أملو اللوز بالعسل",
        category: "specialty",
        sizes: [
            { weight: "1 كلغ", price: "200" },
            { weight: "500غ", price: "110" }
        ],
        description: "أملو تقليدي مغربي باللوز والعسل، غني بالبروتينات والطاقة الطبيعية",
        icon: "🥜",
        benefits: ["غني بالبروتين", "طاقة طبيعية", "مفيد للرياضيين", "تقليدي مغربي"],
        origin: "المغرب"
    },
    {
        id: 9,
        name: "أملو اللوز مسوس",
        category: "specialty",
        sizes: [
            { weight: "1 كلغ", price: "220" },
            { weight: "500غ", price: "110" }
        ],
        description: "أملو اللوز المسوس التقليدي، طعم أصيل ومغذي",
        icon: "🥜",
        benefits: ["طعم أصيل", "غني بالمغذيات", "تقليدي", "مفيد للصحة"],
        origin: "المغرب"
    },
    {
        id: 10,
        name: "زيت أركان للأكل",
        category: "oils",
        sizes: [
            { weight: "1 لتر", price: "600" },
            { weight: "500مل", price: "310" },
            { weight: "250مل", price: "160" }
        ],
        description: "زيت الأركان المغربي الأصلي للطبخ، غني بفيتامين E والأحماض الدهنية",
        icon: "🫒",
        benefits: ["غني بفيتامين E", "مضاد للأكسدة", "صحي للقلب", "طبيعي 100%"],
        origin: "المغرب"
    },
    {
        id: 11,
        name: "زيت أركان للتجميل",
        category: "skincare",
        sizes: [
            { weight: "1 لتر", price: "600" },
            { weight: "500مل", price: "310" },
            { weight: "250مل", price: "160" }
        ],
        description: "زيت الأركان المغربي للعناية بالبشرة والشعر، مرطب طبيعي فعال",
        icon: "🌰",
        benefits: ["يرطب البشرة", "يغذي الشعر", "مضاد للشيخوخة", "طبيعي 100%"],
        origin: "المغرب"
    },
    {
        id: 12,
        name: "زعفران شعرة",
        category: "spices",
        sizes: [
            { weight: "1غ", price: "40" },
            { weight: "2غ", price: "80" },
            { weight: "5غ", price: "190" }
        ],
        description: "زعفران أصلي عالي الجودة، يضفي نكهة ولون مميز للأطباق",
        icon: "🌾",
        benefits: ["نكهة مميزة", "لون طبيعي", "مضاد للأكسدة", "جودة عالية"],
        origin: "المغرب"
    },
    {
        id: 13,
        name: "خل التفاح",
        category: "specialty",
        sizes: [
            { weight: "250غ", price: "35" }
        ],
        description: "خل التفاح الطبيعي، مفيد للهضم وتنظيم الوزن",
        icon: "🍎",
        benefits: ["يحسن الهضم", "ينظم الوزن", "مضاد للبكتيريا", "طبيعي 100%"],
        origin: "المغرب"
    },
    {
        id: 14,
        name: "الخلطة الملكية",
        category: "specialty",
        sizes: [
            { weight: "1 كلغ", price: "600" },
            { weight: "500غ", price: "320" },
            { weight: "250غ", price: "175" }
        ],
        description: "خلطة ملكية من أجود المكونات الطبيعية، مقوية ومغذية",
        icon: "👑",
        benefits: ["مقوي عام", "مغذي", "طبيعي 100%", "خلطة مميزة"],
        origin: "المغرب"
    },
    {
        id: 15,
        name: "حبوب اللقاح",
        category: "specialty",
        sizes: [
            { weight: "90غ", price: "45" },
            { weight: "200غ", price: "100" }
        ],
        description: "حبوب اللقاح الطبيعية، غنية بالبروتينات والفيتامينات",
        icon: "🌼",
        benefits: ["غني بالبروتين", "مقوي للمناعة", "مضاد للحساسية", "طبيعي 100%"],
        origin: "المغرب"
    },
    {
        id: 16,
        name: "نخال القاطونة",
        category: "herbs",
        sizes: [
            { weight: "100غ", price: "40" }
        ],
        description: "نخال القاطونة الطبيعي، مفيد للهضم وتنظيم الوزن",
        icon: "🌾",
        benefits: ["يحسن الهضم", "ينظم الوزن", "غني بالألياف", "طبيعي 100%"],
        origin: "المغرب"
    },
    {
        id: 17,
        name: "فواكه جافة بالعسل",
        category: "specialty",
        sizes: [
            { weight: "250غ", price: "70" }
        ],
        description: "مزيج من الفواكه المجففة بالعسل الطبيعي، وجبة خفيفة صحية ولذيذة",
        icon: "🍇",
        benefits: ["وجبة صحية", "طاقة طبيعية", "غني بالفيتامينات", "طعم لذيذ"],
        origin: "المغرب"
    }
];

// Global variables
let filteredProducts = [...products];
let currentCategory = 'all';
let deferredPrompt;

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupEventListeners();
    setupPWA();
    setupLogo();
});

// Setup logo functionality
function setupLogo() {
    const logo = document.querySelector('.logo');
    const logoFallback = document.querySelector('.logo-fallback');
    
    if (logo) {
        logo.onload = function() {
            logo.style.display = 'block';
            if (logoFallback) {
                logoFallback.style.display = 'none';
            }
        };
        
        logo.onerror = function() {
            logo.style.display = 'none';
            if (logoFallback) {
                logoFallback.style.display = 'inline-block';
            }
        };
        
        // Try to load the logo
        logo.src = logo.src;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Category filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', handleCategoryFilter);
    });
    
    // Modal close functionality
    closeModal.addEventListener('click', closeProductModal);
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeProductModal();
        }
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Display products in the grid
function displayProducts(productsToShow) {
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
                <h3 style="color: #666; margin-bottom: 10px;">لم يتم العثور على منتجات</h3>
                <p style="color: #999;">جرب البحث بكلمات مختلفة أو تصفح جميع المنتجات</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = productsToShow.map(product => {
        // عرض جميع الأحجام والأسعار
        const pricesDisplay = product.sizes.map(size => `${size.weight}: ${size.price} درهم`).join(' • ');
        
        return `
            <div class="product-card fade-in" onclick="showProductDetails(${product.id})">
                <div class="product-image">
                    <span style="font-size: 4rem;">${product.icon}</span>
                </div>
                <div class="product-info">
                    <div class="product-category">${getCategoryName(product.category)}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <div class="product-prices" style="font-size: 0.9rem; color: #32cd32; font-weight: 600; line-height: 1.4;">
                            ${pricesDisplay}
                        </div>
                        <button class="add-to-cart" onclick="event.stopPropagation(); showProductDetails(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Get category name in Arabic
function getCategoryName(category) {
    const categoryNames = {
        'herbs': 'أعشاب طبية',
        'oils': 'زيوت طبيعية',
        'honey': 'عسل طبيعي',
        'skincare': 'العناية بالبشرة',
        'specialty': 'منتجات خاصة',
        'spices': 'توابل'
    };
    return categoryNames[category] || category;
}

// Handle search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    filteredProducts = products.filter(product => {
        const matchesSearch = searchTerm === '' || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            getCategoryName(product.category).toLowerCase().includes(searchTerm);
        
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    displayProducts(filteredProducts);
}

// Handle category filter
function handleCategoryFilter(event) {
    const button = event.target;
    const category = button.getAttribute('data-category');
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Update current category
    currentCategory = category;
    
    // Filter products
    filteredProducts = products.filter(product => {
        const matchesCategory = category === 'all' || product.category === category;
        
        const searchTerm = searchInput.value.toLowerCase().trim();
        const matchesSearch = searchTerm === '' || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            getCategoryName(product.category).toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesSearch;
    });
    
    displayProducts(filteredProducts);
}

// Show product details in modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    modalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <div style="font-size: 6rem; margin-bottom: 20px;">${product.icon}</div>
            <div style="color: #90ee90; font-size: 0.9rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">
                ${getCategoryName(product.category)}
            </div>
            <h2 style="color: #2c5530; margin-bottom: 10px;">${product.name}</h2>
            <p style="color: #666; font-size: 1.1rem; line-height: 1.6; margin-bottom: 20px;">${product.description}</p>
        </div>
        
        <div style="margin-bottom: 30px;">
            <h3 style="color: #2c5530; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-weight-hanging" style="color: #90ee90;"></i>
                اختر الحجم والسعر
            </h3>
            <div id="sizeOptions" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 20px;">
                ${product.sizes.map((size, index) => `
                    <div class="size-option ${index === 0 ? 'selected' : ''}" onclick="selectSize(${productId}, ${index})" 
                         style="background: ${index === 0 ? '#4a7c59' : 'white'}; color: ${index === 0 ? 'white' : '#4a7c59'}; border: 2px solid #4a7c59; padding: 15px; border-radius: 15px; cursor: pointer; text-align: center; transition: all 0.3s ease;">
                        <div style="font-weight: 600; margin-bottom: 5px;">${size.weight}</div>
                        <div style="font-size: 1.2rem; font-weight: 700;">${size.price} درهم</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 30px;">
            <h3 style="color: #2c5530; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-star" style="color: #90ee90;"></i>
                الفوائد الرئيسية
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px;">
                ${product.benefits.map(benefit => `
                    <div style="background: #f8f9fa; padding: 10px 15px; border-radius: 25px; text-align: center; border: 2px solid #e9ecef;">
                        <i class="fas fa-check" style="color: #32cd32; margin-left: 8px;"></i>
                        ${benefit}
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 30px; text-align: center;">
            <h4 style="color: #2c5530; margin-bottom: 10px;">
                <i class="fas fa-map-marker-alt" style="color: #90ee90; margin-left: 8px;"></i>
                بلد المنشأ: ${product.origin}
            </h4>
        </div>
        
        <div style="text-align: center;">
            <button onclick="addToCartWithSize(${product.id})" style="background: linear-gradient(135deg, #4a7c59, #2c5530); color: white; border: none; padding: 15px 40px; border-radius: 25px; font-size: 1.2rem; font-weight: 600; cursor: pointer; margin-left: 15px; transition: all 0.3s ease;">
                <i class="fas fa-cart-plus" style="margin-left: 10px;"></i>
                أضف للسلة
            </button>
            <button onclick="closeProductModal()" style="background: transparent; color: #666; border: 2px solid #ddd; padding: 15px 30px; border-radius: 25px; font-size: 1.1rem; cursor: pointer; transition: all 0.3s ease;">
                إغلاق
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeProductModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Select size option
function selectSize(productId, sizeIndex) {
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach((option, index) => {
        if (index === sizeIndex) {
            option.style.background = '#4a7c59';
            option.style.color = 'white';
            option.classList.add('selected');
        } else {
            option.style.background = 'white';
            option.style.color = '#4a7c59';
            option.classList.remove('selected');
        }
    });
}

// Add to cart with selected size
function addToCartWithSize(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const selectedSizeElement = document.querySelector('.size-option.selected');
    if (!selectedSizeElement) return;
    
    const selectedIndex = Array.from(document.querySelectorAll('.size-option')).indexOf(selectedSizeElement);
    const selectedSize = product.sizes[selectedIndex];
    
    // Show success message
    showNotification(`تم إضافة ${product.name} (${selectedSize.weight}) إلى السلة بنجاح!`, 'success');
    
    // Here you would typically add the product to a cart array or send to backend
    console.log('Product added to cart:', {
        product: product,
        size: selectedSize
    });
    
    closeProductModal();
}

// Legacy add to cart function (for compatibility)
function addToCart(productId) {
    showProductDetails(productId);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        text-align: center;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}" style="margin-left: 10px;"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Smooth scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'linear-gradient(135deg, rgba(44,85,48,0.95) 0%, rgba(74,124,89,0.95) 100%)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #2c5530 0%, #4a7c59 100%)';
        header.style.backdropFilter = 'none';
    }
});

// PWA Setup
function setupPWA() {
    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallButton();
    });

    // Listen for app installed event
    window.addEventListener('appinstalled', (evt) => {
        console.log('App installed successfully');
        hideInstallButton();
        showNotification('تم تثبيت التطبيق بنجاح! يمكنك الآن الوصول إليه من الشاشة الرئيسية', 'success');
    });

    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('App is running in standalone mode');
    }
}

function showInstallButton() {
    // Create install button if it doesn't exist
    if (!document.getElementById('installButton')) {
        const installButton = document.createElement('button');
        installButton.id = 'installButton';
        installButton.innerHTML = '<i class="fas fa-download"></i> ثبت التطبيق';
        installButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, #4a7c59, #2c5530);
            color: white;
            border: none;
            padding: 15px 25px;
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(74,124,89,0.3);
            z-index: 1000;
            font-family: 'Cairo', sans-serif;
            transition: all 0.3s ease;
            animation: bounce 2s infinite;
        `;
        
        installButton.addEventListener('click', installApp);
        document.body.appendChild(installButton);
    }
}

function hideInstallButton() {
    const installButton = document.getElementById('installButton');
    if (installButton) {
        installButton.remove();
    }
}

function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            } else {
                console.log('User dismissed the install prompt');
            }
            deferredPrompt = null;
        });
    }
}

// Initialize animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .section-title');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});
