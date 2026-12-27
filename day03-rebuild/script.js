const MONTHS_PER_YEAR = 12;

// store plan data in an array
const plans = [
  { id: "starter", monthly: 0 },
  { id: "professional", monthly: 12 },
  { id: "enterprise", monthly: 99 },
];

// format the plan price to string
const formatPrice = (monthly, billingCycle) => {
  if (monthly === 0) return "Free";
  if (billingCycle === "monthly") return `$${monthly}/month`;
  return `$${monthly * MONTHS_PER_YEAR}/year`;
};

const buttons = document.querySelectorAll(".billing-toggle button");

// setting billing cycle function to loop over the plans and update the DOM
const setBillingCycle = (billingCycle) => {
  plans.forEach((plan) => {
    // select the <p> tag matching the current plan's id
    const priceElement = document.querySelector(`[data-plan="${plan.id}"]`);

    // format the number to string and update the text inside the <p> tag
    priceElement.textContent = formatPrice(plan.monthly, billingCycle);
  });

  // setting the button toggle state
  buttons.forEach((button) => {
    const isActive = button.dataset.cycle === billingCycle;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive)); //tells screen readers which button is active
  });
};

// one loop attaches the click handler to both buttons
buttons.forEach((button) => {
  button.addEventListener("click", () => setBillingCycle(button.dataset.cycle));
});

setBillingCycle("monthly"); // fills the page on load
