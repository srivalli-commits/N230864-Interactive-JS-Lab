"use strict";

// ==========================================
// GLOBAL VARIABLES
// ==========================================

const canteenName = "RGUKT Canteen";
const gstRate = 0.05;

let cartItems = [];
let orderNumber = 101;


// ==========================================
// 1. VARIABLES AND SCOPE
// ==========================================

const variableButton = document.getElementById("variableButton");
const variableOutput = document.getElementById("variableOutput");

variableButton.addEventListener("click", function () {

    let result = "GLOBAL SCOPE\n";
    result += "Canteen Name: " + canteenName + "\n";
    result += "GST Rate: " + (gstRate * 100) + "%\n\n";

    var foodName = "Veg Meals";
    var foodName = "Andhra Chicken Biryani";

    result += "VAR VARIABLE\n";
    result += "Food Name: " + foodName + "\n\n";

    let quantity = 2;
    quantity = 3;

    result += "LET VARIABLE\n";
    result += "Quantity: " + quantity + "\n\n";

    const foodPrice = 100;

    result += "CONST VARIABLE\n";
    result += "Food Price: ₹" + foodPrice + "\n\n";

    function showFunctionScope() {
        var billAmount = 300;
        return "Function-scoped variable: ₹" + billAmount;
    }

    result += "FUNCTION SCOPE\n";
    result += showFunctionScope() + "\n\n";

    result += "BLOCK SCOPE\n";

    if (true) {
        let discount = 20;
        const tax = 15;

        result += "Discount: ₹" + discount + "\n";
        result += "Tax: ₹" + tax + "\n";
    }

    function outerFunction() {
        let total = 500;

        function innerFunction() {
            return total;
        }

        return innerFunction();
    }

    result += "\nLEXICAL SCOPE\n";
    result += "Inner function accessing outer variable: ₹";
    result += outerFunction();

    variableOutput.textContent = result;
    console.log(result);

});


// ==========================================
// 2. JAVASCRIPT FUNCTIONS
// ==========================================

const functionButton = document.getElementById("functionButton");
const functionOutput = document.getElementById("functionOutput");

function calculateTotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function (amount) {
    return amount * gstRate;
};

const calculateDiscount = (amount) => {
    return amount * 0.10;
};

function welcomeCustomer(name) {
    return "Welcome, " + name + "!";
}

function showWelcomeMessage() {
    return "Welcome to RGUKT Canteen!";
}

functionButton.addEventListener("click", function () {

    let result = "";

    result += "1. FUNCTION DECLARATION\n";
    result += "Price: ₹100\n";
    result += "Quantity: 2\n";
    result += "Total: ₹" + calculateTotal(100, 2) + "\n\n";

    result += "2. FUNCTION EXPRESSION\n";
    result += "Amount: ₹500\n";
    result += "GST: ₹" + calculateGST(500).toFixed(2) + "\n\n";

    result += "3. ARROW FUNCTION\n";
    result += "Amount: ₹500\n";
    result += "Discount: ₹" + calculateDiscount(500).toFixed(2) + "\n\n";

    const anonymousResult = function () {
        return "Anonymous function executed successfully.";
    };

    result += "4. ANONYMOUS FUNCTION\n";
    result += anonymousResult() + "\n\n";

    const iifeResult = (function () {
        return "Immediately Invoked Function executed successfully.";
    })();

    result += "5. IIFE\n";
    result += iifeResult + "\n\n";

    result += "6. FUNCTION WITH PARAMETERS\n";
    result += welcomeCustomer("Student") + "\n\n";

    result += "7. FUNCTION WITHOUT PARAMETERS\n";
    result += showWelcomeMessage() + "\n\n";

    result += "8. FUNCTION WITH RETURN VALUE\n";
    result += "Returned value: " + calculateTotal(50, 3) + "\n\n";

    function processOrder(callback) {
        return callback("Andhra Meals");
    }

    result += "9. CALLBACK FUNCTION\n";
    result += processOrder(function (item) {
        return item + " processed successfully.";
    });

    functionOutput.textContent = result;
    console.log(result);

});


