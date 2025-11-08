"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Comparison() {
  const builders = [
    {
      name: "Wix ADI",
      logo: "🎨",
      rating: 4.5,
      pricing: "$16-$45/mo",
      speed: "Fast",
      flexibility: "High",
      templates: "800+",
      seo: "Good",
      hosting: "Included",
      pros: [
        "Intuitive drag-and-drop",
        "Large template library",
        "Strong SEO tools",
      ],
      cons: [
        "Limited design freedom",
        "Can be pricey",
      ],
    },
    {
      name: "Framer AI",
      logo: "⚡",
      rating: 4.8,
      pricing: "$5-$30/mo",
      speed: "Very Fast",
      flexibility: "Very High",
      templates: "100+",
      seo: "Excellent",
      hosting: "Included",
      pros: [
        "Best-in-class design",
        "Real code output",
        "Advanced animations",
      ],
      cons: [
        "Learning curve",
        "Fewer templates",
      ],
      featured: true,
    },
    {
      name: "Durable",
      logo: "🚀",
      rating: 4.3,
      pricing: "$12-$25/mo",
      speed: "Very Fast",
      flexibility: "Medium",
      templates: "50+",
      seo: "Good",
      hosting: "Included",
      pros: [
        "Fastest setup",
        "AI copywriting",
        "Good for small business",
      ],
      cons: [
        "Limited customization",
        "Basic templates",
      ],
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
            Compare Popular AI Website Builders
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Find the perfect AI builder for your needs. Compare features, pricing, and capabilities side-by-side.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {builders.map((builder, index) => (
            <motion.div
              key={builder.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className={`h-full relative ${builder.featured ? 'border-2 border-blue-500 shadow-xl' : ''}`}>
                {builder.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Recommended
                  </div>
                )}
                <CardHeader>
                  <div className="text-5xl mb-4">{builder.logo}</div>
                  <CardTitle className="text-2xl">{builder.name}</CardTitle>
                  <CardDescription>
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(builder.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm font-medium">{builder.rating}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Pricing</p>
                      <p className="font-semibold">{builder.pricing}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Speed</p>
                      <p className="font-semibold">{builder.speed}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Templates</p>
                      <p className="font-semibold">{builder.templates}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">SEO</p>
                      <p className="font-semibold">{builder.seo}</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="font-medium mb-2 flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" />
                      Pros
                    </p>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                      {builder.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">•</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <p className="font-medium mb-2 flex items-center gap-2">
                      <X className="w-4 h-4 text-red-600" />
                      Cons
                    </p>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                      {builder.cons.map((con) => (
                        <li key={con} className="flex items-start gap-2">
                          <span className="text-red-600 mt-0.5">•</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full mt-4" variant={builder.featured ? "default" : "outline"}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button size="lg" variant="outline">
            View Full Comparison Table
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
