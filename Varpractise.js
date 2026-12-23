"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var pname = "John Doe";
var age = 30;
var age1 = 30;
let names = ["John", "Jane", "Bob"];
console.log("1st name is", names[0]);
let empname;
empname = ["John", "Jane", "Bob"];
for (let i = 0; i < empname.length; i++) {
    console.log("name of employee is", empname[i]);
}
//enum
var Browser;
(function (Browser) {
    Browser[Browser["Chrome"] = 0] = "Chrome";
    Browser[Browser["Firefox"] = 1] = "Firefox";
    Browser[Browser["Safari"] = 2] = "Safari";
    Browser[Browser["Edge"] = 3] = "Edge";
})(Browser || (Browser = {}));
console.log("hrome browser value is", Browser.Chrome);
// function addnumber(num1: number,num2:number): number {
//     return num1 + num2;
// }
// console.log("addition of two age",(age+age1))
// console.log("additon of two numner is ",addnumber(10,20));
function getPnameInfo() {
    if (pname.length > 10) {
        console.log("length of name is greater than 10");
    }
    else {
        console.log("length of name is less than 10");
    }
}
getPnameInfo();
