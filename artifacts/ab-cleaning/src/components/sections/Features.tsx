import { ShieldCheck, Leaf, Clock, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Vetted & Insured',
    description: 'Every cleaner passes strict background checks and is fully insured.'
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Options',
    description: 'Safe, sustainable products available that protect your family and pets.'
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book online instantly. We work around your busy lifestyle.'
  },
  {
    icon: Award,
    title: 'Satisfaction Guarantee',
    description: 'We hold ourselves to the highest standards. Your joy is guaranteed.'
  }
];

export function Features() {
  return (
    <section className="py-12 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="bg-primary-foreground/10 p-4 rounded-full mb-4">
                <feature.icon size={28} className="text-primary-foreground" />
              </div>
              <h3 className="font-serif font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-[250px]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
