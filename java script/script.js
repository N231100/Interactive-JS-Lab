// ======================================================
// SNACK SACK - JAVASCRIPT
// College Canteen Ordering System
// Frontend Only - HTML, CSS and JavaScript
// ======================================================


// ======================================================
// 1. VARIABLES
// ======================================================

// const: Values that should not be reassigned
const WEBSITE_NAME = "SNACK SACK";
const GST_RATE = 0.05;

// let: Values that can change
let cart = [];
let appliedCoupon = "";
let discountAmount = 0;
let orderCount = 0;

// Load saved cart from localStorage
try {
    cart = JSON.parse(localStorage.getItem("snackSackCart")) || [];
} catch (error) {
    cart = [];
}


// ======================================================
// 2. FOOD MENU - ARRAY OF OBJECTS
// ======================================================

// Food details are stored as JavaScript objects.
// Later, this array can be replaced with backend API data.

const foodItems = [

    {
        id: 1,
        name: "Veg Fried Rice",
        category: "Chinese",
        price: 80,
        image: "images/noodles.jpg",
        description: "Delicious vegetable fried rice.",
        popular: true
    },

    {
        id: 2,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 150,
        image: "images/biryani.jpg",
        description: "Authentic spicy chicken biryani.",
        popular: true
    },

    {
        id: 3,
        name: "Masala Dosa",
        category: "South Indian",
        price: 60,
        image: "images/dosa.jpg",
        description: "Crispy dosa with tasty potato masala.",
        popular: true
    },

    {
        id: 4,
        name: "Sandwich",
        category: "Sandwiches",
        price: 50,
        image: "images/sandwich.jpg",
        description: "Fresh and delicious vegetable sandwich.",
        popular: false
    },

    {
        id: 5,
        name: "Fresh Juice",
        category: "Beverages",
        price: 40,
        image: "images/juice.jpg",
        description: "Refreshing fresh fruit juice.",
        popular: false
    },

    {
        id: 6,
        name: "Classic Burger",
        category: "Burgers",
        price: 90,
        image: "images/burger.jpg",
        description: "Juicy burger with fresh vegetables.",
        popular: true
    },

    {
        id: 7,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 130,
        image: "images/pizza.jpg",
        description: "Cheesy pizza with delicious toppings.",
        popular: true
    },

    {
        id: 8,
        name: "Veg Noodles",
        category: "Chinese",
        price: 90,
        image: "images/noodles.jpg",
        description: "Hot and spicy vegetable noodles.",
        popular: false
    },

    {
        id: 9,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 70,
        image: "images/dessert.jpg",
        description: "Soft and delicious chocolate cake.",
        popular: false
    },

    {
        id: 10,
        name: "Double Cheese Burger",
        category: "Burgers",
        price: 120,
        image: "images/burger.jpg",
        description: "Double cheese burger for extra cravings.",
        popular: false
    },

    {
        id: 11,
        name: "Paneer Biryani",
        category: "Biryani",
        price: 120,
        image: "images/biryani.jpg",
        description: "Flavorful paneer biryani.",
        popular: false
    },

    {
        id: 12,
        name: "Cold Coffee",
        category: "Beverages",
        price: 60,
        image: "images/juice.jpg",
        description: "Chilled and creamy cold coffee.",
        popular: false
    }

];


// ======================================================
// 3. SELECT HTML ELEMENTS
// ======================================================

const foodContainer = document.getElementById("foodContainer");
const specialContainer = document.getElementById("specialContainer");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gstAmount");
const discountElement = document.getElementById("discountAmount");
const totalElement = document.getElementById("totalAmount");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const couponInput = document.getElementById("couponInput");
const applyCouponButton = document.getElementById("applyCoupon");

const checkoutButton = document.getElementById("checkoutButton");
const clearCartButton = document.getElementById("clearCartButton");

const checkoutForm = document.getElementById("checkoutForm");


// ======================================================
// 4. DISPLAY FOOD ITEMS
// ======================================================

