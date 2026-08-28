import { Clock, ShieldCheck, MessageCircle, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';

const FEATURES = [
  {
    icon: Clock,
    title: 'Snelle service',
    description: 'Wij plannen flexibel en reageren snel op uw aanvraag.'
  },
  {
    icon: ShieldCheck,
    title: 'Vakkundig resultaat',
    description: 'Netjes, zorgvuldig en met oog voor detail uitgevoerd.'
  },
  {
    icon: MessageCircle,
    title: 'Duidelijke communicatie',
    description: 'Heldere afspraken en correcte opvolging van begin tot eind.'
  },
  {
    icon: MapPin,
    title: 'Lokale expertise',
    description: 'Actief in Oostende en omgeving, met kennis van de regio.'
  }
];

export function Features() {
  return (
    <section id="over-ons" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary text-xs font-bold mb-6 tracking-wider uppercase">
                OVER ONS
              </div>
              
              <h2 className="text-4xl md:text-5xl font-sans font-bold text-primary tracking-tight mb-6">
                Betrouwbaar,<br />
                ervaren en lokaal
              </h2>
              
              <p className="text-foreground/70 text-lg leading-relaxed mb-10 max-w-lg">
                AC Cleaning staat voor betrouwbare schoonmaakdiensten met oog voor detail. Wij leveren kwaliteit en service op maat in Oostende en de omliggende regio.
              </p>
            </motion.div>
          </div>

          <div className="lg:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {FEATURES.map((feature, index) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-start p-6 bg-card border border-border rounded-2xl shadow-sm"
                >
                  <div className="text-primary mb-4">
                    <feature.icon size={28} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-sans font-bold text-lg mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link 
                href="#contact" 
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-colors shadow-sm group"
              >
                Offerte aanvragen
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
