import { Product } from "./product.model.js";

interface CartItem {
    product: Product,
    quantity: number
}

export class Cart {
    private items: CartItem[];

    constructor(items: CartItem[] = []) {
        this.items = [];
        items.forEach(item => this.addItem(item.product, item.quantity));
    }

    getTotalItems(): number {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getFinalPrice(): number {
        return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }

    addItem(product: Product, quantity: number): void {
        const existingItem = this.items.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ product, quantity });
        }
    }

    getItems(): CartItem[] {
        return this.items.map(item => ({ product: item.product, quantity: item.quantity }));
    }

    setItems(items: CartItem[]): void {
        this.items = [];
        items.forEach(item => this.addItem(item.product, item.quantity));
    }

    removeItem(productId: number): void {
        this.items = this.items.filter(item => item.product.id !== productId);
    }
}
