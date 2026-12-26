// Celsius to Fahrenheit function
const celsiusToFahrenheit = (c) => (c * 9) / 5 + 32;
console.log(celsiusToFahrenheit(0)); //32
console.log(celsiusToFahrenheit(100)); //212
console.log(celsiusToFahrenheit(37)); //98.6

// Return true when age is 18 or more else false
const isAdult = (age) => age >= 18;

console.log(isAdult(17));
console.log(isAdult(18));

const describeYou = (myName, years, breakYears) =>
  `${myName} has ${years} years of experience and ${breakYears} years of career break`;
console.log(describeYou("Swapna", 14, 5));

// Monthly to Yearly price convert with 20% discount
const MONTHS_PER_YEAR = 12;
const YEARLY_DISCOUNT = 0.2;

const monthlyToYearly = (price) =>
  price * MONTHS_PER_YEAR * (1 - YEARLY_DISCOUNT);

console.log(monthlyToYearly(10));
