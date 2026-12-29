/* =====================================================
   SNACK SACK - COMPLETE JAVASCRIPT
   College Canteen Ordering System
   Frontend Only
   ===================================================== */

"use strict";

// =====================================================
// 1. APPLICATION DATA
// =====================================================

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


// =====================================================
// 2. VARIABLES
// =====================================================

let cart = [];
let appliedCoupon = "";
let discountAmount = 0;

let eventBoxHandler = null;
let mouseHandlersAdded = false;


// =====================================================
// 3. SELECT HTML ELEMENTS
// =====================================================

// Arrow functions

const $ = id => document.getElementById(id);

const $$ = selector => document.querySelector(selector);


const foodContainer = $("foodContainer");
const specialContainer = $("specialContainer");

const cartItems = $("cartItems");
const cartCount = $("cartCount");
const cartItemCount = $("cartItemCount");

const subtotalElement = $("subtotal");
const gstElement = $("gstAmount");
const discountElement = $("discountAmount");
const totalElement = $("finalTotal");

const searchInput = $("searchInput");
const categoryFilter = $("categoryFilter");

const couponInput = $("couponInput");
const couponMessage = $("couponMessage");

const checkoutForm = $("checkoutForm");
const checkoutButton = $("checkoutButton");


// =====================================================
// 4. LOCAL STORAGE
// =====================================================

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


// =====================================================
// 5. DISPLAY FOOD MENU
// =====================================================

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

    const img = card.querySelector("img");

    img.addEventListener("error", () => {

        img.src = "https://placehold.co/700x450?text=SNACK+SACK";

    }, { once: true });

    return card;

};


// Display all food items

const displayFoodItems = (items = foodItems) => {

    if (!foodContainer) return;

    foodContainer.replaceChildren();

    items.forEach(food => {

        foodContainer.appendChild(
            createFoodCard(food)
        );

    });

    const noFoodMessage = $("noFoodMessage");

    if (noFoodMessage) {

        noFoodMessage.hidden = items.length !== 0;

    }

};


// Display popular food items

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


// =====================================================
// 6. CART OPERATIONS
// =====================================================

// Calculate subtotal

const calculateSubtotal = () =>

    cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


// Calculate GST

const calculateGST = amount =>

    amount * GST_RATE;


// Calculate discount

const calculateDiscount = (amount, percentage) =>

    amount * percentage / 100;


// Notification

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


// Reset coupon

const resetCoupon = () => {

    appliedCoupon = "";

    discountAmount = 0;

    if (couponMessage) {

        couponMessage.textContent = "";

    }

};


// Add food to cart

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


// Increase quantity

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


// Decrease quantity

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


// Remove item

const removeFromCart = id => {

    cart = cart.filter(
        item => item.id !== Number(id)
    );

    resetCoupon();

    saveCart();

    updateCart();

    showNotification("Item removed from cart.");

};


// Clear cart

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


// =====================================================
// 7. UPDATE CART DISPLAY
// =====================================================

const updateCart = () => {

    if (!cartItems) return;

    cartItems.replaceChildren();

    if (!cart.length) {

        const empty = document.createElement("p");

        empty.className = "empty-cart";

        empty.textContent =
            "Your cart is empty. Start ordering!";

        cartItems.appendChild(empty);

    }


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


    // Update bill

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


    // Custom event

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


// =====================================================
// 8. COUPON SYSTEM
// =====================================================

const applyCoupon = () => {

    if (!couponInput) return;

    const code = couponInput.value.trim().toUpperCase();

    const subtotal = calculateSubtotal();

    if (subtotal === 0) {

        showNotification("Add food before applying a coupon.");

        return;

    }


    if (code === "SNACK10") {

        appliedCoupon = "SNACK10";

        discountAmount = calculateDiscount(subtotal, 10);

    }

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

    else {

        if (couponMessage) {

            couponMessage.textContent = "Invalid coupon code.";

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


// =====================================================
// 9. SEARCH AND CATEGORY FILTER
// =====================================================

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


const filterByCategory = category => {

    if (categoryFilter) {

        categoryFilter.value = category;

    }

    searchFood();

    $("menu")?.scrollIntoView({
        behavior: "smooth"
    });

};


// =====================================================
// 10. CHECKOUT
// =====================================================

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


// Place order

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


    const accepted = confirm(

        `Order Summary

Customer: ${name}

Total: ₹${total.toFixed(2)}

Place this order?`

    );

    if (!accepted) return;


    // Generate order ID

    $("orderId").textContent =
        `SS${Date.now().toString().slice(-8)}`;

    $("confirmedCustomer").textContent = name;

    $("confirmedAmount").textContent =
        `₹${total.toFixed(2)}`;

    $("confirmedPickup").textContent = pickup;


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


// Order again

const orderAgain = () => {

    $("orderConfirmation")?.classList.remove("show");

    $("menu")?.scrollIntoView({
        behavior: "smooth"
    });

};


// =====================================================
// 11. MOBILE NAVIGATION
// =====================================================

const toggleMobileMenu = () => {

    $$(".nav-links")?.classList.toggle("active");

};


// =====================================================
// 12. BACK TO TOP
// =====================================================

const backToTop = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// =====================================================
// 13. JAVASCRIPT LAB - VARIABLES AND SCOPE
// =====================================================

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

        let blockMessage = "Accessible inside this block";

        output += `<br>${blockMessage}`;

    }


    const localDemo = () => {

        return "Function-local variable is accessible inside its function.";

    };


    output += `<br>${localDemo()}`;

    $("variableOutput").innerHTML = output;

};


// =====================================================
// 14. JAVASCRIPT LAB - FUNCTION TYPES
// =====================================================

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


// =====================================================
// 15. JAVASCRIPT LAB - EVENTS
// =====================================================

const inlineEventDemo = () => {

    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            "Inline onclick event executed.";

    }

};


const domEventDemo = () => {

    if ($("triggerOutput")) {

        $("triggerOutput").textContent =
            "DOM onclick property executed.";

    }

};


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

        box.textContent = "Mouse entered the event box!";

    });

    box.addEventListener("mouseleave", () => {

        box.textContent = "Move your mouse here!";

    });

    mouseHandlersAdded = true;

    $("eventOutput").textContent =
        "Move your mouse over and out of the event box.";

};


