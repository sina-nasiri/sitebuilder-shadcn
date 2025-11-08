"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Freelance Designer",
      company: "SJ Creative Studio",
      image: "👩‍💼",
      rating: 5,
      text: "As a freelancer, time is money. This AI builder helped me launch 5 client websites in the time it used to take me to do one. The quality is outstanding and clients love the results!",
    },
    {
      name: "Michael Chen",
      role: "Small Business Owner",
      company: "Chen's Restaurant",
      image: "👨‍🍳",
      rating: 5,
      text: "I had zero technical skills but needed a professional website. The AI understood exactly what I wanted and created a beautiful site that's brought in 40% more customers. Best investment ever!",
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director",
      company: "Growth Digital Agency",
      image: "👩‍💻",
      rating: 5,
      text: "We've been using AI builders for all our client projects. The speed and consistency are game-changing. Our team can now focus on strategy while the AI handles the heavy lifting.",
    },
    {
      name: "David Thompson",
      role: "E-commerce Entrepreneur",
      company: "Thompson Goods",
      image: "👨‍💼",
      rating: 5,
      text: "Launched my online store in under 2 hours! The AI optimized everything for conversions and the built-in SEO tools helped me rank on Google within weeks. Revenue is up 300%!",
    },
    {
      name: "Lisa Park",
      role: "Photographer",
      company: "Park Photography",
      image: "📸",
      rating: 5,
      text: "The AI created the most stunning portfolio site I could imagine. It perfectly showcased my work and even wrote compelling copy about my services. I get compliments on it daily!",
    },
    {
      name: "James Wilson",
      role: "Startup Founder",
      company: "TechStart Inc",
      image: "🚀",
      rating: 5,
      text: "We needed to move fast and couldn't afford a big development budget. The AI builder gave us a professional landing page that helped us raise our seed round. Absolutely incredible!",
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
            Loved by Thousands of Users
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            See what our customers are saying about their AI website building experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">{testimonial.image}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-500">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-blue-200 dark:text-blue-900" />
                    <p className="text-gray-700 dark:text-gray-300 relative z-10 pl-6">
                      {testimonial.text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8">
            <div>
              <p className="text-4xl font-bold text-gray-900 dark:text-white">4.9/5</p>
              <div className="flex gap-1 mt-2 justify-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Average Rating</p>
            </div>
            <div className="h-16 w-px bg-gray-300 dark:bg-gray-700" />
            <div>
              <p className="text-4xl font-bold text-gray-900 dark:text-white">10,000+</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Happy Customers</p>
            </div>
            <div className="h-16 w-px bg-gray-300 dark:bg-gray-700" />
            <div>
              <p className="text-4xl font-bold text-gray-900 dark:text-white">50,000+</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Sites Created</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
