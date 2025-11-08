"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Palette,
  FileText,
  Search,
  Zap,
  BarChart3,
  Globe,
  Lock,
  Smartphone,
  Code2,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Palette,
      title: "AI Design Engine",
      description: "Intelligent design system that creates beautiful, on-brand layouts automatically",
      link: "#",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: FileText,
      title: "AI Content Writer",
      description: "Generate engaging copy that resonates with your audience using GPT-4",
      link: "#",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Search,
      title: "SEO Optimizer",
      description: "Built-in SEO tools ensure your site ranks high in search results",
      link: "#",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: "Hosting Automation",
      description: "Deploy instantly with managed hosting, SSL, and global CDN included",
      link: "#",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: BarChart3,
      title: "Analytics & Conversion AI",
      description: "Track performance and get AI-powered insights to boost conversions",
      link: "#",
      gradient: "from-purple-500 to-indigo-500",
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Create websites in any language with AI translation and localization",
      link: "#",
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Bank-level encryption and security protocols protect your data",
      link: "#",
      gradient: "from-red-500 to-pink-500",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Every site is optimized for mobile, tablet, and desktop automatically",
      link: "#",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: Code2,
      title: "Clean Code Export",
      description: "Export production-ready code that follows best practices",
      link: "#",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Powerful Features for Modern Websites
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Everything you need to build, launch, and grow your online presence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card className="h-full group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-4 group-hover:scale-110 transition-transform`}>
                      <div className="w-full h-full bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-gray-900 dark:text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={feature.link}
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      Learn more →
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
