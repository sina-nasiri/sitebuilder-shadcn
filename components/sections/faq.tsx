"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export default function FAQ() {
  const faqs = [
    {
      question: "How does an AI website builder generate content?",
      answer:
        "AI website builders use advanced natural language processing models like GPT-4, Claude, and Gemini to analyze your input and generate relevant, engaging content. The AI understands context, brand voice, and industry-specific terminology to create copy that resonates with your target audience. It can write everything from headlines and product descriptions to blog posts and meta descriptions.",
    },
    {
      question: "Are AI website builders suitable for e-commerce?",
      answer:
        "Absolutely! Modern AI website builders are excellent for e-commerce. They can create product pages, shopping cart functionality, payment integration, inventory management, and conversion-optimized layouts. Many include specialized e-commerce features like abandoned cart recovery, product recommendations, and integrated marketing tools.",
    },
    {
      question: "Which AI website builder is best for SEO?",
      answer:
        "Framer AI and Webflow are currently leading in SEO capabilities, offering clean code, fast loading times, and comprehensive SEO tools. They automatically generate sitemaps, optimize images, create proper heading hierarchies, and allow full control over meta tags. The AI also suggests SEO improvements based on best practices and competitor analysis.",
    },
    {
      question: "Can I use AI to update existing websites?",
      answer:
        "Yes! Many AI builders offer migration tools and can work with existing websites. You can import content from platforms like WordPress, Wix, or Squarespace. The AI can analyze your current site and suggest improvements for design, content, and SEO while maintaining your brand identity.",
    },
    {
      question: "How secure are AI-generated websites?",
      answer:
        "AI-generated websites are highly secure. Reputable builders include SSL certificates, DDoS protection, regular security updates, and comply with GDPR and other privacy regulations. The AI also follows security best practices in code generation, preventing common vulnerabilities like SQL injection and XSS attacks.",
    },
    {
      question: "What are the limitations of AI builders?",
      answer:
        "While powerful, AI builders may have limitations with highly complex custom functionality, very specific design requirements, or niche integrations. They work best for standard website types and common use cases. However, many AI builders are continuously improving and adding new capabilities based on user feedback.",
    },
    {
      question: "Do AI builders use my data for training?",
      answer:
        "Most reputable AI website builders have clear privacy policies. They typically don't use your specific content or designs for training their AI models without explicit consent. Always review the privacy policy and terms of service. Many builders offer enterprise plans with enhanced data privacy guarantees.",
    },
    {
      question: "Can I customize the AI-generated design?",
      answer:
        "Yes! AI builders provide varying levels of customization. Most allow you to adjust colors, fonts, layouts, and components. Advanced builders like Framer AI offer full design control and code access. You can think of the AI as providing an intelligent starting point that you can refine to perfectly match your vision.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Everything you need to know about AI website builders
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white dark:bg-gray-800 border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
