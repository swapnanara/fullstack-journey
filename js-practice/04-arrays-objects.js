// Array: an ordered list
const skills = ["HTML", "CSS", "JavaScript"];
skills.push("Python");
console.log(skills.length); //4
console.log(skills[0]); //HTML

//Object: named properties
const me = { name: "Swapna", years: 14, learning: true };
console.log(me.name);
me.city = "Sample City"; //add a property

// Array of objects: how most real data looks
const plans = [
  { name: "Starter", price: 0 },
  { name: "Professional", price: 12 },
  { name: "Enterprise", price: 99 },
];
console.log(plans[1].name);

// map: transform every item, returns a NEW array
const names = plans.map((plan) => plan.name);
console.log(names); //["Starter", "Professional", "Enterprise"]

//filter: keep items that pass a test
const paid = plans.filter((plan) => plan.price > 0);
console.log(paid); // [{ name: 'Professional', price: 12 },{ name: 'Enterprise', price: 99 }]

// find: the first item that matches
const pro = plans.find((plan) => plan.name === "Professional"); // { name: 'Professional', price: 12 }
console.log(pro);

// forEach: do something with each item
plans.forEach((plan) => console.log(`${plan.name}: $${plan.price}/month`));

// Destructuring: pull values out
const { name, years } = me;
console.log(name, years);

// Array of skills as objects
const mySkills = [
  { skill: "Angular", years: 2 },
  { skill: ".NET", years: 2 },
  { skill: "C++", years: 9 },
];

// filter: to list skills with 3 or more years
const experiencedSkills = mySkills.filter((mySkill) => mySkill.years >= 3);
console.log(experiencedSkills);

// map: to produce an array of strings
const skillLabels = mySkills.map(
  (mySkill) => `${mySkill.skill}: ${mySkill.years} years`,
);
console.log(skillLabels);

// find: to look up one skill by name
const cppSkill = mySkills.find((mySkill) => mySkill.skill === "C++");
console.log(cppSkill);

// loop over plans array and update the prices to yearly with 20% discount
const MONTHS_PER_YEAR = 12;
const YEARLY_DISCOUNT = 0.2;

const addYearlyPrices = (planList) =>
  planList.map((plan) => ({
    ...plan,
    yearly: plan.price * MONTHS_PER_YEAR * (1 - YEARLY_DISCOUNT),
  }));

const plansWithYearly = addYearlyPrices(plans);
console.log(plansWithYearly);
plansWithYearly.forEach((plan) =>
  console.log(`${plan.name}: $${plan.yearly.toFixed(2)}/year`),
);
