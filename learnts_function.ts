//Defining Function
function openDemoSleepPage() {
    console.log("Opening demo sleep page");
}
//Calling Function
openDemoSleepPage();

//Function with Parameters
function searchProduct(product:string)
{
    console.log("Searching Product:"+product);
}
searchProduct("honey"); //value passed to function parameter is called argument.


//---------------------------function with return type-----------------------------------
function calculateTotal(price:number,tax:number):number
{
    //console.log("Calculating Total",price+tax);
    return price + tax;         
}   
calculateTotal(10,2); //function call with arguments
console.log("Total Amount:",calculateTotal(10,2)); //function call with arguments and printing return value

//function with multiple parameters and default value
function calculateTotal_Discount(price:number,tax:number,discount:number = 1):number
{
    return price + tax-discount;         
}   
let totalWithDiscount = calculateTotal_Discount(10,2,2); 
console.log("Total Amount:",totalWithDiscount);
let totalWithDiscounts = calculateTotal_Discount(10,2); //Default value of discount will be used as 1
console.log("Total Amount:",totalWithDiscounts);


//---------------------------function with REST Parameters(variable input)-----------------------------------
//When we are unsure how many arguments will be passed to the function, we can use REST parameters. REST parameters allow us to represent an indefinite number of arguments as an array.
function calculateCartTotal(... prices:number[]):number
{
    let total = 0;
    for(let p of prices)
    {
        total += p;
    }
    return total;         
}   
let cartTotal = calculateCartTotal(10,20,30,40,50); 
console.log("Cart Total Amount:",cartTotal);


function printProduct(products:string[]):void
{
    for(let p of products)
    {
        console.log("Product:",p);
    }
}
printProduct(["honey","milk","bread"]); //passing array as argument to function

//--------------------------Passing an object as an argument to function-----------------------------------
type product_obj={name:string,price:number,category:string};
function ProductProperties(product:product_obj):void
{
    console.log("Product Name:",product.name);
    console.log("Product Price:",product.price);
    console.log("Product Category:",product.category);  
}
ProductProperties({name:"honey",price:10,category:"food"}); //passing object as argument to function    


//--------------------------Calling Function inside another Function-----------------------------------

function formatProductName(name:string):string
{
    return name.toUpperCase();      
}

function processProduct(name:string):void
{
    console.log("processing product");
    let formatted = formatProductName(name); //function call inside another function
    console.log("Formatted Product Name:",formatted);
}
processProduct("honey");

//--------------------------Anonymous Function(function without name)-----------------------------------
let anonymousFunction = function(name:string):void
{
    console.log("Anonymous Function Called with name:",name);
}
anonymousFunction("honey"); //calling anonymous function    

//--------------------------Arrow Function-----------------------------------
let arrowFunction = (name:string):void=>{
    console.log("Arrow Function Called with name:",name);
}
arrowFunction("honey"); //calling arrow function        

//--------------------------Callback Function-----------------------------------
function processProductt(name:string, action:Function):void
{
    console.log(name);  
    action();
}
processProductt("Tea",()=> {
    console.log("Callback Function Called");
}
);