function displayFoodItems(items = foodItems) {

    if (!foodContainer) return;

    foodContainer.innerHTML = "";

    if (items.length === 0) {

        const noFoodMessage = document.getElementById("noFoodMessage");

        if (noFoodMessage) {
            noFoodMessage.hidden = false;
        }

        return;

    }

    const noFoodMessage = document.getElementById("noFoodMessage");

    if (noFoodMessage) {
        noFoodMessage.hidden = true;
    }

    items.forEach(function (food) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `

            <img src="${food.image}"
                 alt="${food.name}"
                 onerror="this.src='images/hero-food.jpg'">

            <div class="food-card-content">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="food-price">
                    ₹${food.price}
                </div>

                <button
                    class="add-to-cart-btn"
                    data-food-id="${food.id}">

                    Add to Cart

                </button>

            </div>

        `;

        foodContainer.appendChild(foodCard);

    });

}


// ======================================================
// 5. DISPLAY TODAY'S SPECIALS
// ======================================================

function displaySpecials() {

    if (!specialContainer) return;

    specialContainer.innerHTML = "";

    const specialFoods = foodItems.filter(function (food) {
        return food.popular === true;
    });

    specialFoods.forEach(function (food) {

        const card = document.createElement("div");

        card.className = "special-card";

        card.innerHTML = `

            <img src="${food.image}"
                 alt="${food.name}"
                 onerror="this.src='images/hero-food.jpg'">

            <h3>${food.name}</h3>

            <p>Only ₹${food.price}</p>

            <button
                class="add-to-cart-btn"
                data-food-id="${food.id}">

                Order Now

            </button>

        `;

        specialContainer.appendChild(card);

    });

}


// ======================================================
// 6. ADD FOOD TO CART
// ======================================================

function addToCart(foodId) {

    const selectedFood = foodItems.find(function (food) {
        return food.id === Number(foodId);
    });

    if (!selectedFood) return;

    const existingItem = cart.find(function (item) {
        return item.id === selectedFood.id;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            image: selectedFood.image,
            quantity: 1

        });

    }

    appliedCoupon = "";
    discountAmount = 0;

    saveCart();

    updateCart();

    showNotification(selectedFood.name + " added to cart!");

}


// ======================================================
// 7. INCREASE FOOD QUANTITY
// ======================================================

function increaseQuantity(foodId) {

    const item = cart.find(function (food) {
        return food.id === Number(foodId);
    });

    if (item) {

        item.quantity++;

        appliedCoupon = "";
        discountAmount = 0;

        saveCart();

        updateCart();

    }

}


// ======================================================
// 8. DECREASE FOOD QUANTITY
// ======================================================

function decreaseQuantity(foodId) {

    const item = cart.find(function (food) {
        return food.id === Number(foodId);
    });

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {

        removeFromCart(foodId);

        return;

    }

    appliedCoupon = "";
    discountAmount = 0;

    saveCart();

    updateCart();

}


// ======================================================
// 9. REMOVE FOOD FROM CART
// ======================================================

function removeFromCart(foodId) {

    cart = cart.filter(function (item) {
        return item.id !== Number(foodId);
    });

    appliedCoupon = "";
    discountAmount = 0;

    saveCart();

    updateCart();

    showNotification("Item removed from cart.");

}


// ======================================================
// 10. CLEAR COMPLETE CART
// ======================================================

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty!");

        return;

    }

    const confirmation = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (confirmation) {

        cart = [];

        appliedCoupon = "";
        discountAmount = 0;

        saveCart();

        updateCart();

        showNotification("Your cart has been cleared.");

    }

}


// ======================================================
// 11. SAVE CART USING LOCAL STORAGE
// ======================================================

function saveCart() {

    localStorage.setItem(
        "snackSackCart",
        JSON.stringify(cart)
    );

}


// ======================================================
// 12. CALCULATE SUBTOTAL
// FUNCTION DECLARATION
// ======================================================

