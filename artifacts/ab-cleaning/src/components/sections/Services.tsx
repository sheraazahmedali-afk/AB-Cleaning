import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import serviceStandard from '@assets/generated_images/service-standard.jpg';
import serviceDeep from '@assets/generated_images/service-deep.jpg';
import serviceMove from '@assets/generated_images/service-move.jpg';

const SERVICES = [
  {
    id: 'ramen',
    title: 'Ramenwassen',
    description: 'Streeploze ramen voor een helder...',
    image: serviceStandard,
  },
  {
    id: 'kantoren',
    title: 'Kantoren',
    description: 'Schone en frisse werkom...',
    image: serviceDeep,
  },
  {
    id: 'gemeenschappelijk',
    title: 'Gemeenschappelijke delen',
    description: 'Professionele reiniging voor gebouwen...',
    image: serviceMove,
  }
];

export function Services() {
  return (
    <section id="diensten" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        <div className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2"
          >
            <span className="text-cta font-bold text-sm tracking-widest uppercase">— Onze diensten</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-primary-foreground tracking-tight">
              Ontdek onze<br />schoonmaakdiensten
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-card rounded-[2rem] overflow-hidden border border-border shadow-sm flex flex-col h-full group"
            >
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <h3 className="font-sans font-bold text-2xl mb-3 text-foreground">{service.title}</h3>
                <p className="text-foreground/70 mb-8 flex-grow leading-relaxed">{service.description}</p>
                
                <a 
                  href="#contact"
                  className="mt-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ArrowRight size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
