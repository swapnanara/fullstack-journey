// const: a value that won't be reassigned. Use this by default.
const myName = "Swapna";
const yearsExperience = 14;
const isLearning = true;

// let: a value that will change later
let hoursStudiedToday = 0;
hoursStudiedToday = hoursStudiedToday + 3;

// Template literals: backticks let you put values inside text
console.log(`${myName} has ${yearsExperience} years of experience.`);
console.log(`Studied ${hoursStudiedToday} hours today`);

// typeof tells you the type of a value
console.log(typeof myName); //string
console.log(typeof yearsExperience); //number
console.log(typeof isLearning); //boolean
console.log(typeof undefined); //undefined
console.log(typeof null); //object (a famous JavaScript quirk)

// Comparison: always use === (strict), not ==
console.log(5 === "5"); //false (different types)
console.log(5 == "5"); //true (JavaScript converts types, which causes bugs)

