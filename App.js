// Product Database - 60 Premium Products with Great Value
const products = [
    // Sofas (12 products)
    { id: 1, name: "Modern L-Shape Sofa", category: "sofas", price: 899, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 2, name: "Velvet Chesterfield Sofa", category: "sofas", price: 1299, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop", rating: 5 },
    { id: 3, name: "Minimalist Grey Sofa", category: "sofas", price: 749, image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop", rating: 4 },
    { id: 4, name: "Scandinavian 3-Seater", category: "sofas", price: 999, image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 5, name: "Luxury Leather Sofa", category: "sofas", price: 1599, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=300&fit=crop", rating: 5 },
    { id: 6, name: "Convertible Sofa Bed", category: "sofas", price: 699, image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=400&h=300&fit=crop", rating: 4 },
    { id: 7, name: "Mid-Century Modern Sofa", category: "sofas", price: 1099, image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 8, name: "Sectional Corner Sofa", category: "sofas", price: 1399, image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&h=300&fit=crop", rating: 5 },
    { id: 9, name: "Compact Loveseat", category: "sofas", price: 549, image: "https://images.unsplash.com/photo-1586158291800-2665f07bba79?w=400&h=300&fit=crop", rating: 4 },
    { id: 10, name: "Tufted Velvet Sofa", category: "sofas", price: 1199, image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 11, name: "Recliner Sofa Set", category: "sofas", price: 1499, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop", rating: 5 },
    { id: 12, name: "Modular Sofa System", category: "sofas", price: 1799, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop", rating: 4.5 },

    // Chairs (15 products)
    { id: 13, name: "Ergonomic Office Chair", category: "chairs", price: 299, image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 14, name: "Dining Chair Set (4)", category: "chairs", price: 399, image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=300&fit=crop", rating: 4 },
    { id: 15, name: "Accent Armchair", category: "chairs", price: 349, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 16, name: "Rocking Chair Classic", category: "chairs", price: 279, image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop", rating: 4 },
    { id: 17, name: "Gaming Chair Pro RGB", category: "chairs", price: 449, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=300&fit=crop", rating: 5 },
    { id: 18, name: "Velvet Lounge Chair", category: "chairs", price: 499, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 19, name: "Bar Stool Set (2)", category: "chairs", price: 199, image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&h=300&fit=crop", rating: 4 },
    { id: 20, name: "Mesh Office Chair", category: "chairs", price: 249, image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 21, name: "Wingback Accent Chair", category: "chairs", price: 599, image: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=400&h=300&fit=crop", rating: 5 },
    { id: 22, name: "Folding Chair Set (6)", category: "chairs", price: 149, image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=300&fit=crop", rating: 3.5 },
    { id: 23, name: "Leather Executive Chair", category: "chairs", price: 699, image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=300&fit=crop", rating: 5 },
    { id: 24, name: "Scandinavian Dining Chair", category: "chairs", price: 179, image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop", rating: 4 },
    { id: 25, name: "Swivel Desk Chair", category: "chairs", price: 329, image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 26, name: "Outdoor Patio Chair Set", category: "chairs", price: 399, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop", rating: 4 },
    { id: 27, name: "Massage Recliner Chair", category: "chairs", price: 899, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop", rating: 5 },

    // Tables (13 products)
    { id: 28, name: "Dining Table (6-Seater)", category: "tables", price: 799, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 29, name: "Coffee Table Modern", category: "tables", price: 299, image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=300&fit=crop", rating: 4 },
    { id: 30, name: "Console Table Elegant", category: "tables", price: 349, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 31, name: "Side Table Set (2)", category: "tables", price: 199, image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=400&h=300&fit=crop", rating: 4 },
    { id: 32, name: "Standing Desk Adjustable", category: "tables", price: 599, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=300&fit=crop", rating: 5 },
    { id: 33, name: "Round Dining Table", category: "tables", price: 699, image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 34, name: "Marble Coffee Table", category: "tables", price: 899, image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=400&h=300&fit=crop", rating: 5 },
    { id: 35, name: "Nesting Tables (3)", category: "tables", price: 249, image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&h=300&fit=crop", rating: 4 },
    { id: 36, name: "Study Desk Compact", category: "tables", price: 399, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 37, name: "Extendable Dining Table", category: "tables", price: 999, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=300&fit=crop", rating: 5 },
    { id: 38, name: "Glass Top Coffee Table", category: "tables", price: 449, image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 39, name: "Industrial Dining Table", category: "tables", price: 849, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 40, name: "Laptop Desk Portable", category: "tables", price: 129, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop", rating: 4 },

    // Beds (10 products)
    { id: 41, name: "King Size Bed Frame", category: "beds", price: 1299, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop", rating: 5 },
    { id: 42, name: "Queen Platform Bed", category: "beds", price: 899, image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 43, name: "Storage Bed with Drawers", category: "beds", price: 1099, image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 44, name: "Upholstered Bed Grey", category: "beds", price: 999, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop", rating: 4 },
    { id: 45, name: "Bunk Bed Twin", category: "beds", price: 699, image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 46, name: "Daybed with Trundle", category: "beds", price: 799, image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop", rating: 4 },
    { id: 47, name: "Canopy Bed Luxury", category: "beds", price: 1499, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop", rating: 5 },
    { id: 48, name: "Adjustable Bed Base", category: "beds", price: 1199, image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 49, name: "Full Size Bed Frame", category: "beds", price: 649, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop", rating: 4 },
    { id: 50, name: "Murphy Wall Bed", category: "beds", price: 1899, image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop", rating: 5 },

    // Storage (8 products)
    { id: 51, name: "Wardrobe 3-Door", category: "storage", price: 899, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 52, name: "Bookshelf 5-Tier", category: "storage", price: 299, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=300&fit=crop", rating: 4 },
    { id: 53, name: "TV Stand Modern", category: "storage", price: 399, image: "https://images.unsplash.com/photo-1565183928294-7d22f2d8ab2d?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 54, name: "Dresser 6-Drawer", category: "storage", price: 699, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 55, name: "Storage Cabinet White", category: "storage", price: 449, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=300&fit=crop", rating: 4 },
    { id: 56, name: "Shoe Rack Organizer", category: "storage", price: 149, image: "https://images.unsplash.com/photo-1565183928294-7d22f2d8ab2d?w=400&h=300&fit=crop", rating: 4 },
    { id: 57, name: "Floating Shelf Set (3)", category: "storage", price: 179, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 58, name: "Media Console", category: "storage", price: 549, image: "https://images.unsplash.com/photo-1565183928294-7d22f2d8ab2d?w=400&h=300&fit=crop", rating: 4.5 },

    // Office (4 products)
    { id: 59, name: "Executive Office Desk", category: "office", price: 899, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=300&fit=crop", rating: 5 },
    { id: 60, name: "Filing Cabinet 3-Drawer", category: "office", price: 299, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=300&fit=crop", rating: 4 },
    { id: 61, name: "L-Shaped Office Desk", category: "office", price: 749, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 62, name: "Office Bookcase", category: "office", price: 399, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=300&fit=crop", rating: 4 },

    // Outdoor (4 products)
    { id: 63, name: "Patio Furniture Set", category: "outdoor", price: 1299, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 64, name: "Garden Bench Wooden", category: "outdoor", price: 349, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=300&fit=crop", rating: 4 },
    { id: 65, name: "Outdoor Dining Set", category: "outdoor", price: 999, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=300&fit=crop", rating: 4.5 },
    { id: 66, name: "Hammock with Stand", category: "outdoor", price: 249, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=300&fit=crop", rating: 4 }
];

// Cart Management
let cart = [];
let currentCategory = 'all';
let currentPage = 1;
const itemsPerPage = 12;

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Filter Products by Category
function filterCategory(category) {
    currentCategory = category;
    currentPage = 1;
    renderProducts();
}

// Render Products
function renderProducts() {
    const filteredProducts = currentCategory === 'all' 
        ? products 
        : products.filter(p => p.category === currentCategory);
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = paginatedProducts.map(product => `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
            <div class="relative overflow-hidden h-64">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover hover:scale-110 transition duration-500">
                <div class="absolute top-4 right-4 bg-secondary text-black px-3 py-1 rounded-full font-bold text-sm">
                    ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </div>
            </div>
            <div class="p-6">
                <h3 class="font-bold text-lg mb-2">${product.name}</h3>
                <div class="flex items-center mb-3">
                    ${renderStars(product.rating)}
                    <span class="text-gray-500 text-sm ml-2">(${product.rating})</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-bold text-primary">$${product.price}</span>
                    <button onclick="addToCart(${product.id})" class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2">
                        <i class='bx bx-cart'></i>
                        Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    renderPagination(filteredProducts.length);
}

// Render Star Rating
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="bx bxs-star text-secondary"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="bx bxs-star-half text-secondary"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="bx bx-star text-secondary"></i>';
    }
    
    return stars;
}

// Render Pagination
function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button onclick="changePage(${currentPage - 1})" 
                ${currentPage === 1 ? 'disabled' : ''} 
                class="px-4 py-2 rounded-lg ${currentPage === 1 ? 'bg-gray-200 text-gray-400' : 'bg-white text-gray-700 hover:bg-primary hover:text-white'} transition">
            <i class='bx bx-chevron-left'></i>
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `
                <button onclick="changePage(${i})" 
                        class="px-4 py-2 rounded-lg ${i === currentPage ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-primary hover:text-white'} transition">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += '<span class="px-2">...</span>';
        }
    }
    
    // Next button
    paginationHTML += `
        <button onclick="changePage(${currentPage + 1})" 
                ${currentPage === totalPages ? 'disabled' : ''} 
                class="px-4 py-2 rounded-lg ${currentPage === totalPages ? 'bg-gray-200 text-gray-400' : 'bg-white text-gray-700 hover:bg-primary hover:text-white'} transition">
            <i class='bx bx-chevron-right'></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Change Page
function changePage(page) {
    const filteredProducts = currentCategory === 'all' 
        ? products 
        : products.filter(p => p.category === currentCategory);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    renderProducts();
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Show feedback
    const btn = event.target.closest('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-check"></i> Added';
    btn.classList.add('bg-green-600');
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('bg-green-600');
    }, 1000);
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Cart Modal
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');

cartBtn.addEventListener('click', () => {
    renderCart();
    cartModal.classList.remove('hidden');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.add('hidden');
    }
});

// Render Cart
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-gray-500 py-8">Your cart is empty</p>';
        cartTotal.textContent = '$0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4 mb-4 pb-4 border-b">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h3 class="font-bold">${item.name}</h3>
                <p class="text-primary font-bold">$${item.price}</p>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="updateQuantity(${item.id}, -1)" class="bg-gray-200 w-8 h-8 rounded-lg hover:bg-gray-300">-</button>
                <span class="w-8 text-center font-bold">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" class="bg-gray-200 w-8 h-8 rounded-lg hover:bg-gray-300">+</button>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700">
                <i class='bx bx-trash text-xl'></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total}`;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            renderCart();
            updateCartUI();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
    updateCartUI();
}

// Checkout via WhatsApp
const checkoutBtn = document.getElementById('checkout-btn');
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const phoneNumber = '2347072132898';
    let message = 'Hello Furnex! I would like to order:\n\n';
    
    cart.forEach(item => {
        message += `${item.name} x${item.quantity} - $${item.price * item.quantity}\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\nTotal: $${total}\n\nPlease confirm my order. Thank you!`;
    
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Initialize
renderProducts();
