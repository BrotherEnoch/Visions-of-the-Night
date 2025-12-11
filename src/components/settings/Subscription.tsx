// src/components/settings/Subscription.tsx
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export const Subscription = () => {
  const plans = [
    { name: "Free", price: "$0", features: ["Basic interpretation", "10 dreams/month"] },
    { name: "Pro", price: "$9/mo", features: ["Unlimited dreams", "Advanced AI", "PDF export", "Priority support"] },
    { name: "Lifetime", price: "$99", features: ["Everything forever", "No monthly fees"] },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-center">Choose Your Plan</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className="p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
            <p className="text-4xl font-bold text-purple-400 mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-8 text-left">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-300">
                  <span className="text-green-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Button className="w-full">
              {plan.name === "Pro" ? "Current Plan" : "Choose Plan"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};