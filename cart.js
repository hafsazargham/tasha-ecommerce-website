


let cart = JSON.parse(localStorage.getItem("cart")) || [];


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();
}


function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (!badge) return;
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    badge.textContent = count;
}


function removeFromCart(id) {
    cart = cart.filter(item => item.id.toString() !== id.toString());
    saveCart();
    renderCart();
}


function updateQuantity(id, qty) {
    const item = cart.find(i => i.id.toString() === id.toString());
    if (!item) return;
    qty = parseInt(qty);
    if (isNaN(qty) || qty < 1) {
        removeFromCart(id);
        return;
    }
    item.quantity = qty;
    saveCart();
    renderCart();
}


function renderCart() {
    const cartList = document.getElementById("cart-list");
    const emptyCartDiv = document.getElementById("empty-cart");
    if (!cartList || !emptyCartDiv) return;

    if (cart.length === 0) {
        cartList.innerHTML = "";
        emptyCartDiv.style.display = "block";
        updateCartBadge();
        return;
    }

    emptyCartDiv.style.display = "none";
    cartList.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const div = document.createElement("div");
        div.className = "cart-item mb-3";
        div.dataset.id = item.id;

        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="product-meta">
                <h6>${item.name}</h6>
                <div class="sku">SKU: ${item.id}</div>
                ${item.description ? `<div class="description">${item.description}</div>` : ""}
            </div>
            <div class="price-qty text-end">
                <div class="price">Rs.${(item.price * item.quantity).toLocaleString()}</div>
                <div class="qty-control mt-1">
                    <button class="decrease">-</button>
                    <input type="number" value="${item.quantity}" min="1">
                    <button class="increase">+</button>
                    <button class="remove-btn ms-2"><i class="bi bi-trash"></i></button>
                </div>
            </div>
        `;
        cartList.appendChild(div);
    });

    
    const discount = 0;
    const shipping = subtotal > 20000 ? 0 : 500;
    const total = subtotal + shipping - discount;

    document.getElementById("summary-subtotal").textContent = `Rs.${subtotal.toLocaleString()}`;
    document.getElementById("summary-discount").textContent = `Rs.${discount.toLocaleString()}`;
    document.getElementById("summary-shipping").textContent = `Rs.${shipping.toLocaleString()}`;
    document.getElementById("summary-total").textContent = `Rs.${total.toLocaleString()}`;

    updateCartBadge();
}






document.addEventListener("click", function(e) {
    const itemDiv = e.target.closest(".cart-item");
    if (!itemDiv) return;
    const id = itemDiv.dataset.id;

    
    if (e.target.closest(".increase")) {
        updateQuantity(id, cart.find(i => i.id.toString() === id.toString()).quantity + 1);
        return;
    }

    
    if (e.target.closest(".decrease")) {
        updateQuantity(id, cart.find(i => i.id.toString() === id.toString()).quantity - 1);
        return;
    }

    
    if (e.target.closest(".remove-btn")) {
        removeFromCart(id);
        return;
    }
});


document.addEventListener("change", function(e) {
    if (e.target.tagName === "INPUT" && e.target.type === "number") {
        const itemDiv = e.target.closest(".cart-item");
        if (!itemDiv) return;
        updateQuantity(itemDiv.dataset.id, e.target.value);
    }
});


document.getElementById("clear-cart")?.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear the cart?")) {
        cart = [];
        saveCart();
        renderCart();
    }
});


document.getElementById("apply-promo")?.addEventListener("click", () => {
    const code = document.getElementById("promo-code").value.trim();
    const feedback = document.getElementById("promo-feedback");
    if (!feedback) return;

    if (code === "DISCOUNT10") {
        feedback.style.display = "block";
        feedback.style.color = "green";
        feedback.textContent = "Promo applied! 10% discount.";
    } else {
        feedback.style.display = "block";
        feedback.style.color = "red";
        feedback.textContent = "Invalid promo code.";
    }
});


renderCart();
updateCartBadge();
