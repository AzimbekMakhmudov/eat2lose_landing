"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, ShoppingCart, Sparkles, Wifi, Globe } from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "Personalized Meal Plans",
    description: "AI-powered meal plans tailored to your dietary needs, preferences, and goals.",
  },
  {
    icon: ShoppingCart,
    title: "Grocery List Automation",
    description: "Automated shopping lists organized by category to make grocery shopping a breeze.",
  },
  {
    icon: Sparkles,
    title: "AI Recipe Creation",
    description: "Discover new delicious recipes created by AI based on your taste preferences.",
  },
  {
    icon: Wifi,
    title: "Offline Access & Caching",
    description: "Access your meal plans and recipes anytime, anywhere—even without internet.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Available in multiple languages to serve users around the world.",
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to achieve your weight loss goals in one app
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                    <feature.icon className="h-7 w-7 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


