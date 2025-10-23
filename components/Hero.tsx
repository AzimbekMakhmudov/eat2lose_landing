"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Apple, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Lose Weight by Eating{" "}
              <span className="text-green-600">Smarter</span>, Not Less
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Personalized AI meal plans designed for your taste and goals. Start
              your journey to a healthier you today.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 rounded-full"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-green-600 text-green-600 hover:bg-green-50 text-lg px-8 py-6 rounded-full"
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                See How It Works
              </Button>
            </div>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Apple className="h-6 w-6 mr-2" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <svg
                  className="h-6 w-6 mr-2"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column - Hero Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center">
              {/* Placeholder for phone mockup - Using SVG illustration */}
              <svg
                viewBox="0 0 300 500"
                className="w-full max-w-sm drop-shadow-2xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Phone outline */}
                <rect
                  x="20"
                  y="10"
                  width="260"
                  height="480"
                  rx="30"
                  fill="#1F2937"
                />
                <rect
                  x="30"
                  y="20"
                  width="240"
                  height="460"
                  rx="25"
                  fill="white"
                />
                {/* Screen content - meal plan preview */}
                <rect x="40" y="60" width="220" height="120" rx="15" fill="#10B981" />
                <text
                  x="150"
                  y="110"
                  textAnchor="middle"
                  fill="white"
                  fontSize="20"
                  fontWeight="bold"
                >
                  7-Day Plan
                </text>
                <text
                  x="150"
                  y="140"
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                >
                  Personalized for You
                </text>
                {/* Meal cards */}
                <rect x="40" y="200" width="220" height="60" rx="10" fill="#F3F4F6" />
                <circle cx="65" cy="230" r="15" fill="#10B981" />
                <rect x="40" y="275" width="220" height="60" rx="10" fill="#F3F4F6" />
                <circle cx="65" cy="305" r="15" fill="#10B981" />
                <rect x="40" y="350" width="220" height="60" rx="10" fill="#F3F4F6" />
                <circle cx="65" cy="380" r="15" fill="#10B981" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -z-10 opacity-10">
        <svg width="404" height="404" fill="none" viewBox="0 0 404 404">
          <defs>
            <pattern
              id="hero-pattern"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <rect x="0" y="0" width="4" height="4" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="404" height="404" fill="url(#hero-pattern)" />
        </svg>
      </div>
    </section>
  );
}


