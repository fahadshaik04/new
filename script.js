let cart = [];

function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.6)";
    } else {
        navbar.style.boxShadow = "0 2px 14px rgba(0,0,0,0.5)";
    }
});

const addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card  = button.closest(".item-card");
        const name  = card.getAttribute("data-name");
        const price = parseInt(card.getAttribute("data-price"), 10);

        cart.push({ name: name, price: price });
        renderCart();

        const originalText = button.textContent;
        button.textContent = "✓ Added!";
        button.classList.add("added");

        setTimeout(function () {
            button.textContent = originalText;
            button.classList.remove("added");
        }, 1200);
    });
});

function renderCart() {
    const cartList    = document.getElementById("cartList");
    const cartTotal   = document.getElementById("cartTotal");
    const checkoutMsg = document.getElementById("checkoutMsg");

    checkoutMsg.classList.add("hidden");
    cartList.innerHTML = "";

    if (cart.length === 0) {
        const emptyLi = document.createElement("li");
        emptyLi.className = "cart-empty";
        emptyLi.textContent = "Your cart is empty. Add a PC build from above!";
        cartList.appendChild(emptyLi);
        cartTotal.textContent = "$0";
        return;
    }

    let total = 0;

    cart.forEach(function (item, index) {
        total += item.price;

        const li = document.createElement("li");

        const nameSpan = document.createElement("span");
        nameSpan.className = "cart-item-name";
        nameSpan.textContent = item.name;

        const rightWrap = document.createElement("span");

        const priceSpan = document.createElement("span");
        priceSpan.className = "cart-item-price";
        priceSpan.textContent = "$" + item.price;

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-item-btn";
        removeBtn.textContent = "✕";
        removeBtn.title = "Remove from cart";
        removeBtn.addEventListener("click", function () {
            cart.splice(index, 1);
            renderCart();
        });

        rightWrap.appendChild(priceSpan);
        rightWrap.appendChild(removeBtn);

        li.appendChild(nameSpan);
        li.appendChild(rightWrap);
        cartList.appendChild(li);
    });

    cartTotal.textContent = "$" + total.toLocaleString();
}

const checkoutButton = document.getElementById("checkoutButton");
const checkoutMsg    = document.getElementById("checkoutMsg");

checkoutButton.addEventListener("click", function () {
    if (cart.length === 0) {
        checkoutMsg.textContent = "⚠️ Your cart is empty. Add a PC build before checking out!";
        checkoutMsg.style.backgroundColor = "rgba(239,68,68,0.12)";
        checkoutMsg.style.borderColor = "#ef4444";
        checkoutMsg.style.color = "#fca5a5";
        checkoutMsg.classList.remove("hidden");
        return;
    }

    checkoutMsg.textContent = "✅ Order placed! Your rig is being assembled and stress-tested before shipping.";
    checkoutMsg.style.backgroundColor = "rgba(21,128,61,0.15)";
    checkoutMsg.style.borderColor = "#15803d";
    checkoutMsg.style.color = "#86efac";
    checkoutMsg.classList.remove("hidden");

    setTimeout(function () {
        cart = [];
        renderCart();
    }, 3000);
});

renderCart();