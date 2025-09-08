// Cart Management System for Happy Tails Pet Adoption

class CartManager {
    constructor() {
        this.storageKey = 'happyTailsCart';
        this.cart = this.loadCart();
        this.listeners = [];
    }

    // Load cart from localStorage
    loadCart() {
        try {
            const savedCart = localStorage.getItem(this.storageKey);
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error loading cart:', error);
            return [];
        }
    }

    // Save cart to localStorage
    saveCart() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.cart));
            this.notifyListeners();
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    }

    // Add listener for cart changes
    addListener(callback) {
        this.listeners.push(callback);
    }

    // Notify all listeners of cart changes
    notifyListeners() {
        this.listeners.forEach(callback => {
            try {
                callback(this.cart);
            } catch (error) {
                console.error('Error in cart listener:', error);
            }
        });
    }

    // Add pet to cart
    addToCart(pet) {
        const existingIndex = this.cart.findIndex(item => item.name === pet.name);
        
        if (existingIndex > -1) {
            // Pet already in cart, increase quantity
            this.cart[existingIndex].quantity += 1;
        } else {
            // Add new pet to cart
            const cartItem = {
                id: Date.now() + Math.random(), // Simple unique ID
                name: pet.name,
                age: pet.age,
                breed: pet.breed,
                description: pet.description,
                image: pet.image,
                price: pet.price,
                quantity: 1,
                petType: this.getPetType(pet.breed),
                addedAt: new Date().toISOString()
            };
            this.cart.push(cartItem);
        }
        
        this.saveCart();
        return true;
    }

    // Remove pet from cart completely
    removeFromCart(petName) {
        this.cart = this.cart.filter(item => item.name !== petName);
        this.saveCart();
    }

    // Update quantity of a pet in cart
    updateQuantity(petName, quantity) {
        const index = this.cart.findIndex(item => item.name === petName);
        if (index > -1) {
            if (quantity <= 0) {
                this.removeFromCart(petName);
            } else {
                this.cart[index].quantity = quantity;
                this.saveCart();
            }
        }
    }

    // Get cart items
    getCartItems() {
        return [...this.cart];
    }

    // Get cart item count
    getItemCount() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    // Get cart total price
    getTotalPrice() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Clear entire cart
    clearCart() {
        this.cart = [];
        this.saveCart();
    }

    // Check if pet is in cart
    isPetInCart(petName) {
        return this.cart.some(item => item.name === petName);
    }

    // Get quantity of specific pet in cart
    getPetQuantity(petName) {
        const item = this.cart.find(item => item.name === petName);
        return item ? item.quantity : 0;
    }

    // Helper function to determine pet type from breed
    getPetType(breed) {
        const breedLower = breed.toLowerCase();
        const catBreeds = [
            'cat', 'persian', 'siamese', 'maine coon', 'ragdoll', 'russian blue', 
            'american bobtail', 'calico', 'bombay cat', 'bengal', 'british shorthair',
            'scottish fold', 'sphynx', 'abyssinian', 'birman', 'burmese', 'chartreux',
            'cornish rex', 'devon rex', 'egyptian mau', 'exotic shorthair', 'havana brown',
            'japanese bobtail', 'korat', 'laperm', 'manx', 'norwegian forest', 'ocicat',
            'oriental', 'pixie-bob', 'selkirk rex', 'siberian', 'singapura', 'somali',
            'tonkinese', 'turkish angora', 'turkish van'
        ];
        
        const isCat = catBreeds.some(catBreed => breedLower.includes(catBreed));
        return isCat ? 'cat' : 'dog';
    }

    // Get cart summary for display
    getCartSummary() {
        const items = this.getCartItems();
        const itemCount = this.getItemCount();
        const totalPrice = this.getTotalPrice();
        const healthCheckFee = 2500; // Per pet health check fee
        const totalHealthCheck = itemCount * healthCheckFee;
        const grandTotal = totalPrice + totalHealthCheck;

        return {
            items,
            itemCount,
            adoptionFeeTotal: totalPrice,
            healthCheckTotal: totalHealthCheck,
            grandTotal,
            isEmpty: items.length === 0
        };
    }

    // Prepare cart data for server
    prepareForCheckout() {
        const summary = this.getCartSummary();
        return {
            pets: summary.items.map(item => ({
                name: item.name,
                breed: item.breed,
                age: item.age,
                price: item.price,
                quantity: item.quantity,
                petType: item.petType
            })),
            totals: {
                adoptionFees: summary.adoptionFeeTotal,
                healthChecks: summary.healthCheckTotal,
                grandTotal: summary.grandTotal
            },
            timestamp: new Date().toISOString()
        };
    }
}

// Create global cart instance
window.cartManager = new CartManager();

// Utility functions for cart operations
window.cartUtils = {
    // Add pet to cart with user feedback
    addPetToCart: function(pet) {
        const success = window.cartManager.addToCart(pet);
        if (success) {
            this.showCartNotification(`${pet.name} added to cart!`, 'success');
            this.updateCartUI();
        }
        return success;
    },

    // Remove pet from cart with confirmation
    removePetFromCart: function(petName, skipConfirmation = false) {
        if (!skipConfirmation) {
            const confirm = window.confirm(`Remove ${petName} from cart?`);
            if (!confirm) return false;
        }
        
        window.cartManager.removeFromCart(petName);
        this.showCartNotification(`${petName} removed from cart`, 'info');
        this.updateCartUI();
        return true;
    },

    // Update cart UI elements
    updateCartUI: function() {
        const itemCount = window.cartManager.getItemCount();
        
        // Update cart badge
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            cartBadge.textContent = itemCount;
            cartBadge.style.display = itemCount > 0 ? 'block' : 'none';
        }

        // Update cart icon
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.classList.toggle('has-items', itemCount > 0);
        }

        // Update pet card buttons
        this.updatePetCardButtons();
    },

    // Update pet card buttons based on cart status
    updatePetCardButtons: function() {
        document.querySelectorAll('.pet-card').forEach(card => {
            const petName = card.querySelector('h3')?.textContent;
            if (!petName) return;

            const isInCart = window.cartManager.isPetInCart(petName);
            const quantity = window.cartManager.getPetQuantity(petName);
            const addButton = card.querySelector('.add-to-cart-btn');
            const learnMoreButton = card.querySelector('.adopt-btn');

            if (addButton) {
                if (isInCart) {
                    addButton.textContent = `In Cart (${quantity})`;
                    addButton.classList.add('in-cart');
                } else {
                    addButton.textContent = 'Add to Cart';
                    addButton.classList.remove('in-cart');
                }
            }
        });
    },

    // Show cart notification
    showCartNotification: function(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `cart-notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            backgroundColor: type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '25px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            zIndex: '10000',
            fontSize: '14px',
            fontWeight: 'bold',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    },

    // Navigate to cart page
    goToCart: function() {
        window.location.href = '/cart.html';
    },

    // Get cart summary for display
    getCartSummary: function() {
        return window.cartManager.getCartSummary();
    }
};

// Initialize cart UI updates when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Update cart UI on page load
    window.cartUtils.updateCartUI();
    
    // Listen for cart changes and update UI
    window.cartManager.addListener(() => {
        window.cartUtils.updateCartUI();
    });
});