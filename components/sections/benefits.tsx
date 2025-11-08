"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Users, Building2, Briefcase, ShoppingCart, Camera, Sparkles } from "lucide-react";

export default function Benefits() {
  const personas = [
    {
      id: "freelancers",
      label: "Freelancers",
      icon: Users,
      benefits: [
        {
          title: "Launch Client Sites 10x Faster",
          description: "Deliver professional websites in hours instead of weeks",
        },
        {
          title: "Scale Your Business",
          description: "Take on more clients without hiring additional developers",
        },
        {
          title: "Increase Profit Margins",
          description: "Reduce development time while maintaining premium pricing",
        },
      ],
    },
    {
      id: "small-business",
      label: "Small Business",
      icon: Building2,
      benefits: [
        {
          title: "Professional Presence Instantly",
          description: "Get a business-ready website without technical expertise",
        },
        {
          title: "Cost-Effective Solution",
          description: "Save thousands compared to hiring a development agency",
        },
        {
          title: "Easy Updates & Maintenance",
          description: "Make changes yourself without waiting for developers",
        },
      ],
    },
    {
      id: "agencies",
      label: "Agencies",
      icon: Briefcase,
      benefits: [
        {
          title: "Streamline Production",
          description: "Automate repetitive tasks and focus on strategy",
        },
        {
          title: "White-Label Solutions",
          description: "Brand the AI builder as your own proprietary tool",
        },
        {
          title: "Consistent Quality",
          description: "Maintain high standards across all client projects",
        },
      ],
    },
    {
      id: "ecommerce",
      label: "E-commerce",
      icon: ShoppingCart,
      benefits: [
        {
          title: "Quick Store Setup",
          description: "Launch your online store in minutes with AI optimization",
        },
        {
          title: "Conversion-Focused Design",
          description: "AI creates layouts proven to maximize sales",
        },
        {
          title: "Integrated Marketing",
          description: "Built-in SEO and marketing tools to drive traffic",
        },
      ],
    },
    {
      id: "portfolio",
      label: "Creatives",
      icon: Camera,
      benefits: [
        {
          title: "Showcase Your Work Beautifully",
          description: "AI designs stunning galleries to highlight your portfolio",
        },
        {
          title: "Personal Branding",
          description: "Create a unique online presence that reflects your style",
        },
        {
          title: "Mobile-First Design",
          description: "Look perfect on every device automatically",
        },
      ],
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Perfect for Every Use Case
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Whether you're a solo entrepreneur or a growing agency, AI website builders adapt to your needs
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue="freelancers" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8 h-auto">
              {personas.map((persona) => {
                const Icon = persona.icon;
                return (
                  <TabsTrigger
                    key={persona.id}
                    value={persona.id}
                    className="flex items-center gap-2 py-3"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{persona.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {personas.map((persona) => (
              <TabsContent key={persona.id} value={persona.id}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {persona.benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                            <Sparkles className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {benefit.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">
                            {benefit.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <p className="text-5xl font-bold mb-2">10x</p>
              <p className="text-blue-100">Faster Development</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <p className="text-5xl font-bold mb-2">90%</p>
              <p className="text-purple-100">Cost Reduction</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <p className="text-5xl font-bold mb-2">100%</p>
              <p className="text-pink-100">No Code Required</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