// ==========================================
// 3. JAVASCRIPT EVENTS
// ==========================================

// MOUSE EVENTS

const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");

mouseBox.addEventListener("click", function () {
    mouseOutput.textContent = "Click event triggered successfully!";
});

mouseBox.addEventListener("dblclick", function () {
    mouseOutput.textContent = "Double-click event triggered!";
});

mouseBox.addEventListener("mouseover", function () {
    mouseBox.style.backgroundColor = "#D8F0E8";
    mouseOutput.textContent = "Mouseover event triggered!";
});

mouseBox.addEventListener("mouseout", function () {
    mouseBox.style.backgroundColor = "#FFF3D9";
    mouseOutput.textContent = "Mouseout event triggered!";
});

mouseBox.addEventListener("mousedown", function () {
    mouseOutput.textContent = "Mousedown event triggered!";
});

mouseBox.addEventListener("mouseup", function () {
    mouseOutput.textContent = "Mouseup event triggered!";
});


// KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function (event) {
    keyboardOutput.textContent =
        "Keydown event triggered.\nKey pressed: " + event.key;
});

keyboardInput.addEventListener("keyup", function (event) {
    keyboardOutput.textContent =
        "Keyup event triggered.\nKey released: " + event.key +
        "\nEntered text: " + keyboardInput.value;
});


// FORM EVENTS

const demoForm = document.getElementById("demoForm");
const demoName = document.getElementById("demoName");
const formOutput = document.getElementById("formOutput");

demoName.addEventListener("focus", function () {
    formOutput.textContent = "Focus event: Input field selected.";
});

demoName.addEventListener("blur", function () {
    formOutput.textContent = "Blur event: Input field lost focus.";
});

demoName.addEventListener("input", function () {
    formOutput.textContent =
        "Input event triggered.\nCurrent value: " + demoName.value;
});

demoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = demoName.value.trim();

    if (name === "") {
        formOutput.textContent = "Please enter your name.";
        return;
    }

    formOutput.textContent =
        "Form submitted successfully!\nWelcome, " + name + "!";

    demoForm.reset();
});


// ==========================================
// 3A. EVENT TRIGGERING METHODS
// ==========================================

const triggerOutput = document.getElementById("triggerOutput");

const actualAddButton = document.getElementById("actualAddButton");

actualAddButton.addEventListener("click", function () {
    triggerOutput.textContent =
        "Click event triggered successfully!\n" +
        "The button's click handler executed.";
});

const autoAddButton = document.getElementById("autoAddButton");

autoAddButton.addEventListener("click", function () {
    actualAddButton.click();

    triggerOutput.textContent =
        "click() method executed successfully!\n" +
        "The button was clicked automatically.";
});

const listenerButton = document.getElementById("listenerButton");
const listenerTarget = document.getElementById("listenerTarget");

let listenerActive = false;

function handleListenerClick() {
    triggerOutput.textContent =
        "addEventListener() executed successfully!\n" +
        "The Test Event Listener button was clicked.";
}

listenerButton.addEventListener("click", function () {

    if (listenerActive) {
        triggerOutput.textContent = "Event listener is already active.";
        return;
    }

    listenerTarget.addEventListener("click", handleListenerClick);
    listenerActive = true;

    triggerOutput.textContent =
        "Event listener added successfully.\n" +
        "Now click the Test Event Listener button.";

});

const removeListenerButton = document.getElementById("removeListenerButton");

removeListenerButton.addEventListener("click", function () {

    if (!listenerActive) {
        triggerOutput.textContent = "No active event listener to remove.";
        return;
    }

    listenerTarget.removeEventListener("click", handleListenerClick);
    listenerActive = false;

    triggerOutput.textContent =
        "removeEventListener() executed successfully!";

});

