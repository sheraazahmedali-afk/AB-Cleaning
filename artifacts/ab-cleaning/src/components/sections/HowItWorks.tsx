import { motion } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    title: 'Book Online',
    description: 'Select your service, choose a time that works for you, and get instant pricing.'
  },
  {
    num: '02',
    title: 'We Clean',
    description: 'Our vetted professionals arrive fully equipped to deliver a meticulous clean.'
  },
  {
    num: '03',
    title: 'You Relax',
    description: 'Come home to a pristine space. Rate your experience and manage future bookings easily.'
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6"
            >
              Simple. Calm. Seamless.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-foreground/70 text-lg mb-8 leading-relaxed"
            >
              We've stripped away the friction. From booking to walking through your sparkling front door, every step is designed to bring you peace of mind.
            </motion.p>
            <motion.a 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              href="#booking"
              className="inline-flex text-primary font-semibold hover:text-primary/80 transition-colors border-b-2 border-primary/30 hover:border-primary pb-1"
            >
              Start your booking →
            </motion.a>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-12 left-10 right-10 h-px bg-border z-0"></div>

            {STEPS.map((step, index) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + (index * 0.2) }}
                className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <div className="w-24 h-24 rounded-full bg-background border border-border shadow-sm flex items-center justify-center font-serif text-3xl font-bold text-primary mb-6">
                  {step.num}
                </div>
                <h3 className="font-serif font-bold text-xl mb-3 text-foreground">{step.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
