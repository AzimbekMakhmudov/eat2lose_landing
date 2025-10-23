"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is eat2lose safe and scientifically backed?",
    answer:
      "Yes! Our meal plans are created using evidence-based nutritional guidelines and are designed to support healthy, sustainable weight loss. We recommend consulting with your healthcare provider before starting any new diet program.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Absolutely! You can cancel your subscription at any time with no penalties or hidden fees. Your access will continue until the end of your current billing period.",
  },
  {
    question: "How does the 7-day free trial work?",
    answer:
      "Sign up for free and get full access to all features for 7 days. No credit card required for the trial. After the trial, you can choose a subscription plan or continue with limited features.",
  },
  {
    question: "Can I customize my meal plans?",
    answer:
      "Yes! You can set dietary preferences, allergies, cuisines you prefer, and foods to avoid. Our AI will generate personalized meal plans based on your unique preferences and goals.",
  },
  {
    question: "Does the app work offline?",
    answer:
      "Yes! Once your meal plans and recipes are loaded, they're cached for offline access. You can view your plans, recipes, and grocery lists even without an internet connection.",
  },
  {
    question: "Is eat2lose suitable for specific diets?",
    answer:
      "Yes! We support various dietary preferences including vegetarian, vegan, keto, paleo, gluten-free, and many more. Just set your preferences during onboarding.",
  },
  {
    question: "How accurate are the calorie counts?",
    answer:
      "Our calorie counts are based on USDA nutritional databases and are generally accurate. However, actual values may vary based on specific ingredients and preparation methods.",
  },
  {
    question: "Can multiple family members use one account?",
    answer:
      "The Annual plan includes family sharing for up to 5 members. Each family member gets their own personalized meal plans and preferences.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-gray-200 rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-green-600 py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Still have questions?
          </p>
          <a
            href="#"
            className="text-green-600 hover:text-green-700 font-semibold underline"
          >
            Contact our support team
          </a>
        </motion.div>
      </div>
    </section>
  );
}


