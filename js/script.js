/* =========================================================
   SNACK SACK
   COMPLETE JAVASCRIPT
   College Canteen Ordering System
   Frontend Only
========================================================= */

"use strict";


// =========================================================
// 1. APPLICATION DATA
// =========================================================

const WEBSITE_NAME = "SNACK SACK";
const GST_RATE = 0.05;

const foodItems = [

    {
        id: 1,
        name: "Veg Fried Rice",
        category: "Chinese",
        price: 80,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80",
        description: "Delicious vegetable fried rice.",
        popular: true
    },

    {
        id: 2,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 150,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80",
        description: "Aromatic chicken biryani.",
        popular: true
    },

    {
        id: 3,
        name: "Masala Dosa",
        category: "South Indian",
        price: 60,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80",
        description: "Crispy dosa with potato masala.",
        popular: true
    },

    {
        id: 4,
        name: "Vegetable Sandwich",
        category: "Sandwiches",
        price: 50,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
        description: "Fresh vegetable sandwich.",
        popular: false
    },

    {
        id: 5,
        name: "Fresh Juice",
        category: "Beverages",
        price: 40,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80",
        description: "Refreshing fruit juice.",
        popular: false
    },

    {
        id: 6,
        name: "Classic Burger",
        category: "Burgers",
        price: 90,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
        description: "Burger with fresh vegetables.",
        popular: true
    },

    {
        id: 7,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 130,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
        description: "Cheesy pizza with tasty toppings.",
        popular: true
    },

    {
        id: 8,
        name: "Veg Noodles",
        category: "Chinese",
        price: 90,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80",
        description: "Hot and spicy vegetable noodles.",
        popular: false
    },

    {
        id: 9,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 70,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",
        description: "Rich chocolate cake.",
        popular: false
    },

    {
        id: 10,
        name: "Double Cheese Burger",
        category: "Burgers",
        price: 120,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=80",
        description: "Burger with extra cheese.",
        popular: false
    },

    {
        id: 11,
        name: "Paneer Biryani",
        category: "Biryani",
        price: 120,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80",
        description: "Flavourful paneer biryani.",
        popular: false
    },

    {
        id: 12,
        name: "Cold Coffee",
        category: "Beverages",
        price: 60,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
        description: "Chilled and creamy cold coffee.",
        popular: false
    }

];


// =========================================================
// 2. GLOBAL VARIABLES
// =========================================================

let cart = [];

let appliedCoupon = "";

let discountAmount = 0;

let eventBoxHandler = null;

let mouseHandlersAdded = false;


// =========================================================
// 3. SELECT HTML ELEMENTS
// =========================================================

// Arrow functions

const $ = id => document.getElementById(id);

const $$ = selector => document.querySelector(selector);


// Food containers

const foodContainer = $("foodContainer");

const specialContainer = $("specialContainer");


// Cart elements

const cartItems = $("cartItems");

const cartCount = $("cartCount");

const cartItemCount = $("cartItemCount");


// Bill elements

const subtotalElement = $("subtotal");

const gstElement = $("gstAmount");

const discountElement = $("discountAmount");

const totalElement = $("finalTotal");


// Search elements

const searchInput = $("searchInput");

const categoryFilter = $("categoryFilter");


// Coupon elements

const couponInput = $("couponInput");

const couponMessage = $("couponMessage");


// Checkout elements

const checkoutForm = $("checkoutForm");

const checkoutButton = $("checkoutButton");


// =========================================================
// 4. LOCAL STORAGE
// =========================================================

// Save cart data

