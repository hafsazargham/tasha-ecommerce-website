
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || []; 
    
    
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex > -1) {
        
        cart[existingProductIndex].quantity += 1;
    } else {
        
        product.quantity = 1;
        cart.push(product);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
     

     
    updateCartDisplay(); 
}


function updateCartDisplay() {
    
    let count = document.getElementById("cart-count");
    const carts = JSON.parse(localStorage.getItem("cart")) || [];
    count.innerText = carts.reduce((total, item) => total + item.quantity, 0);
    
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartItemCount;
        cartBadge.style.display = cartItemCount > 0 ? 'block' : 'none';
    }

    
    const cartItemsContainer = document.getElementById('cart-items');
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = ''; 
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.innerHTML = `
                    <p>${item.name} - $${item.price} x ${item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})">Remove</button>
                `;
                cartItemsContainer.appendChild(itemElement);
            });
        }
    }
}


function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}
document.addEventListener('DOMContentLoaded', updateCartDisplay);