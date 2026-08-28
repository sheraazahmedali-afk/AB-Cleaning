import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    content: 'Absolutely incredible service. I came home from a long trip to a house that looked and smelled brand new. The attention to detail is unmatched.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Apartment Renter',
    content: 'Reliable, quiet, and extremely thorough. They found dust I didn’t even know I had. I’ve recommended AB Cleaning to everyone in my building.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Busy Mother',
    content: 'Booking is so simple, and the team is always professional. Having them come bi-weekly has genuinely improved my mental health. Worth every penny.',
    rating: 5,
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
          >
            Don't just take our word for it.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-primary-foreground/80 text-lg"
          >
            Hear from families who have reclaimed their time and peace of mind.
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
              className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-8 relative"
            >
              <Quote className="absolute top-8 right-8 text-primary-foreground/10" size={48} />
              
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-current" />
                ))}
              </div>
              
              <p className="text-primary-foreground/90 leading-relaxed mb-8 relative z-10 text-lg">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/20 overflow-hidden flex-shrink-0">
                  <img 
                    src={`https://i.pravatar.cc/150?img=${review.id + 20}`} 
                    alt={review.name}
                    className="w-full h-full object-cover"
                  />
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
