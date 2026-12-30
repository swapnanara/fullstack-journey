// name to the shape of an object. Every Plan must have a text id and a number monthly.
type Plan = { id: string; monthly: number | null };

// array of Plan objects.
const plans: Plan[] = [
  { id: "starter", monthly: 0 },
  { id: "professional", monthly: 12 },
  { id: "enterprise", monthly: null },
];

const MONTHS_PER_YEAR = 12;

// (monthly: number): number - the function takes a number and returns a number.
const yearlyPrice = (monthly: number): number => monthly * MONTHS_PER_YEAR;

/* plan inside forEach doesn't need a label.
   TypeScript works out that it's a Plan, which is called type inference */
plans.forEach((plan) => {
  /* TypeScript knows plan.monthly is a number, so the call is accepted. 
     This is called narrowing, and it prevents the "undefined is not an object"
     type of crash. */
  if (plan.monthly === null) {
    console.log(`${plan.id}: contact sales`);
    return;
  }
  console.log(`${plan.id}: $${yearlyPrice(plan.monthly)}/year`);
});
