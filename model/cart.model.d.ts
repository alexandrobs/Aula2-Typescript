import { Product } from "./product.model.js";
interface CartItem {
    product: Product;
    quantity: number;
}
export declare class Cart {
    private items;
    constructor(items?: CartItem[]);
    getTotalItems(): number;
    getFinalPrice(): number;
    addItem(product: Product, quantity: number): void;
    getItems(): CartItem[];
    setItems(items: CartItem[]): void;
    removeItem(productId: number): void;
}
export {};
//# sourceMappingURL=cart.model.d.ts.map