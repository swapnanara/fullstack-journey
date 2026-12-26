// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Swapna"));

// Arrow function (you'll see this everywhere in React)
const add = (a, b) => a + b;
console.log(add(2, 3)); //5

// Default parameter
const greetWithRole = (myName, role = "developer") => `${myName} is a ${role}`;
console.log(greetWithRole("Swapna")); //uses the default
console.log(greetWithRole("Swapna", "full stack engineer"));

// A function can call another function
const total = (price, quantity) => add(price * quantity, 10);
console.log(total(12, 3)); //46