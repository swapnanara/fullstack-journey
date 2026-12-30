type BillingCycle = "monthly" | "yearly";

const MONTH_PER_YEAR = 12;

const formatPrice = (monthly: number, cycle: BillingCycle): string => {
  if (monthly === 0) return "Free";
  if (cycle === "monthly") return `$${monthly}/month`;

  return `$${monthly * MONTH_PER_YEAR}/year`;
};

console.log(formatPrice(12, "monthly"));
console.log(formatPrice(12, "yearly"));
console.log(formatPrice(0, "yearly"));