const dispatchButton = document.getElementById("dispatchButton");

dispatchButton.addEventListener("click", function () {
    const event = new Event("canteenEvent");
    document.dispatchEvent(event);
});

document.addEventListener("canteenEvent", function () {
    triggerOutput.textContent =
        "dispatchEvent() executed successfully!\n" +
        "The canteenEvent was dispatched and received.";
});

const customEventButton = document.getElementById("customEventButton");

customEventButton.addEventListener("click", function () {

    const customEvent = new CustomEvent("foodOrderEvent", {
        detail: {
            message: "Custom event triggered successfully!",
            food: "Andhra Meals"
        }
    });

    document.dispatchEvent(customEvent);

});

document.addEventListener("foodOrderEvent", function (event) {
    triggerOutput.textContent =
        "CustomEvent() executed successfully!\n" +
        event.detail.message + "\n" +
        "Food: " + event.detail.food;
});


// ==========================================
// 4. JAVASCRIPT POPUP BOXES
// ==========================================

const popupOutput = document.getElementById("popupOutput");

document.getElementById("alertButton")
    .addEventListener("click", function () {
        alert("Welcome to " + canteenName + "!");
        popupOutput.textContent = "Alert box displayed successfully.";
    });

document.getElementById("confirmButton")
    .addEventListener("click", function () {

        const answer = confirm("Do you want to continue?");

        if (answer) {
            popupOutput.textContent =
                "You clicked OK.\nOperation confirmed.";
        } else {
            popupOutput.textContent =
                "You clicked Cancel.\nOperation cancelled.";
        }

    });

document.getElementById("promptButton")
    .addEventListener("click", function () {

        const name = prompt("Please enter your name:");

        if (name === null) {
            popupOutput.textContent = "You cancelled the prompt.";
        } else if (name.trim() === "") {
            popupOutput.textContent = "You did not enter a name.";
        } else {
            popupOutput.textContent = "Hello, " + name.trim() + "!";
        }

    });
    // ==========================================
// 5. ANDHRA FOOD ITEMS AND PRICES
// ==========================================

const foodItems = [
    {
        id: 1,
        name: "Andhra Veg Meals",
        category: "meals",
        price: 100,
        description: "Traditional Andhra vegetarian meals.",
        image: "images/andhra-veg-meals.jpg"
    },
    {
        id: 2,
        name: "Andhra Chicken Biryani",
        category: "meals",
        price: 180,
        description: "Spicy Andhra-style chicken biryani.",
        image: "images/andhra-chicken-biryani.jpg"
    },
    {
        id: 4,
        name: "Pesarattu",
        category: "snacks",
        price: 60,
        description: "Traditional green gram dosa.",
        image: "images/peasarattu.jpg"
    },
    {
        id: 5,
        name: "Punugulu",
        category: "snacks",
        price: 50,
        description: "Crispy Andhra snack.",
        image: "images/punugulu.jpg"
    },
    {
        id: 7,
        name: "Bellam Sunnundalu",
        category: "sweets",
        price: 100,
        description: "Traditional sweet made with jaggery.",
        image: "images/bellam-sunnundalu.jpg"
    },
    {
        id: 8,
        name: "Pootharekulu",
        category: "sweets",
        price: 80,
        description: "Famous Andhra sweet.",
        image: "images/pootharekulu.jpg"
    },
    {
        id: 14,
        name: "Fresh Lime Juice",
        category: "drinks",
        price: 35,
        description: "Refreshing fresh lime juice.",
        image: "images/fresh-lime-juice.jpg"
    },
    {
        id: 15,
        name: "Mango Juice",
        category: "drinks",
        price: 50,
        description: "Fresh mango juice.",
        image: "images/mango-juice.jpg"
    },
    {
        id: 11,
        name: "Gongura Pickle",
        category: "pickles",
        price: 70,
        description: "Traditional spicy gongura pickle.",
        image: "images/gongura-pickle.jpg"
    },
    {
        id: 12,
        name: "Kandi Podi",
        category: "pickles",
        price: 60,
        description: "Traditional Andhra kandi podi.",
        image: "images/kandhi Podi.jpg"
    }
];


