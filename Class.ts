class Product {
    private name: string;
    private price: number;
    private pid: number;
    private inCart: boolean = false;

    constructor(name: string, price: number, pid: number) {
        this.name = name;
        this.price = price;
        this.pid = pid;
    }

    getProductDetails(): string {
        return `Product Name: ${this.name}, Price: ${this.price}, Product ID: ${this.pid}`;
    }    
    
    addProductToCart(): void {
        if (this.inCart) {
            console.log(`${this.name} is already in the cart.`);
            return;
        }
        this.inCart = true;
        console.log(`${this.name} has been added to the cart.`);
    }
}

var productObj: Product = new Product("Laptop", 50000, 101);
