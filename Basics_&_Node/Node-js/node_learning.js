//basic js program to do mathamatical operations 
function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function multi(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b !== 0) {
        return a / b;
    } else {
        return 'Error: Division by zero';
    }
}

var num1 = 10; 
var num2 = 5; 

// console.log('Addition:', add(num1, num2));
// console.log('Subtraction:', subtract(num1, num2));
// console.log('Multiplication:', multiply(num1, num2));
// console.log('Division:', divide(num1, num2));

// EXPORTING THE MODULES


// METHOD 1  this module exports a particular single module at a time
// multiple modules cant be executed like this, because second export overwrites the first module,means add is invalid when sub is exported
// module.exports.add=add;
// module.exports.sub=sub;

// METHOD 2
// we create an object module which contains all the methods to exports , so we can export multiple modules at a time
module.exports={
    add,
    sub,
    multi,
    divide
};

// METHOD 3
// we can directly share a function or annonimus founction 
// exports.add = (a, b) => { return a + b }
// exports.sub = function sub(a,b){
//                     return a - b 
//                 }

