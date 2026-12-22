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

    // VAR example
    var foodName = "Veg Meals";
    var foodName = "Andhra Chicken Biryani";

    result += "VAR VARIABLE\n";
    result += "Food Name: " + foodName + "\n\n";

    // LET example
    let quantity = 2;
    quantity = 3;

    result += "LET VARIABLE\n";
    result += "Quantity: " + quantity + "\n\n";

    // CONST example
    const foodPrice = 100;

    result += "CONST VARIABLE\n";
    result += "Food Price: ₹" + foodPrice + "\n\n";

    // Function scope
    function showFunctionScope() {

        var billAmount = 300;

        return "Function-scoped variable: ₹" + billAmount;
    }

    result += "FUNCTION SCOPE\n";
    result += showFunctionScope() + "\n\n";

    // Block scope
    result += "BLOCK SCOPE\n";

    if (true) {

        let discount = 20;
        const tax = 15;

        result += "Discount: ₹" + discount + "\n";
        result += "Tax: ₹" + tax + "\n";
    }

    // Lexical scope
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


// Function declaration
function calculateTotal(price, quantity) {

    return price * quantity;
}


// Function expression
const calculateGST = function (amount) {

    return amount * gstRate;
};


// Arrow function
const calculateDiscount = (amount) => {

    return amount * 0.10;
};


// Function with parameters
function welcomeCustomer(name) {

    return "Welcome, " + name + "!";
}


// Function without parameters
function showWelcomeMessage() {

    return "Welcome to RGUKT Canteen!";
}


// Execute function examples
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


    result += "4. ANONYMOUS FUNCTION\n";

    const anonymousResult = function () {

        return "Anonymous function executed successfully.";
    };

    result += anonymousResult() + "\n\n";


    result += "5. IIFE\n";

    const iifeResult = (function () {

        return "Immediately Invoked Function executed successfully.";

    })();

    result += iifeResult + "\n\n";


    result += "6. FUNCTION WITH PARAMETERS\n";
    result += welcomeCustomer("Student") + "\n\n";


    result += "7. FUNCTION WITHOUT PARAMETERS\n";
    result += showWelcomeMessage() + "\n\n";


    result += "8. FUNCTION WITH RETURN VALUE\n";
    result += "Returned value: " + calculateTotal(50, 3) + "\n\n";


    result += "9. CALLBACK FUNCTION\n";

    function processOrder(callback) {

        return callback("Andhra Meals");
    }

    result += processOrder(function (item) {

        return item + " processed successfully.";
    });

    functionOutput.textContent = result;

    console.log(result);
});


// ==========================================
// 3. JAVASCRIPT EVENTS
// ==========================================


// A. MOUSE EVENTS

const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");


// Click event
mouseBox.addEventListener("click", function () {

    mouseOutput.textContent =
        "Click event triggered successfully!";
});


// Double-click event
mouseBox.addEventListener("dblclick", function () {

    mouseOutput.textContent =
        "Double-click event triggered!";
});


// Mouseover event
mouseBox.addEventListener("mouseover", function () {

    mouseBox.style.backgroundColor = "#D8F0E8";

    mouseOutput.textContent =
        "Mouseover event triggered!";
});


// Mouseout event
mouseBox.addEventListener("mouseout", function () {

    mouseBox.style.backgroundColor = "#FFF3D9";

    mouseOutput.textContent =
        "Mouseout event triggered!";
});


// Mousedown event
mouseBox.addEventListener("mousedown", function () {

    mouseOutput.textContent =
        "Mousedown event triggered!";
});


// Mouseup event
mouseBox.addEventListener("mouseup", function () {

    mouseOutput.textContent =
        "Mouseup event triggered!";
});


// B. KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");


// Keydown event
keyboardInput.addEventListener("keydown", function (event) {

    keyboardOutput.textContent =
        "Keydown event triggered.\n" +
        "Key pressed: " + event.key;
});


// Keyup event
keyboardInput.addEventListener("keyup", function (event) {

    keyboardOutput.textContent =
        "Keyup event triggered.\n" +
        "Key released: " + event.key + "\n" +
        "Entered text: " + keyboardInput.value;
});


// C. FORM EVENTS

const demoForm = document.getElementById("demoForm");
const demoName = document.getElementById("demoName");
const formOutput = document.getElementById("formOutput");


// Focus event
demoName.addEventListener("focus", function () {

    formOutput.textContent =
        "Focus event: Input field selected.";
});


// Blur event
demoName.addEventListener("blur", function () {

    formOutput.textContent =
        "Blur event: Input field lost focus.";
});


// Input event
demoName.addEventListener("input", function () {

    formOutput.textContent =
        "Input event triggered.\n" +
        "Current value: " + demoName.value;
});


// Submit event
demoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = demoName.value.trim();

    if (name === "") {

        formOutput.textContent =
            "Please enter your name.";

        return;
    }

    formOutput.textContent =
        "Form submitted successfully!\n" +
        "Welcome, " + name + "!";

    demoForm.reset();
});


// ==========================================
// 3A. EVENT TRIGGERING METHODS
// ==========================================

