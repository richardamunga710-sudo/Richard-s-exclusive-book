
// SHOPPING CART

let cart = [];


// ADD BOOK TO CART

function addToCart(bookName, price) {

    cart.push({
        name: bookName,
        price: price
    });

    updateCart();

    alert(bookName + " added to your cart!");
}


// UPDATE SHOPPING CART

function updateCart() {

    document.getElementById("cart-count").textContent =
        cart.length;

    let total = 0;

    let cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    } else {

        cartItems.innerHTML = "";

        cart.forEach(function(book, index) {

            total += book.price;

            let item = document.createElement("p");

            item.textContent =
                book.name + " - KSh " + book.price;

            cartItems.appendChild(item);

        });
    }

    document.getElementById("cart-total").textContent = total;
}


// SEARCH FOR BOOKS

document.getElementById("search").addEventListener("input", function() {

    let searchText = this.value.toLowerCase();

    let books = document.querySelectorAll(".book-card");

    let found = 0;

    books.forEach(function(book) {

        let name = book.dataset.name.toLowerCase();

        if (name.includes(searchText)) {

            book.style.display = "block";
            found++;

        } else {

            book.style.display = "none";

        }

    });

    document.getElementById("no-results").hidden = found !== 0;

});


// ORDER THROUGH WHATSAPP

function orderOnWhatsApp() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;
    }

    // Replace this with your real WhatsApp number.
    // Use country code 254 without the + sign.

    let phoneNumber = "0711770176";
    ;

    let total = 0;

    let message = "Hello Richard's Exclusive Book Store!\n\n";

    message += "I would like to order these books:\n\n";

    cart.forEach(function(book) {

        message += book.name + " - KSh " + book.price + "\n";

        total += book.price;

    });

    message += "\nTotal: KSh " + total;

    message += "\n\nPlease guide me on payment through M-PESA.";

    if (phoneNumber.includes("X")) {

        alert("Please add your real WhatsApp number in script.js before ordering.");

        return;
    }

    let url = "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

}
