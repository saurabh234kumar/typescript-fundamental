"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Defining Function
function openDemoSleepPage() {
    console.log("Opening demo sleep page");
}
//Calling Function
openDemoSleepPage();
//Function with Parameters
function searchProduct(product) {
    console.log("Searching Product:" + product);
}
searchProduct("honey"); //value passed to function parameter is called argument.
//---------------------------function with return type-----------------------------------
function calculateTotal(price, tax) {
    //console.log("Calculating Total",price+tax);
    return price + tax;
}
calculateTotal(10, 2); //function call with arguments
console.log("Total Amount:", calculateTotal(10, 2)); //function call with arguments and printing return value
//function with multiple parameters and default value
function calculateTotal_Discount(price, tax, discount = 1) {
    return price + tax - discount;
}
let totalWithDiscount = calculateTotal_Discount(10, 2, 2);
console.log("Total Amount:", totalWithDiscount);
let totalWithDiscounts = calculateTotal_Discount(10, 2); //Default value of discount will be used as 1
console.log("Total Amount:", totalWithDiscounts);
//---------------------------function with REST Parameters(variable input)-----------------------------------
//When we are unsure how many arguments will be passed to the function, we can use REST parameters. REST parameters allow us to represent an indefinite number of arguments as an array.
function calculateCartTotal(...prices) {
    let total = 0;
    for (let p of prices) {
        total += p;
    }
    return total;
}
let cartTotal = calculateCartTotal(10, 20, 30, 40, 50);
console.log("Cart Total Amount:", cartTotal);
function printProduct(products) {
    for (let p of products) {
        console.log("Product:", p);
    }
}
printProduct(["honey", "milk", "bread"]); //passing array as argument to function
function ProductProperties(product) {
    console.log("Product Name:", product.name);
    console.log("Product Price:", product.price);
    console.log("Product Category:", product.category);
}
ProductProperties({ name: "honey", price: 10, category: "food" }); //passing object as argument to function    
//--------------------------Calling Function inside another Function-----------------------------------
function formatProductName(name) {
    return name.toUpperCase();
}
function processProduct(name) {
    console.log("processing product");
    let formatted = formatProductName(name); //function call inside another function
    console.log("Formatted Product Name:", formatted);
}
processProduct("honey");
//--------------------------Anonymous Function(function without name)-----------------------------------
let anonymousFunction = function (name) {
    console.log("Anonymous Function Called with name:", name);
};
anonymousFunction("honey"); //calling anonymous function    
//--------------------------Arrow Function-----------------------------------
let arrowFunction = (name) => {
    console.log("Arrow Function Called with name:", name);
};
arrowFunction("honey"); //calling arrow function        
//--------------------------Callback Function-----------------------------------
function processProductt(name, action) {
    console.log(name);
    action();
}
processProductt("Tea", () => {
    console.log("Callback Function Called");
});