// Keyboard events

const keyboardEventDemo = () => {

    const input = $("eventInput");

    if (!input) return;

    input.focus();

    $("eventOutput").textContent =
        "Type in the input box to see keyboard events.";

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

    $("triggerOutput").textContent =
        "Listener added. Click the event box.";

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

    $("triggerOutput").textContent =
        "Click listener removed.";

};


// Automatically add food

const autoAddToCart = () => {

    const firstFood = foodItems[0];

    addToCart(firstFood.id);

    $("triggerOutput").textContent =
        `${firstFood.name} was automatically added to cart.`;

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


// =====================================================
// 16. POPUP BOXES
// =====================================================

const alertDemo = () => {

    alert("Welcome to SNACK SACK!");

    $("popupOutput").textContent =
        "Alert popup displayed.";

};


const confirmDemo = () => {

    const answer = confirm(
        "Do you want to continue?"
    );

    $("popupOutput").textContent = answer
        ? "You selected OK."
        : "You selected Cancel.";

};


const promptDemo = () => {

    const name = prompt("Enter your name:");

    $("popupOutput").textContent =

        name && name.trim()
            ? `Welcome, ${name.trim()}!`
            : "No name entered.";

};


// =====================================================
// 17. EVENT LISTENERS
// =====================================================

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


$("cartButton")?.addEventListener("click", () => {

    $("cart")?.scrollIntoView({
        behavior: "smooth"
    });

});


$("newOrderButton")?.addEventListener(
    "click",
    orderAgain
);


$("backToTop")?.addEventListener(
    "click",
    backToTop
);


// =====================================================
// 18. LAB BUTTON EVENTS
// =====================================================

$("variableButton")?.addEventListener(
    "click",
    variableScopeDemo
);


$("functionDeclarationButton")?.addEventListener(
    "click",
    () => showFunctionResult(declarationDemo())
);


$("functionExpressionButton")?.addEventListener(
    "click",
    () => showFunctionResult(expressionDemo())
);


$("arrowFunctionButton")?.addEventListener(
    "click",
    () => showFunctionResult(arrowDemo())
);


$("anonymousFunctionButton")?.addEventListener(
    "click",
    () => showFunctionResult(anonymousDemo())
);


$("iifeButton")?.addEventListener(
    "click",
    () => showFunctionResult(iifeResult)
);


$("mouseEventButton")?.addEventListener(
    "click",
    mouseEventDemo
);


$("keyboardEventButton")?.addEventListener(
    "click",
    keyboardEventDemo
);


$("eventInput")?.addEventListener("input", event => {

    $("eventOutput").textContent =
        `Input event: ${event.target.value}`;

});


$("eventInput")?.addEventListener("keydown", event => {

    $("eventOutput").textContent =
        `Key pressed: ${event.key}`;

});


$("triggerButton")?.addEventListener(
    "click",
    inlineEventDemo
);


$("domEventButton") && (

    $("domEventButton").onclick = domEventDemo

);


$("listenerButton")?.addEventListener(
    "click",
    addEventBoxListener
);


$("removeListenerButton")?.addEventListener(
    "click",
    removeEventBoxListener
);


$("autoCartButton")?.addEventListener(
    "click",
    autoAddToCart
);


$("customEventButton")?.addEventListener(
    "click",
    customEventDemo
);


$("alertButton")?.addEventListener(
    "click",
    alertDemo
);


$("confirmButton")?.addEventListener(
    "click",
    confirmDemo
);


$("promptButton")?.addEventListener(
    "click",
    promptDemo
);


// =====================================================
// 19. CUSTOM EVENTS
// =====================================================

document.addEventListener(
    "snackCustomMessage",
    event => {

        $("triggerOutput").textContent =
            event.detail.message;

    }
);


document.addEventListener(
    "cartUpdated",
    event => {

        console.log("Cart updated:", event.detail);

    }
);


// =====================================================
// 20. WINDOW EVENTS
// =====================================================

window.addEventListener("scroll", () => {

    const button = $("backToTop");

    if (button) {

        button.classList.toggle(
            "visible",
            window.scrollY > 300
        );

    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {

        $$(".nav-links")?.classList.remove("active");

    }

});


// =====================================================
// 21. INITIALIZE WEBSITE
// =====================================================

const initializeWebsite = () => {

    console.log(
        `${WEBSITE_NAME} loaded successfully.`
    );

    displayFoodItems();

    displaySpecials();

    updateCart();

};


// Start website

initializeWebsite();

// =====================================
// PARTICLES.JS - ENTIRE WEBSITE
// =====================================

if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {
            number: {
                value: 55,
                density: {
                    enable: true,
                    value_area: 900
                }
            },

            color: {
                value: "#ff6b35"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.4,
                random: true
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#ff6b35",
                opacity: 0.25,
                width: 1
            },

            move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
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
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.6
                    }
                },

                push: {
                    particles_nb: 4
                }
            }
        },

        retina_detect: true
    });

}