import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import heroImg from '@assets/generated_images/hero-living-room.jpg';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 text-primary text-sm font-medium mb-6">
              <Star size={14} className="fill-primary" />
              <span>San Francisco's Premier Cleaning Service</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-serif leading-[1.1] text-foreground mb-6">
              A cleaner home, <br />
              <span className="text-primary italic font-light">a clearer mind.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/70 mb-10 leading-relaxed max-w-lg">
              Trustworthy, polished cleaning designed to make your life simpler. 
              We handle the details so you can breathe easier in a premium space.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href="#booking" 
                className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-semibold hover:bg-primary/90 transition-all hover-elevate shadow-md flex items-center justify-center gap-2 group"
              >
                Book a Cleaning
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="w-full sm:w-auto bg-transparent text-foreground border border-border px-8 py-4 rounded-full text-base font-semibold hover:bg-muted transition-all text-center"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4 text-sm text-foreground/60 font-medium">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Customer" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-amber-500">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-current" />)}
                </div>
                <span>Trusted by 2,000+ homes</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
            <img 
              src={heroImg} 
              alt="Beautifully clean, premium living room" 
              className="w-full h-full object-cover"
            />
            
            {/* Decorative badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-6 left-6 right-6 md:right-auto md:w-64 bg-background/95 backdrop-blur-sm p-4 rounded-xl shadow-lg z-20 flex items-start gap-4 border border-border/50"
            >
              <div className="bg-green-100 text-green-700 p-2 rounded-full shrink-0 mt-1">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="font-serif font-bold text-foreground">100% Guaranteed</p>
                <p className="text-sm text-foreground/70">Not happy? We'll re-clean for free.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
