import { Product } from "./product.model.js";
import { Category } from "./category.model.js";
import { Cart } from "./cart.model.js";
import { User } from "./user.model.js";

//testando a classe Product, Category e Cart
console.log("Testando a classe Cart:\n");
const category = new Category(1, "Instrument");
const product = new Product(1, "Guitar", 1000, category);
const product2 = new Product(1, "Guitar", 1000, category);

const cart = new Cart([]);
cart.setItems([
    { product, quantity: 2 },
    { product: product2, quantity: 2 },
]);

console.log("Total items in cart: " + cart.getTotalItems());

console.log("Items in cart:");
cart.getItems().forEach(item => {
    console.log(`- ${item.product.name} (Quantity: ${item.quantity})`);
});

console.log("Raw items in cart:", cart.getItems());
console.log("Count of entries in cart: " + cart.getItems().length);

console.log(JSON.stringify(cart.getItems(), null, 2));

//testando a classe User
console.log("\nTestando a classe User:\n");
const user = new User(1, "John Doe", "john.doe@example.com", "tutuzinho");

//console.log("Is valid user role: " + user.validUserRole());

console.log("User name: " + user.username);
console.log("User email: " + user.email);

if (user.validUserRole()) {
    console.log("User role: " + user.role);
}   else {
    console.log("User role is invalid.");
}

console.log("User info: " + user.getUserInfo());
