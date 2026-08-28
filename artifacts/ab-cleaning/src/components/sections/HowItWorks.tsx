import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const BULLETS = [
  'Perfect voor ramen',
  'Reinigen met de beste en veiligste middelen',
  'Perfecte en het beste'
];

export function HowItWorks() {
  return (
    <section id="kwaliteit" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 tracking-wider uppercase">
                De Beste Schoonmaakoplossing
              </div>
              <h2 className="text-4xl md:text-5xl font-sans font-bold text-foreground tracking-tight mb-8">
                Kwaliteit<br />
                <span className="text-primary">van aan de kust</span>
              </h2>
              
              <p className="text-foreground/80 text-lg mb-6 leading-relaxed">
                Voor meer dan 7 jaar werken wij met toewijding aan het leveren van hoogwaardige schoonmaakdiensten met <span className="font-bold">kwaliteit van aan de kust</span>.
              </p>
              
              <p className="text-foreground/80 text-lg mb-10 leading-relaxed">
                Of het nu gaat om je pand te laten stralen of een ruimte perfect in orde te houden, duidelijk. Met de beste middelen, aandacht, dedicated team en perfecte resultaat.
              </p>

              <ul className="space-y-4">
                {BULLETS.map((bullet, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 text-foreground font-medium"
                  >
                    <CheckCircle2 className="text-primary" size={24} />
                    {bullet}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 border border-border flex flex-col items-center justify-center gap-3 aspect-square shadow-sm"
              >
                <div className="text-primary p-3 bg-primary/10 rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                </div>
                <span className="font-bold text-foreground">Keuken</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border flex flex-col items-center justify-center gap-3 aspect-square shadow-sm"
              >
                <div className="text-primary p-3 bg-primary/10 rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                </div>
                <span className="font-bold text-foreground">Badkamer</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 border border-border flex flex-col items-center justify-center gap-3 aspect-square shadow-sm"
              >
                <div className="text-primary p-3 bg-primary/10 rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                </div>
                <span className="font-bold text-foreground">Werkbladen & oppervlakken</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl p-6 border border-border flex flex-col items-center justify-center gap-3 aspect-square shadow-sm"
              >
                <div className="text-primary p-3 bg-primary/10 rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <span className="font-bold text-foreground">Interieur & details</span>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
