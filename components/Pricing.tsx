"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Monthly",
    price: "$19.99",
    period: "/month",
    badge: null,
    features: [
      "Personalized meal plans",
      "Automated grocery lists",
      "AI recipe suggestions",
      "Offline access",
      "Progress tracking",
      "Email support",
    ],
  },
  {
    name: "Quarterly",
    price: "$49.99",
    period: "/3 months",
    badge: null,
    features: [
      "All Monthly features",
      "Priority support",
      "Advanced analytics",
      "Custom meal preferences",
      "Recipe substitutions",
      "Save $10 per quarter",
    ],
  },
  {
    name: "Annual",
    price: "$119.99",
    period: "/year",
    badge: "Best Value",
    features: [
      "All Quarterly features",
      "VIP support",
      "Nutrition coaching tips",
      "Early access to new features",
      "Family sharing (up to 5)",
      "Save $120 per year",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
            Start with a 7-day free trial. Cancel anytime.
          </p>
          <p className="text-sm text-green-600 font-semibold">
            No credit card required for trial
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative ${
                plan.badge ? "md:-translate-y-4" : ""
              }`}
            >
              <Card
                className={`h-full border-2 ${
                  plan.badge
                    ? "border-green-600 shadow-2xl"
                    : "border-gray-200 shadow-lg"
                } hover:shadow-xl transition-shadow duration-300`}
              >
                <CardHeader className="text-center pb-6">
                  {plan.badge && (
                    <Badge className="mx-auto mb-4 bg-green-600 hover:bg-green-700 text-white">
                      {plan.badge}
                    </Badge>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {plan.name}
                  </h3>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 pb-2">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    size="lg"
                    className={`w-full text-lg ${
                      plan.badge
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "bg-gray-900 hover:bg-gray-800 text-white"
                    }`}
                  >
                    Start My Trial
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-gray-600 mt-12"
        >
          All plans include a 7-day free trial. No commitment required.
        </motion.p>
      </div>
    </section>
  );
}