const saveCart = () => {

    try {

        localStorage.setItem(
            "snackSackCart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.warn("Cart could not be saved:", error);

    }

};


// Load previously saved cart

try {

    const savedCart = JSON.parse(
        localStorage.getItem("snackSackCart")
    );

    if (Array.isArray(savedCart)) {

        cart = savedCart

            .filter(item =>
                item &&
                Number.isFinite(Number(item.id)) &&
                Number.isFinite(Number(item.price)) &&
                Number.isFinite(Number(item.quantity)) &&
                Number(item.quantity) > 0
            )

            .map(item => ({

                ...item,

                id: Number(item.id),

                price: Number(item.price),

                quantity: Math.floor(Number(item.quantity))

            }));

    }

} catch (error) {

    cart = [];

    localStorage.removeItem("snackSackCart");

}


// =========================================================
// 5. CREATE FOOD CARDS
// =========================================================

const createFoodCard = (food, special = false) => {

    const card = document.createElement("article");

    card.className = special
        ? "special-card"
        : "food-card";

    card.innerHTML = `

        <img
            src="${food.image}"
            alt="${food.name}"
            loading="lazy"
        >

        <div class="food-card-content">

            <span class="food-category">
                ${food.category}
            </span>

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <div class="food-price">
                ₹${food.price.toFixed(2)}
            </div>

            <button
                type="button"
                class="add-to-cart-btn"
                data-food-id="${food.id}"
            >

                ${special ? "Order Now" : "Add to Cart"}

            </button>

        </div>

    `;


    // Image fallback

    const img = card.querySelector("img");

    img.addEventListener("error", () => {

        img.src = "https://placehold.co/700x450?text=SNACK+SACK";

    }, { once: true });


    return card;

};


// =========================================================
// 6. VANILLA TILT - FOOD MENU ONLY
// =========================================================

const initializeMenuTilt = () => {

    if (typeof VanillaTilt === "undefined") {

        console.warn("Vanilla Tilt library not loaded.");

        return;

    }

    // Select only normal food menu cards

    const menuCards = document.querySelectorAll(
        "#foodContainer .food-card"
    );

    menuCards.forEach(card => {

        // Apply 3D effect

        VanillaTilt.init(card, {

            max: 12,

            speed: 400,

            glare: true,

            "max-glare": 0.25,

            scale: 1.03

        });

    });

};


// =========================================================
// 7. DISPLAY FOOD ITEMS
// =========================================================

const displayFoodItems = (items = foodItems) => {

    if (!foodContainer) return;

    foodContainer.replaceChildren();

    items.forEach(food => {

        foodContainer.appendChild(
            createFoodCard(food)
        );

    });


    // No food message

    const noFoodMessage = $("noFoodMessage");

    if (noFoodMessage) {

        noFoodMessage.hidden = items.length !== 0;

    }


    // Initialize tilt after creating cards

    initializeMenuTilt();

};


// =========================================================
// 8. DISPLAY SPECIAL FOOD ITEMS
// =========================================================

const displaySpecials = () => {

    if (!specialContainer) return;

    specialContainer.replaceChildren();

    foodItems

        .filter(food => food.popular)

        .forEach(food => {

            specialContainer.appendChild(
                createFoodCard(food, true)
            );

        });

};


// =========================================================
// 9. CART CALCULATIONS
// =========================================================

// Calculate subtotal

const calculateSubtotal = () => {

    return cart.reduce(

        (sum, item) => sum + item.price * item.quantity,

        0

    );

};


// Calculate GST

const calculateGST = amount => {

    return amount * GST_RATE;

};


// Calculate discount

const calculateDiscount = (amount, percentage) => {

    return amount * percentage / 100;

};


// =========================================================
// 10. NOTIFICATION
// =========================================================

const showNotification = message => {

    let notification = $("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        notification.setAttribute("role", "status");

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(showNotification.timer);

    showNotification.timer = setTimeout(() => {

        notification.classList.remove("show");

    }, 2600);

};


// =========================================================
// 11. RESET COUPON
// =========================================================

const resetCoupon = () => {

    appliedCoupon = "";

    discountAmount = 0;

    if (couponMessage) {

        couponMessage.textContent = "";

    }

};


// =========================================================
// 12. ADD TO CART
// =========================================================

const addToCart = foodId => {

    const food = foodItems.find(

        item => item.id === Number(foodId)

    );

    if (!food) return;


    const existing = cart.find(

        item => item.id === food.id

    );


    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({

            id: food.id,

            name: food.name,

            price: food.price,

            image: food.image,

            quantity: 1

        });

    }


    resetCoupon();

    saveCart();

    updateCart();

    showNotification(`${food.name} added to cart.`);

};


// =========================================================
// 13. INCREASE QUANTITY
// =========================================================

const increaseQuantity = id => {

    const item = cart.find(

        row => row.id === Number(id)

    );

    if (!item) return;

    item.quantity += 1;

    resetCoupon();

    saveCart();

    updateCart();

};


// =========================================================
// 14. DECREASE QUANTITY
// =========================================================

const decreaseQuantity = id => {

    const item = cart.find(

        row => row.id === Number(id)

    );

    if (!item) return;

    item.quantity -= 1;


    if (item.quantity <= 0) {

        cart = cart.filter(

            row => row.id !== Number(id)

        );

    }


    resetCoupon();

    saveCart();

    updateCart();

};


// =========================================================
// 15. REMOVE ITEM
// =========================================================

const removeFromCart = id => {

    cart = cart.filter(

        item => item.id !== Number(id)

    );

    resetCoupon();

    saveCart();

    updateCart();

    showNotification("Item removed from cart.");

};


// =========================================================
// 16. CLEAR CART
// =========================================================

const clearCart = () => {

    if (!cart.length) {

        showNotification("Your cart is already empty.");

        return;

    }


    if (!confirm("Are you sure you want to clear your cart?")) {

        return;

    }


    cart = [];

    resetCoupon();

    saveCart();

    updateCart();

    showNotification("Cart cleared.");

};


// =========================================================
// 17. UPDATE CART DISPLAY
// =========================================================

const updateCart = () => {

    if (!cartItems) return;

    cartItems.replaceChildren();


    // Empty cart message

    if (!cart.length) {

        const empty = document.createElement("p");

        empty.className = "empty-cart";

        empty.textContent =
            "Your cart is empty. Start ordering!";

        cartItems.appendChild(empty);

    }


    // Display cart items

    cart.forEach(item => {

        const row = document.createElement("div");

        row.className = "cart-item";

        row.innerHTML = `

            <div class="cart-item-info">

                <h4></h4>

                <p></p>

                <strong></strong>

            </div>

            <div class="quantity-controls">

                <button
                    type="button"
                    class="decrease-quantity"
                    data-food-id="${item.id}"
                >
                    −
                </button>

                <span>${item.quantity}</span>

                <button
                    type="button"
                    class="increase-quantity"
                    data-food-id="${item.id}"
                >
                    +
                </button>

            </div>

            <button
                type="button"
                class="remove-item-btn"
                data-food-id="${item.id}"
            >
                Remove
            </button>

        `;


        row.querySelector("h4").textContent = item.name;

        row.querySelector("p").textContent =
            `₹${item.price.toFixed(2)} × ${item.quantity}`;

        row.querySelector("strong").textContent =
            `₹${(item.price * item.quantity).toFixed(2)}`;


        cartItems.appendChild(row);

    });


    // Calculate bill

    const subtotal = calculateSubtotal();

    const discountedSubtotal = Math.max(
        0,
        subtotal - discountAmount
    );

    const gst = calculateGST(discountedSubtotal);

    const total = discountedSubtotal + gst;


    // Calculate total quantity

    const quantity = cart.reduce(

        (sum, item) => sum + item.quantity,

        0

    );


    // Update cart count

    if (cartCount) {

        cartCount.textContent = quantity;

    }

    if (cartItemCount) {

        cartItemCount.textContent =
            `${quantity} ${quantity === 1 ? "Item" : "Items"}`;

    }


    // Update bill values

    if (subtotalElement) {

        subtotalElement.textContent =
            `₹${subtotal.toFixed(2)}`;

    }

    if (gstElement) {

        gstElement.textContent =
            `₹${gst.toFixed(2)}`;

    }

    if (discountElement) {

        discountElement.textContent =
            `-₹${discountAmount.toFixed(2)}`;

    }

    if (totalElement) {

        totalElement.textContent =
            `₹${total.toFixed(2)}`;

    }


    // Dispatch custom event

    document.dispatchEvent(

        new CustomEvent("cartUpdated", {

            detail: {

                itemCount: quantity,

                subtotal: subtotal,

                total: total

            }

        })

    );

};


// =========================================================
// 18. COUPON SYSTEM
// =========================================================

const applyCoupon = () => {

    if (!couponInput) return;

    const code = couponInput.value.trim().toUpperCase();

    const subtotal = calculateSubtotal();


    if (subtotal === 0) {

        showNotification("Add food before applying a coupon.");

        return;

    }


    // 10% discount

    if (code === "SNACK10") {

        appliedCoupon = "SNACK10";

        discountAmount = calculateDiscount(subtotal, 10);

    }


    // 20% discount

    else if (code === "CAMPUS20") {

        if (subtotal < 500) {

            if (couponMessage) {

                couponMessage.textContent =
                    "Minimum order amount is ₹500.";

            }

            return;

        }

        appliedCoupon = "CAMPUS20";

        discountAmount = calculateDiscount(subtotal, 20);

    }


    // Invalid coupon

    else {

        if (couponMessage) {

            couponMessage.textContent =
                "Invalid coupon code.";

        }

        return;

    }


    if (couponMessage) {

        couponMessage.textContent =
            `${appliedCoupon} applied successfully!`;

    }


    updateCart();

    showNotification(`${appliedCoupon} discount applied.`);

};


// =========================================================
// 19. SEARCH FOOD
// =========================================================

const searchFood = () => {

    const query = searchInput

        ? searchInput.value.trim().toLowerCase()

        : "";


    const category = categoryFilter

        ? categoryFilter.value

        : "all";


    const filtered = foodItems.filter(food =>

        food.name.toLowerCase().includes(query) &&

        (

            category === "all" ||

            food.category === category

        )

    );


    displayFoodItems(filtered);

};


// =========================================================
// 20. FILTER BY CATEGORY
// =========================================================

const filterByCategory = category => {

    if (categoryFilter) {

        categoryFilter.value = category;

    }

    searchFood();

    $("menu")?.scrollIntoView({

        behavior: "smooth"

    });

};


// =========================================================
// 21. CHECKOUT
// =========================================================

const openCheckout = () => {

    if (!cart.length) {

        showNotification("Your cart is empty.");

        return;

    }

    $("checkout")?.scrollIntoView({

        behavior: "smooth"

    });

    $("customerName")?.focus({

        preventScroll: true

    });

};


// =========================================================
// 22. PLACE ORDER
// =========================================================

const placeOrder = event => {

    event.preventDefault();


    if (!cart.length) {

        alert("Your cart is empty!");

        return;

    }


    if (!checkoutForm || !checkoutForm.reportValidity()) {

        return;

    }


    const name = $("customerName")?.value.trim() || "Student";

    const pickup = $("pickupTime")?.value || "Not selected";


    const subtotal = calculateSubtotal();

    const gst = calculateGST(

        Math.max(0, subtotal - discountAmount)

    );


    const total =

        Math.max(0, subtotal - discountAmount) + gst;


    const accepted = confirm(`

Order Summary

Customer: ${name}

Total: ₹${total.toFixed(2)}

Place this order?

    `);


    if (!accepted) return;


    // Generate order ID

    const orderId = $("orderId");

    if (orderId) {

        orderId.textContent =
            `SS${Date.now().toString().slice(-8)}`;

    }


    // Display customer information

    if ($("confirmedCustomer")) {

        $("confirmedCustomer").textContent = name;

    }

    if ($("confirmedAmount")) {

        $("confirmedAmount").textContent =
            `₹${total.toFixed(2)}`;

    }

    if ($("confirmedPickup")) {

        $("confirmedPickup").textContent = pickup;

    }


    // Display confirmation

    $("orderConfirmation")?.classList.add("show");


    // Clear cart

    cart = [];

    resetCoupon();

    saveCart();

    updateCart();

    checkoutForm.reset();


    $("orderConfirmation")?.scrollIntoView({

        behavior: "smooth"

    });


    showNotification(
        "Your demo order has been placed successfully!"
    );

};


// =========================================================
// 23. ORDER AGAIN
// =========================================================

const orderAgain = () => {

    $("orderConfirmation")?.classList.remove("show");

    $("menu")?.scrollIntoView({

        behavior: "smooth"

    });

};


// =========================================================
// 24. MOBILE NAVIGATION
// =========================================================

const toggleMobileMenu = () => {

    $$(".nav-links")?.classList.toggle("active");

};


// =========================================================
// 25. BACK TO TOP
// =========================================================

const backToTop = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// =========================================================
// 26. TYPEWRITER EFFECT
// =========================================================

function startTypewriter() {

    const textElement = document.getElementById("typewriterText");

    if (!textElement) return;

    const text = "Say Bye-Bye to Your Cravings!";

    let index = 0;
    let deleting = false;

    function type() {

        if (!deleting) {
            // Type the text slowly
            textElement.textContent = text.substring(0, index + 1);
            index++;

            if (index === text.length) {
                deleting = true;

                // Wait before deleting
                setTimeout(type, 2000);
                return;
            }

        } else {
            // Delete the text slowly
            textElement.textContent = text.substring(0, index - 1);
            index--;

            if (index === 0) {
                deleting = false;
            }
        }

        // Typing and deleting speed
        setTimeout(type, deleting ? 150 : 200);
    }

    type();
}


// =========================================================
// 27. JAVASCRIPT LAB - VARIABLES AND SCOPE
// =========================================================

const variableScopeDemo = () => {

    var canteenName = WEBSITE_NAME;

    let studentName = "Student";

    const tax = "5%";


    let output = `

        var (function scope): ${canteenName}<br>

        let (block scope): ${studentName}<br>

        const (block scope): ${tax}

    `;


    if (true) {

        let blockMessage =
            "Accessible inside this block";

        output += `<br>${blockMessage}`;

    }


    const localDemo = () => {

        return "Function-local variable is accessible inside its function.";

    };


    output += `<br>${localDemo()}`;


    const result = $("variableOutput");

    if (result) {

        result.innerHTML = output;

    }

};


// =========================================================
// 28. JAVASCRIPT LAB - FUNCTION TYPES
// =========================================================


// Function declaration

function declarationDemo() {

    return "Function declaration executed.";

}


// Function expression

const expressionDemo = function () {

    return "Function expression executed.";

};


// Arrow function

const arrowDemo = () => {

    return "Arrow function executed.";

};


// Anonymous function

const anonymousDemo = function () {

    return "Anonymous function executed.";

};


// IIFE

const iifeResult = (() => {

    return "IIFE executed immediately.";

})();


// Display function results

const showFunctionResult = message => {

    const output = $("functionOutput");

    if (output) {

        output.textContent = message;

    }

};


// =========================================================
// 29. JAVASCRIPT LAB - EVENTS
// =========================================================


// Inline event

const inlineEventDemo = () => {

    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            "Inline onclick event executed.";

    }

};