// ==========================================
// 5A. HTML ELEMENTS
// ==========================================

const foodMenu = document.getElementById("foodMenu");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartContainer = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");
const discountElement = document.getElementById("discount");
const gstElement = document.getElementById("gst");
const totalElement = document.getElementById("total");

const orderOutput = document.getElementById("orderOutput");


// ==========================================
// 5B. DISPLAY FOOD ITEMS WITH IMAGES
// ==========================================

function displayFoodItems(items) {

    foodMenu.innerHTML = "";

    if (items.length === 0) {
        foodMenu.textContent =
            "No food items found. Try another search.";
        return;
    }

    items.forEach(function (item) {

        const card = document.createElement("div");
        card.setAttribute("data-aos","fade-up");
        card.className = "food-card";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.className = "food-image";

        image.onerror = function () {
            this.alt = "Image not found: " + item.name;
        };

        const name = document.createElement("h3");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.className = "category";
        category.textContent = item.category;

        const description = document.createElement("p");
        description.textContent = item.description;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + item.price;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Add to Cart";

        button.addEventListener("click", function () {
            addToCart(item.id);
        });

        card.append(
            image,
            name,
            category,
            description,
            price,
            button
        );

        foodMenu.appendChild(card);
        

    });
}


// ==========================================
// 5C. SEARCH AND CATEGORY FILTER
// ==========================================

function filterFoodItems() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredItems = foodItems.filter(function (item) {

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayFoodItems(filteredItems);

}

searchInput.addEventListener("input", filterFoodItems);
categoryFilter.addEventListener("change", filterFoodItems);


// ==========================================
// 5D. ADD FOOD TO CART
// ==========================================

function addToCart(itemId) {

    const selectedItem = foodItems.find(function (item) {
        return item.id === itemId;
    });

    if (!selectedItem) {
        orderOutput.textContent = "Food item not found.";
        return;
    }

    const existingItem = cartItems.find(function (item) {
        return item.id === itemId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            id: selectedItem.id,
            name: selectedItem.name,
            price: selectedItem.price,
            quantity: 1
        });
    }

    renderCart();

    orderOutput.textContent =
        selectedItem.name + " added to cart successfully.";

}


// ==========================================
// 5E. CHANGE QUANTITY
// ==========================================

function changeQuantity(itemId, change) {

    const selectedItem = cartItems.find(function (item) {
        return item.id === itemId;
    });

    if (!selectedItem) return;

    selectedItem.quantity += change;

    if (selectedItem.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        renderCart();
    }

}


// ==========================================
// 5F. REMOVE ITEM FROM CART
// ==========================================

function removeFromCart(itemId) {

    const removedItem = cartItems.find(function (item) {
        return item.id === itemId;
    });

    cartItems = cartItems.filter(function (item) {
        return item.id !== itemId;
    });

    renderCart();

    if (removedItem) {
        orderOutput.textContent =
            removedItem.name + " removed from cart.";
    }

}


// ==========================================
// 5G. CALCULATE SUBTOTAL
// ==========================================

function calculateSubtotal() {

    let subtotal = 0;

    cartItems.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    return subtotal;

}


// ==========================================
// 5H. CALCULATE DISCOUNT, GST AND TOTAL
// ==========================================

function calculateBill() {

    const subtotal = calculateSubtotal();

    const discount =
        subtotal >= 500 ? subtotal * 0.10 : 0;

    const taxableAmount = subtotal - discount;
    const gst = taxableAmount * gstRate;
    const total = taxableAmount + gst;

    return {
        subtotal: subtotal,
        discount: discount,
        gst: gst,
        total: total
    };

}


// ==========================================
// 5I. DISPLAY CART AND BILL
// ==========================================

