type Plan = {
  id: string;
  name: string;
  monthly: number | null;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 0,
    tagline: "For individuals",
    features: ["Up to 5 team members", "5GB storage", "Email support"],
    cta: "Get started",
  },
  {
    id: "professional",
    name: "Professional",
    monthly: 12,
    tagline: "Best value",
    features: ["Up to 10 team members", "10GB storage", "Team support"],
    cta: "Start free trial",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    tagline: "For large teams",
    features: ["Unlimited members", "Custom storage", "Dedicated support"],
    cta: "Contact sales",
  },
];

const formatPrice = (monthly: number | null): string => {
  if (monthly === null) return "Custom";
  if (monthly === 0) return "Free";
  return `$${monthly}/month`;
};

type PlanCardProps = {
  plan: Plan;
};

function PlanCard({ plan }: PlanCardProps) {
  return (
    <article
      className={plan.featured ? "pricing-card featured" : "pricing-card"}
    >
      <div className="card-top">
        <span className="tier-badge">{plan.name}</span>
        <p className="price">{formatPrice(plan.monthly)}</p>
        <p className="tier-subtitle">{plan.tagline}</p>
      </div>
      <ul className="feature-list">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <a href="#" className="btn">
        {plan.cta}
      </a>
    </article>
  );
}

function App() {
  return (
    <main>
      <section className="pricing-section" aria-labelledby="pricing-heading">
        <header className="pring-header">
          <h1 id="pricing-heading">
            {" "}
            Simple Pricing That Scales With Your Team
          </h1>
          <p>
            Start free, upgrade when you're ready. No hidden fees, no surprises
          </p>
        </header>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