// DOM event

const domEventDemo = () => {

    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            "DOM onclick property executed.";

    }

};


// Event box click

const eventBoxClickHandler = () => {

    if ($("eventOutput")) {

        $("eventOutput").textContent =
            "Event box click listener executed.";

    }

};


// Mouse events

const mouseEventDemo = () => {

    const box = $("eventBox");

    if (!box || mouseHandlersAdded) return;


    box.addEventListener("mouseenter", () => {

        box.textContent =
            "Mouse entered the event box!";

    });


    box.addEventListener("mouseleave", () => {

        box.textContent =
            "Move your mouse here!";

    });


    mouseHandlersAdded = true;


    if ($("eventOutput")) {

        $("eventOutput").textContent =
            "Move your mouse over and out of the event box.";

    }

};


// Keyboard events

const keyboardEventDemo = () => {

    const input = $("eventInput");

    if (!input) return;

    input.focus();

    if ($("eventOutput")) {

        $("eventOutput").textContent =
            "Type in the input box to see keyboard events.";

    }

};


// Add event listener

const addEventBoxListener = () => {

    const box = $("eventBox");

    if (!box) return;


    if (eventBoxHandler) {

        box.removeEventListener(
            "click",
            eventBoxHandler
        );

    }


    eventBoxHandler = eventBoxClickHandler;

    box.addEventListener(
        "click",
        eventBoxHandler
    );


    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            "Listener added. Click the event box.";

    }

};


