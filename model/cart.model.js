import { Product } from "./product.model.js";
export class Cart {
    items;
    constructor(items = []) {
        this.items = [];
        items.forEach(item => this.addItem(item.product, item.quantity));
    }
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    getFinalPrice() {
        return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }
    addItem(product, quantity) {
        const existingItem = this.items.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        }
        else {
            this.items.push({ product, quantity });
        }
    }
    getItems() {
        return this.items.map(item => ({ product: item.product, quantity: item.quantity }));
    }
    setItems(items) {
        this.items = [];
        items.forEach(item => this.addItem(item.product, item.quantity));
    }
    removeItem(productId) {
        this.items = this.items.filter(item => item.product.id !== productId);
    }
}
//# sourceMappingURL=cart.model.js.map