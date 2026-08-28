import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Sarah Janssens',
    role: 'Eigenaar Vakantiehuis',
    content: 'Fantastische service. Elke keer als ik mijn gasten verwelkom, ruikt en oogt het huis als nieuw. Zeer betrouwbare partner voor ons vakantiehuis aan zee.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marc Peeters',
    role: 'Syndicus',
    content: 'Stipt, grondig en een vlotte communicatie. Ze onderhouden de gemene delen van ons appartementsgebouw al 3 jaar naar volle tevredenheid.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Desmet',
    role: 'Airbnb Host',
    content: 'De planning is flexibel en het team is uiterst professioneel. Ze controleren zelfs of er schade is na elke check-out. Echt een geruststelling!',
    rating: 5,
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-sans font-medium mb-4"
          >
            Wat Onze Klanten Zeggen
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-primary-foreground/80 text-lg"
          >
            Meer dan 500 tevreden klanten in Oostende en omstreken.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-8 relative hover:-translate-y-1 transition-transform"
            >
              <Quote className="absolute top-8 right-8 text-white/10" size={48} />
              
              <div className="flex gap-1 mb-6 text-cta">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-current" />
                ))}
              </div>
              
              <p className="text-primary-foreground/90 leading-relaxed mb-8 relative z-10 text-lg">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 font-bold text-white">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-primary-foreground">{review.name}</h4>
                  <p className="text-sm text-primary-foreground/60">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