// Remove event listener

const removeEventBoxListener = () => {

    const box = $("eventBox");


    if (box && eventBoxHandler) {

        box.removeEventListener(
            "click",
            eventBoxHandler
        );

    }


    eventBoxHandler = null;


    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            "Click listener removed.";

    }

};


// Automatically add food

const autoAddToCart = () => {

    const firstFood = foodItems[0];

    addToCart(firstFood.id);


    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            `${firstFood.name} was automatically added to cart.`;

    }

};


// Custom event

const customEventDemo = () => {

    document.dispatchEvent(

        new CustomEvent("snackCustomMessage", {

            detail: {

                message:
                    "Custom event successfully triggered!"

            }

        })

    );

};


// =========================================================
// 30. POPUP BOXES
// =========================================================

const alertDemo = () => {

    alert("Welcome to SNACK SACK!");

    if ($("popupOutput")) {

        $("popupOutput").textContent =
            "Alert popup displayed.";

    }

};


const confirmDemo = () => {

    const answer = confirm(
        "Do you want to continue?"
    );


    if ($("popupOutput")) {

        $("popupOutput").textContent = answer

            ? "You selected OK."

            : "You selected Cancel.";

    }

};


const promptDemo = () => {

    const name = prompt("Enter your name:");


    if ($("popupOutput")) {

        $("popupOutput").textContent =

            name && name.trim()

                ? `Welcome, ${name.trim()}!`

                : "No name entered.";

    }

};