function calculateSubtotal() {

    let subtotal = 0;

    cart.forEach(function (item) {

        subtotal += item.price * item.quantity;

    });

    return subtotal;

}


// ======================================================
// 13. CALCULATE GST
// FUNCTION EXPRESSION
// ======================================================

const calculateGST = function (amount) {

    return amount * GST_RATE;

};


// ======================================================
// 14. DISCOUNT CALCULATION
// ARROW FUNCTION
// ======================================================

const calculateDiscount = (amount, percentage) => {

    return amount * percentage / 100;

};


// ======================================================
// 15. UPDATE CART DISPLAY
// ======================================================

function updateCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Start ordering!
            </p>
        `;

    }

    cart.forEach(function (item) {

        const cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        cartRow.innerHTML = `

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${item.price} × ${item.quantity}</p>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

            </div>

            <div class="quantity-controls">

                <button
                    class="decrease-quantity"
                    data-food-id="${item.id}">

                    -

                </button>

                <span>${item.quantity}</span>

                <button
                    class="increase-quantity"
                    data-food-id="${item.id}">

                    +

                </button>

            </div>

            <button
                class="remove-item-btn"
                data-food-id="${item.id}">

                Remove

            </button>

        `;

        cartItems.appendChild(cartRow);

    });


    // Calculate bill

    const subtotal = calculateSubtotal();

    const gst = calculateGST(
        Math.max(0, subtotal - discountAmount)
    );

    const total = Math.max(0, subtotal - discountAmount) + gst;


    // Update cart count

    const totalQuantity = cart.reduce(function (total, item) {

        return total + item.quantity;

    }, 0);


    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    const cartItemCount = document.getElementById("cartItemCount");

    if (cartItemCount) {
        cartItemCount.textContent = totalQuantity;
    }


    // Update bill values

    if (subtotalElement) {
        subtotalElement.textContent = "₹" + subtotal.toFixed(2);
    }

    if (gstElement) {
        gstElement.textContent = "₹" + gst.toFixed(2);
    }

    if (discountElement) {
        discountElement.textContent = "-₹" + discountAmount.toFixed(2);
    }

    if (totalElement) {
        totalElement.textContent = "₹" + total.toFixed(2);
    }

    // Custom event: cart updated

    document.dispatchEvent(

        new CustomEvent("cartUpdated", {

            detail: {
                itemCount: totalQuantity,
                subtotal: subtotal,
                total: total
            }

        })

    );

}


// ======================================================
// 16. APPLY COUPON
// ======================================================

function applyCoupon() {

    const couponCode = couponInput.value.trim().toUpperCase();

    const subtotal = calculateSubtotal();

    if (subtotal === 0) {

        alert("Add food items before applying a coupon.");

        return;

    }

    if (couponCode === "SNACK10") {

        appliedCoupon = "SNACK10";

        discountAmount = calculateDiscount(subtotal, 10);

        alert("Congratulations! 10% discount applied.");

    }

    else if (couponCode === "CAMPUS20") {

        if (subtotal >= 500) {

            appliedCoupon = "CAMPUS20";

            discountAmount = calculateDiscount(subtotal, 20);

            alert("Congratulations! 20% discount applied.");

        } else {

            alert("CAMPUS20 requires a minimum order of ₹500.");

            return;

        }

    }

    else {

        alert("Invalid coupon code!");

        return;

    }

    saveCart();

    updateCart();

}


// ======================================================
// 17. SEARCH FOOD ITEMS
// INPUT EVENT
// ======================================================

function searchFood() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filteredFoods = foodItems.filter(function (food) {

        const matchesName = food.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            food.category.toLowerCase() === selectedCategory.toLowerCase();

        return matchesName && matchesCategory;

    });

    displayFoodItems(filteredFoods);

}


// ======================================================
// 18. FILTER BY CATEGORY
// ======================================================

function filterByCategory(category) {

    if (categoryFilter) {

        categoryFilter.value = category;

    }

    searchFood();

    const menuSection = document.getElementById("menu");

    if (menuSection) {

        menuSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// ======================================================
// 19. NOTIFICATION FUNCTION
// ======================================================

function showNotification(message) {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.timer);

    notification.timer = setTimeout(function () {

        notification.classList.remove("show");

    }, 2500);

}


// ======================================================
// 20. CHECKOUT BUTTON
// ======================================================

function openCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const checkoutSection = document.getElementById("checkout");

    if (checkoutSection) {

        checkoutSection.classList.add("show");

        checkoutSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// ======================================================
// 21. PLACE ORDER
// CONFIRM + PROMPT + ALERT
// ======================================================

function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const subtotal = calculateSubtotal();

    const gst = calculateGST(
        Math.max(0, subtotal - discountAmount)
    );

    const finalAmount =
        Math.max(0, subtotal - discountAmount) + gst;


    // Get customer details

    const customerNameInput = document.getElementById("customerName");

    const customerEmailInput = document.getElementById("customerEmail");

    const customerPhoneInput = document.getElementById("customerPhone");

    const pickupTimeInput = document.getElementById("pickupTime");

    const customerName = customerNameInput
        ? customerNameInput.value.trim()
        : "";


    if (!customerName) {

        alert("Please enter your name.");

        return;

    }


    // Confirm before placing order

    const confirmation = confirm(

        "Order Summary\n\n" +

        "Customer: " + customerName + "\n" +

        "Total Amount: ₹" + finalAmount.toFixed(2) + "\n\n" +

        "Do you want to place this order?"

    );


    if (!confirmation) {

        alert("Order cancelled.");

        return;

    }


    // Assignment demonstration: prompt popup

    const promptName = prompt(
        "Enter your name to confirm your order:",
        customerName
    );

    if (promptName === null || promptName.trim() === "") {

        alert("Order cancelled. Please enter your name.");

        return;

    }


    // Generate order ID

    orderCount++;

    const orderID = "SS" + Date.now().toString().slice(-8);


    // Display order confirmation

    const orderConfirmation = document.getElementById("orderConfirmation");

    const orderIdElement = document.getElementById("orderId");

    const confirmationCustomer = document.getElementById("confirmationCustomer");

    const confirmationAmount = document.getElementById("confirmationAmount");

    const confirmationPickup = document.getElementById("confirmationPickup");


    if (orderIdElement) {
        orderIdElement.textContent = orderID;
    }

    if (confirmationCustomer) {
        confirmationCustomer.textContent = promptName.trim();
    }

    if (confirmationAmount) {
        confirmationAmount.textContent = "₹" + finalAmount.toFixed(2);
    }

    if (confirmationPickup && pickupTimeInput) {
        confirmationPickup.textContent = pickupTimeInput.value;
    }


    if (orderConfirmation) {

        orderConfirmation.classList.add("show");

        orderConfirmation.scrollIntoView({
            behavior: "smooth"
        });

    }


    // Clear cart after successful order

    cart = [];

    appliedCoupon = "";

    discountAmount = 0;

    saveCart();

    updateCart();

    if (checkoutForm) {
        checkoutForm.reset();
    }

    if (couponInput) {
        couponInput.value = "";
    }


    alert(
        "Thank you, " + promptName.trim() +
        "! Your SNACK SACK order has been placed successfully."
    );

}


// ======================================================
// 22. ORDER AGAIN
// ======================================================

function orderAgain() {

    const orderConfirmation = document.getElementById("orderConfirmation");

    if (orderConfirmation) {

        orderConfirmation.classList.remove("show");

    }

    const menuSection = document.getElementById("menu");

    if (menuSection) {

        menuSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// ======================================================
// 23. MOBILE NAVIGATION
// ======================================================

function toggleMobileMenu() {

    const navLinks = document.querySelector(".nav-links");

    if (navLinks) {

        navLinks.classList.toggle("active");

    }

}


// ======================================================
// 24. BACK TO TOP
// ======================================================

function backToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// ======================================================
// 25. JAVASCRIPT VARIABLES AND SCOPE DEMO
// ======================================================

function variableScopeDemo() {

    var canteenName = "SNACK SACK";

    let studentName = "Student";

    const tax = "5%";

    let output = "";

    output += "var: " + canteenName + "<br>";

    output += "let: " + studentName + "<br>";

    output += "const: " + tax + "<br>";

    // Block scope demonstration

    if (true) {

        let blockMessage = "Inside block";

        output += "Block scope: " + blockMessage + "<br>";

    }

    // Function scope demonstration

    function localDemo() {

        let localMessage = "Inside function";

        return localMessage;

    }

    output += "Function scope: " + localDemo();

    const result = document.getElementById("variableOutput");

    if (result) {

        result.innerHTML = output;

    }

}


// ======================================================
// 26. JAVASCRIPT FUNCTIONS DEMO
// ======================================================


// Function declaration

function declarationDemo() {

    return "Function Declaration executed!";

}


// Function expression

const expressionDemo = function () {

    return "Function Expression executed!";

};


// Arrow function

const arrowDemo = () => {

    return "Arrow Function executed!";

};


// Anonymous function

const anonymousDemo = function () {

    return "Anonymous Function executed!";

};


// IIFE - Immediately Invoked Function Expression

const iifeResult = (function () {

    return "IIFE executed immediately!";

})();


// Display function examples

function functionDemo() {

    const output = document.getElementById("functionOutput");

    if (!output) return;

    output.innerHTML = `

        ${declarationDemo()}<br>

        ${expressionDemo()}<br>

        ${arrowDemo()}<br>

        ${anonymousDemo()}<br>

        ${iifeResult}

    `;

}


// ======================================================
// 27. JAVASCRIPT EVENTS DEMO
// ======================================================


// Inline event handling

function inlineEventDemo() {

    const output = document.getElementById("eventOutput");

    if (output) {

        output.textContent = "Inline onclick event executed!";

    }

}


// DOM event property

function domEventDemo() {

    const output = document.getElementById("eventOutput");

    if (output) {

        output.textContent = "DOM event property executed!";

    }

}


// addEventListener example

function listenerDemo() {

    const eventBox = document.getElementById("eventBox");

    if (!eventBox) return;

    eventBox.addEventListener("click", function () {

        const output = document.getElementById("eventOutput");

        if (output) {

            output.textContent = "addEventListener executed!";

        }

    });

}


// removeEventListener example

function removeListenerDemo() {

    const eventBox = document.getElementById("eventBox");

    if (!eventBox) return;

    eventBox.removeEventListener("click", eventBoxClickHandler);

    const output = document.getElementById("eventOutput");

    if (output) {

        output.textContent = "Event listener removal attempted.";

    }

}


// Named handler for removing listeners

function eventBoxClickHandler() {

    const output = document.getElementById("eventOutput");

    if (output) {

        output.textContent = "Event box clicked!";

    }

}


// Mouse event

function mouseEventDemo() {

    const eventBox = document.getElementById("eventBox");

    if (!eventBox) return;

    eventBox.addEventListener("mouseover", function () {

        eventBox.style.background = "#ffd6c2";

        eventBox.textContent = "Mouse is over the event box!";

    });

    eventBox.addEventListener("mouseout", function () {

        eventBox.style.background = "#fff0e8";

        eventBox.textContent = "Move your mouse here!";

    });

}


// Keyboard event

function keyboardEventDemo() {

    const keyboardInput = document.getElementById("keyboardInput");

    const output = document.getElementById("eventOutput");

    if (!keyboardInput || !output) return;

    keyboardInput.addEventListener("keydown", function (event) {

        output.textContent = "Key pressed: " + event.key;

    });

}


// ======================================================
// 28. JAVASCRIPT EVENT TRIGGERS
// ======================================================


// Programmatically trigger click

function autoAddToCart() {

    const firstFoodButton = document.querySelector(
        "#foodContainer .add-to-cart-btn"
    );

    if (firstFoodButton) {

        firstFoodButton.click();

    } else {

        alert("No food item is available.");

    }

}


// Custom event listener

document.addEventListener("cartUpdated", function (event) {

    console.log("Custom Event: Cart Updated!");

    console.log(event.detail);

});


// Dispatch custom event manually

function customEventDemo() {

    const customEvent = new CustomEvent("snackMessage", {

        detail: {

            message: "Welcome to SNACK SACK!",

            time: new Date().toLocaleTimeString()

        }

    });

    document.dispatchEvent(customEvent);

}


// Listen for custom event

document.addEventListener("snackMessage", function (event) {

    const output = document.getElementById("eventOutput");

    if (output) {

        output.textContent = event.detail.message +
            " Time: " + event.detail.time;

    }

});


// ======================================================
// 29. JAVASCRIPT POPUP BOXES
// ======================================================


// Alert popup

function alertDemo() {

    alert("Welcome to SNACK SACK!");

}


// Confirm popup

function confirmDemo() {

    const answer = confirm("Do you want to continue?");

    if (answer) {

        alert("You clicked OK!");

    } else {

        alert("You clicked Cancel!");

    }

}


// Prompt popup

function promptDemo() {

    const name = prompt("Enter your name:");

    const output = document.getElementById("popupOutput");

    if (output) {

        if (name !== null && name.trim() !== "") {

            output.textContent = "Welcome, " + name + "!";

        } else {

            output.textContent = "No name entered.";

        }

    }

}


// ======================================================
// 30. CATEGORY BUTTON EVENTS
// ======================================================

document.querySelectorAll("[data-category]").forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.dataset.category;

        filterByCategory(category);

    });

});


// ======================================================
// 31. ADD TO CART EVENT
// EVENT DELEGATION
// ======================================================

document.addEventListener("click", function (event) {

    const addButton = event.target.closest(".add-to-cart-btn");

    if (addButton) {

        const foodId = addButton.dataset.foodId;

        if (foodId) {

            addToCart(foodId);

        }

    }

});


// ======================================================
// 32. CART BUTTON EVENTS
// ======================================================

if (cartItems) {

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const foodId = button.dataset.foodId;

        if (button.classList.contains("increase-quantity")) {

            increaseQuantity(foodId);

        }

        else if (button.classList.contains("decrease-quantity")) {

            decreaseQuantity(foodId);

        }

        else if (button.classList.contains("remove-item-btn")) {

            removeFromCart(foodId);

        }

    });

}


// ======================================================
// 33. SEARCH AND FILTER EVENTS
// ======================================================

if (searchInput) {

    searchInput.addEventListener("input", searchFood);

}

if (categoryFilter) {

    categoryFilter.addEventListener("change", searchFood);

}

const searchButton = document.getElementById("searchButton");

if (searchButton) {

    searchButton.addEventListener("click", searchFood);

}


// ======================================================
// 34. COUPON EVENTS
// ======================================================

if (applyCouponButton) {

    applyCouponButton.addEventListener("click", applyCoupon);

}

document.querySelectorAll("[data-coupon]").forEach(function (button) {

    button.addEventListener("click", function () {

        const coupon = button.dataset.coupon;

        if (couponInput) {

            couponInput.value = coupon;

            applyCoupon();

        }

    });

});


// ======================================================
// 35. CHECKOUT EVENTS
// ======================================================

if (checkoutButton) {

    checkoutButton.addEventListener("click", openCheckout);

}

if (clearCartButton) {

    clearCartButton.addEventListener("click", clearCart);

}

if (checkoutForm) {

    checkoutForm.addEventListener("submit", placeOrder);

}


// ======================================================
// 36. NAVIGATION EVENTS
// ======================================================

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {

    menuToggle.addEventListener("click", toggleMobileMenu);

}


document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        const navLinks = document.querySelector(".nav-links");

        if (navLinks) {

            navLinks.classList.remove("active");

        }

    });

});


const cartButton = document.getElementById("cartButton");

if (cartButton) {

    cartButton.addEventListener("click", function () {

        const cartSection = document.getElementById("cart");

        if (cartSection) {

            cartSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}


// ======================================================
// 37. ORDER AGAIN BUTTON
// ======================================================

const orderAgainButton = document.getElementById("orderAgainButton");

if (orderAgainButton) {

    orderAgainButton.addEventListener("click", orderAgain);

}


// ======================================================
// 38. BACK TO TOP EVENT
// ======================================================

const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {

    backToTopButton.addEventListener("click", backToTop);

}


// ======================================================
// 39. LABORATORY BUTTON EVENTS
// ======================================================


// Variables and scope

const variableButton = document.getElementById("variableDemoButton");

if (variableButton) {

    variableButton.addEventListener("click", variableScopeDemo);

}


// Functions

const functionButton = document.getElementById("functionDemoButton");

if (functionButton) {

    functionButton.addEventListener("click", functionDemo);

}


// DOM event property demonstration

const domEventButton = document.getElementById("domEventButton");

if (domEventButton) {

    domEventButton.onclick = domEventDemo;

}


// Add event listener button

const addListenerButton = document.getElementById("addListenerButton");

if (addListenerButton) {

    addListenerButton.addEventListener("click", function () {

        const eventBox = document.getElementById("eventBox");

        if (eventBox) {

            eventBox.addEventListener("click", eventBoxClickHandler);

        }

        const output = document.getElementById("eventOutput");

        if (output) {

            output.textContent = "Click the event box now.";

        }

    });

}


// Remove event listener button

const removeListenerButton = document.getElementById("removeListenerButton");

if (removeListenerButton) {

    removeListenerButton.addEventListener("click", removeListenerDemo);

}


// Auto add to cart

const autoAddButton = document.getElementById("autoAddButton");

if (autoAddButton) {

    autoAddButton.addEventListener("click", autoAddToCart);

}


// Custom event

const customEventButton = document.getElementById("customEventButton");

if (customEventButton) {

    customEventButton.addEventListener("click", customEventDemo);

}


// Mouse event

const mouseEventButton = document.getElementById("mouseEventButton");

if (mouseEventButton) {

    mouseEventButton.addEventListener("click", mouseEventDemo);

}


// Keyboard event

const keyboardInput = document.getElementById("keyboardInput");

if (keyboardInput) {

    keyboardInput.addEventListener("keydown", function (event) {

        const output = document.getElementById("eventOutput");

        if (output) {

            output.textContent = "You pressed: " + event.key;

        }

    });

}


// Popup demonstrations

const alertButton = document.getElementById("alertDemoButton");

if (alertButton) {

    alertButton.addEventListener("click", alertDemo);

}

const confirmButton = document.getElementById("confirmDemoButton");

if (confirmButton) {

    confirmButton.addEventListener("click", confirmDemo);

}

const promptButton = document.getElementById("promptDemoButton");

if (promptButton) {

    promptButton.addEventListener("click", promptDemo);

}


// ======================================================
// 40. WINDOW AND DOCUMENT EVENTS
// ======================================================


// DOMContentLoaded event

document.addEventListener("DOMContentLoaded", function () {

    console.log("SNACK SACK website loaded successfully!");

});


// Window scroll event

window.addEventListener("scroll", function () {

    if (backToTopButton) {

        if (window.scrollY > 300) {

            backToTopButton.style.display = "block";

        } else {

            backToTopButton.style.display = "none";

        }

    }

});


// Window resize event

window.addEventListener("resize", function () {

    console.log("Window size changed.");

});


// ======================================================
// 41. INITIALIZE WEBSITE
// IIFE - IMMEDIATELY INVOKED FUNCTION
// ======================================================

(function initializeWebsite() {

    console.log("Welcome to " + WEBSITE_NAME);

    displayFoodItems();

    displaySpecials();

    updateCart();

    // Hide back-to-top button initially

    if (backToTopButton) {

        backToTopButton.style.display = "none";

    }

})();