"use client";

import { motion } from "framer-motion";
import { MessageSquare, Layout, FileCode, Rocket, CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: MessageSquare,
      title: "Describe Your Vision",
      description: "Tell the AI what you want in natural language - your business, style preferences, and goals",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Layout,
      title: "AI Generates Layout",
      description: "Advanced algorithms analyze your input and create a custom design optimized for your needs",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FileCode,
      title: "Content & Code Created",
      description: "AI writes compelling copy, generates images, and produces clean, production-ready code",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: CheckCircle,
      title: "Review & Optimize",
      description: "Fine-tune with AI assistance, optimize for SEO, and ensure perfect performance",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Rocket,
      title: "Deploy Instantly",
      description: "Launch your website to the world with one click - hosting and SSL included",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            How Does It Work?
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            From idea to launch in 5 simple steps. Our AI-powered workflow makes website creation effortless.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 dark:from-blue-900 dark:via-purple-900 dark:to-blue-900 transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`relative w-20 h-20 rounded-full bg-gradient-to-r ${step.color} p-1 mb-4`}>
                      <div className="w-full h-full bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-gray-900 dark:text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              ⚡ Average time from start to deployment
            </p>
            <p className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Under 15 Minutes
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