// =========================================================
// 31. EVENT LISTENERS
// =========================================================


// Category buttons

document.querySelectorAll("[data-category]")

    .forEach(button => {

        button.addEventListener("click", () => {

            filterByCategory(button.dataset.category);

        });

    });


// Add to cart buttons

document.addEventListener("click", event => {

    const button = event.target.closest(
        ".add-to-cart-btn"
    );

    if (button) {

        addToCart(button.dataset.foodId);

    }

});


// Cart buttons

cartItems?.addEventListener("click", event => {

    const button = event.target.closest(
        "button[data-food-id]"
    );

    if (!button) return;


    const id = button.dataset.foodId;


    if (button.classList.contains("increase-quantity")) {

        increaseQuantity(id);

    }

    else if (button.classList.contains("decrease-quantity")) {

        decreaseQuantity(id);

    }

    else if (button.classList.contains("remove-item-btn")) {

        removeFromCart(id);

    }

});


// Search

searchInput?.addEventListener("input", searchFood);

categoryFilter?.addEventListener("change", searchFood);

$("searchButton")?.addEventListener("click", searchFood);


// Coupon

$("applyCoupon")?.addEventListener(
    "click",
    applyCoupon
);


// Offer coupon buttons

document.querySelectorAll("[data-coupon]")

    .forEach(button => {

        button.addEventListener("click", () => {

            if (couponInput) {

                couponInput.value = button.dataset.coupon;

                applyCoupon();

                $("cart")?.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });


// Checkout

checkoutButton?.addEventListener(
    "click",
    openCheckout
);


$("clearCartButton")?.addEventListener(
    "click",
    clearCart
);


checkoutForm?.addEventListener(
    "submit",
    placeOrder
);


// Navigation

$("menuToggle")?.addEventListener(
    "click",
    toggleMobileMenu
);


document.querySelectorAll(".nav-links a")

    .forEach(link => {

        link.addEventListener("click", () => {

            $$(".nav-links")?.classList.remove("active");

        });

    });


// Cart navigation

$("cartButton")?.addEventListener("click", () => {

    $("cart")?.scrollIntoView({

        behavior: "smooth"

    });

});


// New order

$("newOrderButton")?.addEventListener(
    "click",
    orderAgain
);


// Back to top

$("backToTop")?.addEventListener(
    "click",
    backToTop
);


// =========================================================
// 32. LAB BUTTON EVENTS
// =========================================================


// Variable scope

$("variableButton")?.addEventListener(
    "click",
    variableScopeDemo
);


// Function declaration

$("functionDeclarationButton")?.addEventListener(
    "click",
    () => showFunctionResult(declarationDemo())
);


// Function expression

$("functionExpressionButton")?.addEventListener(
    "click",
    () => showFunctionResult(expressionDemo())
);


// Arrow function

$("arrowFunctionButton")?.addEventListener(
    "click",
    () => showFunctionResult(arrowDemo())
);


// Anonymous function

$("anonymousFunctionButton")?.addEventListener(
    "click",
    () => showFunctionResult(anonymousDemo())
);


// IIFE

$("iifeButton")?.addEventListener(
    "click",
    () => showFunctionResult(iifeResult)
);


// Mouse event

$("mouseEventButton")?.addEventListener(
    "click",
    mouseEventDemo
);


// Keyboard event

$("keyboardEventButton")?.addEventListener(
    "click",
    keyboardEventDemo
);


// Input event

$("eventInput")?.addEventListener("input", event => {

    if ($("eventOutput")) {

        $("eventOutput").textContent =
            `Input event: ${event.target.value}`;

    }

});


// Keydown event

$("eventInput")?.addEventListener("keydown", event => {

    if ($("eventOutput")) {

        $("eventOutput").textContent =
            `Key pressed: ${event.key}`;

    }

});


// Trigger button

$("triggerButton")?.addEventListener(
    "click",
    inlineEventDemo
);


// DOM event

if ($("domEventButton")) {

    $("domEventButton").onclick = domEventDemo;

}


// Add listener

$("listenerButton")?.addEventListener(
    "click",
    addEventBoxListener
);


// Remove listener

$("removeListenerButton")?.addEventListener(
    "click",
    removeEventBoxListener
);


// Automatic cart

$("autoCartButton")?.addEventListener(
    "click",
    autoAddToCart
);


// Custom event

$("customEventButton")?.addEventListener(
    "click",
    customEventDemo
);


// Alert

$("alertButton")?.addEventListener(
    "click",
    alertDemo
);


// Confirm

$("confirmButton")?.addEventListener(
    "click",
    confirmDemo
);


// Prompt

$("promptButton")?.addEventListener(
    "click",
    promptDemo
);


// =========================================================
// 33. CUSTOM EVENTS
// =========================================================


// Custom message event

document.addEventListener(
    "snackCustomMessage",
    event => {

        if ($("triggerOutput")) {

            $("triggerOutput").textContent =
                event.detail.message;

        }

    }
);


// Cart updated event

document.addEventListener(
    "cartUpdated",
    event => {

        console.log(
            "Cart updated:",
            event.detail
        );

    }
);


// =========================================================
// 34. WINDOW EVENTS
// =========================================================


// Scroll event

window.addEventListener("scroll", () => {

    const button = $("backToTop");

    if (button) {

        button.classList.toggle(
            "visible",
            window.scrollY > 300
        );

    }

});


// Resize event

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {

        $$(".nav-links")?.classList.remove("active");

    }

});


// =========================================================
// 35. PARTICLES.JS BACKGROUND
// =========================================================
function initializeParticles() {

    if (typeof particlesJS === "undefined") {
        console.error("Particles.js not loaded!");
        return;
    }

    particlesJS("particles-js", {

        particles: {
            number: {
                value: 100,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#ffffff"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.6,
                random: true
            },

            size: {
                value: 3,
                random: true
            },

            // CONNECTING LINES
            line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.25,
                width: 1
            },

            // FLOATING MOVEMENT
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },

        interactivity: {
            detect_on: "window",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                }
            },

            modes: {
                grab: {
                    distance: 180,
                    line_linked: {
                        opacity: 0.7
                    }
                },

                push: {
                    particles_nb: 5
                }
            }
        },

        retina_detect: true
    });
}
// =========================================================
// 36. INITIALIZE WEBSITE
// =========================================================

const initializeWebsite = () => {

    console.log(
        `${WEBSITE_NAME} loaded successfully.`
    );


    // Display food menu

    displayFoodItems();


    // Display special food items

    displaySpecials();


    // Update shopping cart

    updateCart();


    // Start typewriter effect

    startTypewriter();


    // Start particle background

    initializeParticles();


};


// =========================================================
// 37. START WEBSITE
// =========================================================

initializeWebsite();


// =========================================================
// END OF SNACK SACK JAVASCRIPT
// =========================================================