const triggerOutput = document.getElementById("triggerOutput");


// A. CLICK EVENT

const actualAddButton =
    document.getElementById("actualAddButton");

actualAddButton.addEventListener("click", function () {

    triggerOutput.textContent =
        "Click event triggered successfully!\n" +
        "The button's click handler executed.";

});


// B. click() METHOD

const autoAddButton =
    document.getElementById("autoAddButton");

autoAddButton.addEventListener("click", function () {

    actualAddButton.click();

    triggerOutput.textContent =
        "click() method executed successfully!\n" +
        "The Trigger Click Event button was clicked automatically.";

});


// C. addEventListener()

const listenerButton =
    document.getElementById("listenerButton");

const listenerTarget =
    document.getElementById("listenerTarget");

let listenerActive = false;


function handleListenerClick() {

    triggerOutput.textContent =
        "addEventListener() executed successfully!\n" +
        "The Test Event Listener button was clicked.";
}


listenerButton.addEventListener("click", function () {

    if (listenerActive) {

        triggerOutput.textContent =
            "Event listener is already active.";

        return;
    }

    listenerTarget.addEventListener(
        "click",
        handleListenerClick
    );

    listenerActive = true;

    triggerOutput.textContent =
        "Event listener added successfully.\n" +
        "Now click the Test Event Listener button.";
});


// D. removeEventListener()

const removeListenerButton =
    document.getElementById("removeListenerButton");

removeListenerButton.addEventListener("click", function () {

    if (!listenerActive) {

        triggerOutput.textContent =
            "No active event listener to remove.";

        return;
    }

    listenerTarget.removeEventListener(
        "click",
        handleListenerClick
    );

    listenerActive = false;

    triggerOutput.textContent =
        "removeEventListener() executed successfully!\n" +
        "The event listener has been removed.";
});


// E. dispatchEvent()

const dispatchButton =
    document.getElementById("dispatchButton");

dispatchButton.addEventListener("click", function () {

    const event = new Event("canteenEvent");

    document.dispatchEvent(event);

});


document.addEventListener("canteenEvent", function () {

    triggerOutput.textContent =
        "dispatchEvent() executed successfully!\n" +
        "The canteenEvent was dispatched and received.";

});


// F. CustomEvent()

const customEventButton =
    document.getElementById("customEventButton");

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


// Alert box
document.getElementById("alertButton")
    .addEventListener("click", function () {

        alert("Welcome to " + canteenName + "!");

        popupOutput.textContent =
            "Alert box displayed successfully.";

    });


// Confirm box
document.getElementById("confirmButton")
    .addEventListener("click", function () {

        const answer = confirm(
            "Do you want to continue?"
        );

        if (answer) {

            popupOutput.textContent =
                "You clicked OK.\nOperation confirmed.";

        } else {

            popupOutput.textContent =
                "You clicked Cancel.\nOperation cancelled.";

        }

    });


