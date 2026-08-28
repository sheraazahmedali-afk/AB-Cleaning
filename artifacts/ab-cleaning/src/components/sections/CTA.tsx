import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function CTA() {
  return (
    <section id="booking" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card border border-border shadow-xl rounded-3xl overflow-hidden flex flex-col md:flex-row"
        >
          {/* Form Side */}
          <div className="md:w-3/5 p-8 md:p-12">
            <h2 className="text-3xl font-serif font-bold mb-2 text-foreground">Ready for a spotless home?</h2>
            <p className="text-foreground/70 mb-8 text-sm">
              Fill out the details below and we'll reach out within an hour to confirm your booking and exact pricing.
            </p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name</label>
                  <input 
                    type="text" 
                    id="firstName"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow text-foreground"
                    placeholder="Jane"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow text-foreground"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow text-foreground"
                  placeholder="jane@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-foreground">Desired Service</label>
                <select 
                  id="service"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow text-foreground appearance-none"
                >
                  <option value="standard">Standard Clean</option>
                  <option value="deep">Deep Clean</option>
                  <option value="move">Move In / Move Out Clean</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold hover:bg-primary/90 transition-all hover-elevate mt-4 flex items-center justify-center gap-2 group"
              >
                Request Booking
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="md:w-2/5 bg-primary p-8 md:p-12 text-primary-foreground flex flex-col justify-center">
            <h3 className="font-serif text-2xl font-bold mb-6">What happens next?</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold mb-1">Quick Confirmation</h4>
                  <p className="text-primary-foreground/70 text-sm">We'll review your request and confirm availability within 1 business hour.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold mb-1">Transparent Pricing</h4>
                  <p className="text-primary-foreground/70 text-sm">No hidden fees. You'll know exactly what you're paying before we start.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold mb-1">Peace of Mind</h4>
                  <p className="text-primary-foreground/70 text-sm">Relax knowing your home is in the hands of vetted, insured professionals.</p>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
