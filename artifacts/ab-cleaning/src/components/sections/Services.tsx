import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import serviceStandard from '@assets/generated_images/service-standard.jpg';
import serviceDeep from '@assets/generated_images/service-deep.jpg';
import serviceMove from '@assets/generated_images/service-move.jpg';

const SERVICES = [
  {
    id: 'standard',
    title: 'Standard Clean',
    description: 'Perfect for maintaining a consistently beautiful home. Ideal for weekly or bi-weekly schedules.',
    price: 'From $120',
    image: serviceStandard,
    features: ['Dusting & wiping surfaces', 'Vacuuming & mopping floors', 'Bathroom sanitization', 'Kitchen counter & sink cleanup']
  },
  {
    id: 'deep',
    title: 'Deep Clean',
    description: 'A thorough top-to-bottom reset for your home. We recommend this for first-time bookings.',
    price: 'From $200',
    image: serviceDeep,
    features: ['Baseboards & door frames', 'Inside window sills', 'Cabinet exteriors detail', 'Extra attention to bathrooms']
  },
  {
    id: 'move',
    title: 'Move In / Move Out',
    description: 'Leave a pristine space behind, or step into a perfectly clean new beginning.',
    price: 'From $280',
    image: serviceMove,
    features: ['Inside all cabinets & drawers', 'Inside fridge & oven', 'Wall spot-cleaning', 'Deep scrubbing of all surfaces']
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4"
          >
            Tailored to your needs.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70 text-lg"
          >
            Choose the level of care your home requires. We bring the expertise, supplies, and precision.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover-elevate flex flex-col h-full group"
            >
              <div className="relative h-60 overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 mix-blend-multiply group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold z-20">
                  {service.price}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-serif font-bold text-2xl mb-3 text-foreground">{service.title}</h3>
                <p className="text-foreground/70 mb-6 flex-grow">{service.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map(feature => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80">
                      <CheckCircle2 size={18} className="text-secondary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="#booking"
                  className="mt-auto w-full border border-primary text-primary text-center py-3 rounded-xl font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Select Plan
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