// Prompt box
document.getElementById("promptButton")
    .addEventListener("click", function () {

        const name = prompt(
            "Please enter your name:"
        );

        if (name === null) {

            popupOutput.textContent =
                "You cancelled the prompt.";

        } else if (name.trim() === "") {

            popupOutput.textContent =
                "You did not enter a name.";

        } else {

            popupOutput.textContent =
                "Hello, " + name.trim() + "!";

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
        description: "Traditional Andhra vegetarian meal.",
        price: 100
    },

    {
        id: 2,
        name: "Andhra Chicken Biryani",
        category: "meals",
        description: "Spicy and flavourful Andhra chicken biryani.",
        price: 180
    },

    {
        id: 3,
        name: "Gongura Pappu Rice",
        category: "meals",
        description: "Rice served with traditional gongura dal.",
        price: 90
    },

    {
        id: 4,
        name: "Pesarattu",
        category: "snacks",
        description: "Andhra green gram dosa with ginger chutney.",
        price: 60
    },

    {
        id: 5,
        name: "Punugulu",
        category: "snacks",
        description: "Crispy Andhra snack served with chutney.",
        price: 50
    },

    {
        id: 6,
        name: "Andhra Chekkalu",
        category: "snacks",
        description: "Traditional crispy rice flour snack.",
        price: 60
    },

    {
        id: 7,
        name: "Bellam Sunnundalu",
        category: "sweets",
        description: "Traditional urad dal and jaggery laddus.",
        price: 100
    },

    {
        id: 8,
        name: "Pootharekulu",
        category: "sweets",
        description: "Traditional Andhra sweet made with thin layers.",
        price: 80
    },

    {
        id: 9,
        name: "Ariselu",
        category: "sweets",
        description: "Traditional rice flour and jaggery sweet.",
        price: 70
    },

    {
        id: 10,
        name: "Avakaya Pickle",
        category: "pickles",
        description: "Authentic spicy Andhra mango pickle.",
        price: 80
    },

    {
        id: 11,
        name: "Gongura Pickle",
        category: "pickles",
        description: "Traditional tangy gongura pickle.",
        price: 70
    },

    {
        id: 12,
        name: "Kandi Podi",
        category: "pickles",
        description: "Andhra roasted lentil spice powder.",
        price: 60
    },

    {
        id: 13,
        name: "Nalla Karam Podi",
        category: "pickles",
        description: "Traditional spicy Andhra podi.",
        price: 65
    },

    {
        id: 14,
        name: "Fresh Lime Juice",
        category: "drinks",
        description: "Fresh lime juice.",
        price: 35
    },

    {
        id: 15,
        name: "Mango Juice",
        category: "drinks",
        description: "Fresh and refreshing mango juice.",
        price: 50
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
// 5B. DISPLAY FOOD ITEMS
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

        card.className = "food-card";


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

    const searchTerm =
        searchInput.value.toLowerCase().trim();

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

    console.log(selectedItem.name + " added to cart.");

}


// ==========================================
// 5E. CHANGE QUANTITY
// ==========================================

function changeQuantity(itemId, change) {

    const selectedItem = cartItems.find(function (item) {

        return item.id === itemId;

    });

    if (!selectedItem) {
        return;
    }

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

    // 10% discount when subtotal is ₹500 or more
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
                " | Quantity: " + item.quantity +
                " | Amount: ₹" +
                (item.price * item.quantity).toFixed(2);


            details.append(name, price);


            const controls = document.createElement("div");

            controls.className = "quantity-controls";


            const minusButton = document.createElement("button");

            minusButton.type = "button";

            minusButton.textContent = "-";

            minusButton.addEventListener("click", function () {

                changeQuantity(item.id, -1);

            });


            const quantity = document.createElement("span");

            quantity.textContent = item.quantity;


            const plusButton = document.createElement("button");

            plusButton.type = "button";

            plusButton.textContent = "+";

            plusButton.addEventListener("click", function () {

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
                minusButton,
                quantity,
                plusButton,
                removeButton
            );


            row.append(details, controls);

            cartContainer.appendChild(row);

        });

    }


    const bill = calculateBill();

    subtotalElement.textContent =
        bill.subtotal.toFixed(2);

    discountElement.textContent =
        bill.discount.toFixed(2);

    gstElement.textContent =
        bill.gst.toFixed(2);

    totalElement.textContent =
        bill.total.toFixed(2);

}


// ==========================================
// 5J. CLEAR CART
// ==========================================

document.getElementById("clearCartButton")
    .addEventListener("click", function () {

        if (cartItems.length === 0) {

            alert("Your cart is already empty.");

            return;
        }

        const confirmed = confirm(
            "Are you sure you want to clear your cart?"
        );

        if (confirmed) {

            cartItems = [];

            renderCart();

            orderOutput.textContent =
                "Your cart has been cleared successfully.";

            alert("Cart cleared successfully.");

        } else {

            orderOutput.textContent =
                "Cart clearing cancelled.";

        }

    });


// ==========================================
// 5K. CHECKOUT
// ==========================================

document.getElementById("checkoutButton")
    .addEventListener("click", function () {

        if (cartItems.length === 0) {

            alert(
                "Your cart is empty. Please add food items first."
            );

            return;
        }


        const confirmed = confirm(
            "Do you want to proceed with your order?"
        );

        if (!confirmed) {

            orderOutput.textContent =
                "Checkout cancelled. Your cart is unchanged.";

            return;
        }


        const customerName = prompt(
            "Please enter your name:"
        );

        if (
            customerName === null ||
            customerName.trim() === ""
        ) {

            alert(
                "Please enter a valid name. Your order was not placed."
            );

            orderOutput.textContent =
                "Order not placed. Valid customer name required.";

            return;
        }


        const bill = calculateBill();

        const currentOrderNumber = orderNumber;

        orderNumber++;


        const orderDetails =
            "Order ID: " + currentOrderNumber + "\n" +
            "Customer: " + customerName.trim() + "\n" +
            "Subtotal: ₹" + bill.subtotal.toFixed(2) + "\n" +
            "Discount: ₹" + bill.discount.toFixed(2) + "\n" +
            "GST: ₹" + bill.gst.toFixed(2) + "\n" +
            "Total: ₹" + bill.total.toFixed(2);


        orderOutput.textContent =
            "ORDER PLACED SUCCESSFULLY!\n\n" +
            orderDetails;


        // Custom event after successful checkout
        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {

                orderId: currentOrderNumber,

                customer: customerName.trim(),

                total: bill.total

            }

        });

        document.dispatchEvent(orderEvent);


        alert(
            "Thank you, " + customerName.trim() + "!\n" +
            "Your order has been placed successfully.\n" +
            "Total: ₹" + bill.total.toFixed(2)
        );


        // Clear cart after successful order
        cartItems = [];

        renderCart();

    });


// Listen for successful order event
document.addEventListener("orderPlaced", function (event) {

    console.log(
        "Order placed:",
        event.detail.orderId,
        event.detail.customer,
        event.detail.total
    );

});


// ==========================================
// INITIAL DISPLAY
// ==========================================

displayFoodItems(foodItems);

renderCart();

console.log("Interactive Canteen JavaScript loaded successfully.");