// Cart functionality
let cart = [];
let cartCount = 0;

// Update cart count display
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = cartCount;
}

// Product Modal functionality
const modal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');
let selectedColor = null;
let selectedSize = null;
let selectedQuantity = 1;

// Close modal when clicking the close button
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Color selection
document.querySelectorAll('.color-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        selectedColor = button.getAttribute('data-color');
    });
});

// Size selection
document.querySelectorAll('.size-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        selectedSize = button.textContent;
    });
});

// Quantity controls
document.getElementById('decreaseQuantity').addEventListener('click', () => {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput.value > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
        selectedQuantity = quantityInput.value;
    }
});

document.getElementById('increaseQuantity').addEventListener('click', () => {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput.value < 10) {
        quantityInput.value = parseInt(quantityInput.value) + 1;
        selectedQuantity = quantityInput.value;
    }
});

document.getElementById('quantity').addEventListener('change', (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= 10) {
        selectedQuantity = value;
    } else {
        e.target.value = selectedQuantity;
    }
});

// Add to cart from modal
document.querySelector('.modal-add-to-cart').addEventListener('click', () => {
    if (!selectedColor || !selectedSize) {
        alert('Please select both color and size');
        return;
    }

    const productName = document.getElementById('modalProductName').textContent;
    const productPrice = document.getElementById('modalCurrentPrice').textContent;
    
    cart.push({
        name: productName,
        price: productPrice,
        color: selectedColor,
        size: selectedSize,
        quantity: selectedQuantity
    });
    
    cartCount += parseInt(selectedQuantity);
    updateCartCount();
    modal.style.display = 'none';
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Added to cart successfully!';
    document.body.appendChild(successMessage);
    
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
});

// Buy Now from modal
document.querySelector('.modal-buy-now').addEventListener('click', () => {
    if (!selectedColor || !selectedSize) {
        alert('Please select both color and size');
        return;
    }

    const productName = document.getElementById('modalProductName').textContent;
    const productPrice = document.getElementById('modalCurrentPrice').textContent;
    
    // Add to cart first
    cart.push({
        name: productName,
        price: productPrice,
        color: selectedColor,
        size: selectedSize,
        quantity: selectedQuantity
    });
    
    cartCount += parseInt(selectedQuantity);
    updateCartCount();
    modal.style.display = 'none';
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Proceeding to checkout...';
    document.body.appendChild(successMessage);
    
    // Redirect to checkout page
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 1500);
});

// Open modal when clicking on product card
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('add-to-cart-btn')) {
            const productImage = card.querySelector('img').src;
            const productName = card.querySelector('h3').textContent;
            const priceContainer = card.querySelector('.price-container');
            const currentPrice = priceContainer.querySelector('.current-price').textContent;
            const originalPrice = priceContainer.querySelector('.original-price')?.textContent;
            const discount = priceContainer.querySelector('.discount')?.textContent;
            const rating = card.querySelector('.product-rating').innerHTML;

            // Update modal content
            document.getElementById('modalProductImage').src = productImage;
            document.getElementById('modalProductName').textContent = productName;
            document.getElementById('modalCurrentPrice').textContent = currentPrice;
            
            const originalPriceElement = document.getElementById('modalOriginalPrice');
            const discountElement = document.getElementById('modalDiscount');
            
            if (originalPrice) {
                originalPriceElement.textContent = originalPrice;
                originalPriceElement.style.display = 'inline';
            } else {
                originalPriceElement.style.display = 'none';
            }
            
            if (discount) {
                discountElement.textContent = discount;
                discountElement.style.display = 'inline';
            } else {
                discountElement.style.display = 'none';
            }
            
            document.getElementById('modalRating').innerHTML = rating;

            // Reset selections
            selectedColor = null;
            selectedSize = null;
            selectedQuantity = 1;
            document.getElementById('quantity').value = '1';
            document.querySelectorAll('.color-btn, .size-btn').forEach(btn => {
                btn.classList.remove('selected');
            });

            // Show modal
            modal.style.display = 'block';
        }
    });
});

// Add to cart from product card
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.current-price').textContent;
        
        cart.push({
            name: productName,
            price: productPrice,
            color: 'Default',
            size: 'Default',
            quantity: 1
        });
        
        cartCount++;
        updateCartCount();
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = 'Added to cart successfully!';
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    });
});

// Search functionality
document.querySelector('.search-button').addEventListener('click', searchProducts);
document.querySelector('.search-box').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchProducts();
    }
});

function searchProducts() {
    const searchTerm = document.querySelector('.search-box').value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productName = card.querySelector('h3').textContent.toLowerCase();
        if (productName.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Category filtering
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.getAttribute('data-category');
        filterProducts(category);
        
        // Update active state
        document.querySelectorAll('.main-nav a').forEach(a => a.classList.remove('active'));
        link.classList.add('active');
    });
});

function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Wishlist functionality
let wishlist = [];
let wishlistCount = 0;

function updateWishlistCount() {
    const wishlistCountElement = document.querySelector('.wishlist-count');
    wishlistCountElement.textContent = wishlistCount;
}

// Add to wishlist functionality
document.querySelectorAll('.wishlist-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productImage = productCard.querySelector('img').src;
        const productPrice = productCard.querySelector('.current-price').textContent;

        if (this.classList.contains('active')) {
            // Remove from wishlist
            wishlist = wishlist.filter(item => item.name !== productName);
            wishlistCount--;
            this.querySelector('i').classList.remove('fas');
            this.querySelector('i').classList.add('far');
            this.classList.remove('active');
        } else {
            // Add to wishlist
            wishlist.push({
                name: productName,
                image: productImage,
                price: productPrice
            });
            wishlistCount++;
            this.querySelector('i').classList.remove('far');
            this.querySelector('i').classList.add('fas');
            this.classList.add('active');
        }

        updateWishlistCount();
        
        // Show success message
        const message = document.createElement('div');
        message.className = 'success-message';
        message.textContent = this.classList.contains('active') ? 
            'Added to wishlist!' : 'Removed from wishlist!';
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 3000);
    });
});

// Initialize wishlist count
updateWishlistCount();

// Initialize cart count
updateCartCount();

// Buy Now functionality
document.querySelectorAll('.buy-now-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.current-price').textContent;
        
        // Add to cart first
        cart.push({
            name: productName,
            price: productPrice,
            color: 'Default',
            size: 'Default',
            quantity: 1
        });
        
        cartCount++;
        updateCartCount();
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = 'Proceeding to checkout...';
        document.body.appendChild(successMessage);
        
        // Redirect to checkout page (you can replace this with your actual checkout page URL)
        setTimeout(() => {
            window.location.href = 'checkout.html';
        }, 1500);
    });
}); 