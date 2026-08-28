import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'Moet ik aanwezig zijn tijdens de schoonmaak?',
    answer: 'Zeker niet. Veel van onze klanten laten een sleutel achter in een sleutelkastje. Ons team is volledig betrouwbaar en we zorgen ervoor dat de woning perfect is afgesloten na de schoonmaak.'
  },
  {
    question: 'Brengen jullie eigen schoonmaakproducten mee?',
    answer: 'Ja, wij voorzien alle professionele schoonmaakproducten en materialen (stofzuigers, dweilsystemen, etc.). U hoeft zelf niets te voorzien.'
  },
  {
    question: 'Kan ik ook in het weekend rekenen op jullie?',
    answer: 'Ja, voor vakantiehuizen en Airbnb\'s weten we dat de wissels vaak op vrijdag, zaterdag of zondag vallen. Wij zijn 7/7 beschikbaar.'
  },
  {
    question: 'Hoe snel kunnen jullie starten?',
    answer: 'Vaak kunnen we al binnen enkele dagen opstarten voor gemene delen, of meteen meedraaien in de planning voor Airbnb-wissels. Neem contact op voor onze exacte beschikbaarheid.'
  },
  {
    question: 'Zijn jullie verzekerd bij schade?',
    answer: 'Uiteraard. Wij zijn volledig verzekerd. Mocht er onverhoopt toch iets misgaan tijdens de schoonmaak, dan wordt dit professioneel en snel opgelost.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-sans font-medium text-foreground mb-4"
          >
            Veelgestelde Vragen
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70"
          >
            Vind snel een antwoord op uw vraag.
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
