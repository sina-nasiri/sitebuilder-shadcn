"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Brain, Code2, Palette, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatIs() {
  const features = [
    {
      icon: Brain,
      title: "AI Model",
      description: "Powered by GPT-4, Claude 3, and Gemini for intelligent design decisions",
    },
    {
      icon: Palette,
      title: "Design Engine",
      description: "Automatically generates beautiful, responsive layouts tailored to your brand",
    },
    {
      icon: Code2,
      title: "Code Generator",
      description: "Produces clean, optimized code following best practices",
    },
    {
      icon: Sparkles,
      title: "Content Creator",
      description: "AI-powered copywriting that speaks to your audience",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              What Is an AI Website Builder?
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              An AI Website Builder is an intelligent platform that uses artificial intelligence
              to automate web creation. Simply describe your vision in natural language, and
              watch as advanced AI models transform your ideas into a fully functional,
              beautifully designed website.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-blue-500 transition-colors duration-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            Learn more about AI website builders →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