function renderCart() {

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {

        cartContainer.textContent = "Your cart is empty.";

    } else {

        cartItems.forEach(function (item) {

            const row = document.createElement("div");
            row.className = "cart-row";

            const details = document.createElement("div");
            details.className = "cart-item-details";

            const name = document.createElement("strong");
            name.textContent = item.name;

            const price = document.createElement("small");
            price.textContent =
                "Price: ₹" + item.price +
                " | Quantity: " + item.quantity;

            details.append(name, price);

            const controls = document.createElement("div");
            controls.className = "quantity-controls";

            const decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.textContent = "-";

            decreaseButton.addEventListener("click", function () {
                changeQuantity(item.id, -1);
            });

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.textContent = "+";

            increaseButton.addEventListener("click", function () {
                changeQuantity(item.id, 1);
            });

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.textContent = "Remove";
            removeButton.className = "remove-button";

            removeButton.addEventListener("click", function () {
                removeFromCart(item.id);
            });

            controls.append(
                decreaseButton,
                quantity,
                increaseButton,
                removeButton
            );

            row.append(details, controls);
            cartContainer.appendChild(row);

        });

    }

    const bill = calculateBill();

    subtotalElement.textContent = bill.subtotal.toFixed(2);
    discountElement.textContent = bill.discount.toFixed(2);
    gstElement.textContent = bill.gst.toFixed(2);
    totalElement.textContent = bill.total.toFixed(2);

}


// ==========================================
// 5J. CHECKOUT
// ==========================================

const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", function () {

    if (cartItems.length === 0) {
        orderOutput.textContent =
            "Your cart is empty. Please add food items first.";
        return;
    }

    const bill = calculateBill();

    let result = "ORDER PLACED SUCCESSFULLY!\n";
    result += "Order Number: " + orderNumber + "\n";
    result += "Canteen: " + canteenName + "\n\n";
    result += "ORDER DETAILS\n";

    cartItems.forEach(function (item) {
        result += item.name + " x " + item.quantity +
            " = ₹" + (item.price * item.quantity).toFixed(2) + "\n";
    });

    result += "\nSubtotal: ₹" + bill.subtotal.toFixed(2);
    result += "\nDiscount: ₹" + bill.discount.toFixed(2);
    result += "\nGST: ₹" + bill.gst.toFixed(2);
    result += "\nTotal: ₹" + bill.total.toFixed(2);

    orderOutput.textContent = result;

    orderNumber++;
    cartItems = [];
    renderCart();

});


// ==========================================
// 5K. CLEAR CART
// ==========================================

const clearCartButton = document.getElementById("clearCartButton");

clearCartButton.addEventListener("click", function () {

    cartItems = [];
    renderCart();

    orderOutput.textContent = "Cart cleared successfully.";

});


// ==========================================
// INITIAL DISPLAY
// ==========================================

displayFoodItems(foodItems);
renderCart();
//Gsap animations
gsap.from("h1",{
    duration:1,
    y:-50,
    opacity:0,
    ease:"bounce"
});

gsap.from("button",{
    duration:0.6,
    scale:0.8,
    opacity:0,
    stagger:0.1,
    delay:0.5
});
//aos
AOS.init({
    duration:1000,
    once:true,
    offset:100
});
//vanta
VANTA.NET({
    el:"#vanta-bg",
    mouseControls:true,
    touchControls:true,
    gyroControls:false,
    minHeight:200.00,
    minWidth:200.00,
    scale:1.00,
    scaleMobile:1.00,
    color:0x2196FF,
    backgroundColor:0x101B3D,
    points:10.00,
    maxDistance:20.00,
    spacing:18.00
});
// Particles

particlesJS("particles-js", {
    particles: {
        number: {
            value: 60,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#1e097e"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.9,
            random:false
        },
        size: {
            value: 4,
            random: true
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#1e097e",
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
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
                    opacity: 0.7
                }
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});