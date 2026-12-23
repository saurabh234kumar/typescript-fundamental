"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    name;
    price;
    pid;
    inCart = false;
    constructor(name, price, pid) {
        this.name = name;
        this.price = price;
        this.pid = pid;
    }
    getProductDetails() {
        return `Product Name: ${this.name}, Price: ${this.price}, Product ID: ${this.pid}`;
    }
    addProductToCart() {
        if (this.inCart) {
            console.log(`${this.name} is already in the cart.`);
            return;
        }
        this.inCart = true;
        console.log(`${this.name} has been added to the cart.`);
    }
}
var productObj = new Product("Laptop", 50000, 101);
