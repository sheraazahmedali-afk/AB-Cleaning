import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'Do I need to be home during the cleaning?',
    answer: 'Not at all. Many of our clients provide us with a spare key or lockbox code. Our vetted professionals are fully insured and trustworthy, so you can return to a sparkling clean home without disrupting your day.'
  },
  {
    question: 'Do you bring your own cleaning supplies?',
    answer: 'Yes, we provide all high-quality, professional-grade cleaning supplies and equipment. If you have specific eco-friendly preferences or allergies, please let us know and we can accommodate with specialized products.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We require 24 hours notice for cancellations or rescheduling. Cancellations made with less than 24 hours notice may be subject to a nominal fee to compensate our team members for their blocked schedule.'
  },
  {
    question: 'Are your cleaners background checked?',
    answer: 'Absolutely. Security and trust are our core pillars. Every team member undergoes a comprehensive national background check, reference verification, and rigorous training before they ever enter a client\'s home.'
  },
  {
    question: 'How do I pay for the service?',
    answer: 'We operate a cashless, secure system. A card is held on file during booking, but you are only charged after the service is completed and you are 100% satisfied.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4"
          >
            Common Questions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70"
          >
            Everything you need to know about our premium service.
          </motion.p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className="border border-border rounded-xl overflow-hidden bg-card"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-foreground pr-8">{faq.question}</span>
                  <ChevronDown 
                    className={`text-foreground/50 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
                    size={20} 
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-foreground/70 text-sm leading-relaxed border-t border-border/50 pt-4 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
