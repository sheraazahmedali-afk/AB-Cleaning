import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { Link } from 'wouter';

export function CTA() {
  return (
    <section id="contact" className="py-24 relative bg-background">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px] relative z-10">
        
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-primary-foreground rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-16 shadow-lg"
        >
          <div>
            <div className="flex items-center gap-2 text-cta mb-2">
              <span className="text-xl leading-none">+</span>
              <h3 className="font-sans font-bold text-xl">Professionele reiniging, betaalbaar & betrouwbaar</h3>
            </div>
            <p className="text-primary-foreground/90">Uw pand weer in topconditie. Vraag vandaag nog een vrijblijvende offerte aan.</p>
          </div>
          <Link 
            href="#contact-form"
            className="shrink-0 bg-white text-primary px-6 py-3 rounded-full font-bold hover:bg-white/90 transition-colors shadow-sm flex items-center gap-2"
          >
            Offerte aanvragen
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        <div id="contact-form" className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-3/5"
          >
            <div className="text-primary text-xs font-bold tracking-wider uppercase mb-4">
              — CONTACT & OFFERTE
            </div>
            <h2 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-4">
              Vraag uw <span className="text-primary">gratis</span> offerte aan
            </h2>
            <p className="text-foreground/70 mb-10 max-w-lg">
              Vul het formulier in en ontvang <span className="font-bold text-foreground">binnen 24 uur</span> een vrijblijvende offerte op maat. Snel, eenvoudig en zonder verplichtingen.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-foreground">Naam *</label>
                  <input 
                    type="text" 
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                    placeholder="Voor- en achternaam"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-foreground">E-mailadres *</label>
                  <input 
                    type="email" 
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                    placeholder="voorbeeld@email.be"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold text-foreground">Telefoonnummer *</label>
                  <input 
                    type="tel" 
                    id="phone"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                    placeholder="04XX XX XX XX"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-bold text-foreground">Type dienst *</label>
                  <select 
                    id="service"
                    defaultValue=""
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground appearance-none"
                  >
                    <option value="" disabled>Selecteer een dienst</option>
                    <option value="ramenwassen">Ramenwassen</option>
                    <option value="kantoren">Kantoren</option>
                    <option value="gemene-delen">Gemeenschappelijke delen</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-foreground">Bericht *</label>
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground resize-none"
                  placeholder="Vertel ons meer over uw project of wensen..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-foreground/70">
                  <div className="bg-primary/20 text-primary p-1 rounded-full">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  Uw gegevens zijn veilig en worden niet gedeeld.
                </div>
                <button 
                  type="submit"
                  className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  Offerte aanvragen
                </button>
              </div>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/5"
          >
            <div className="bg-primary p-8 md:p-10 rounded-[2rem] text-primary-foreground h-full">
              
              <div className="mb-8">
                <div className="flex items-start gap-4 mb-2">
                  <div className="bg-white p-2 rounded-full text-primary mt-1">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Adres</h4>
                    <p className="text-primary-foreground/90 text-sm leading-relaxed">
                      AC Cleaning<br />
                      Industrielaan 12, 8400 Oostende<br />
                      Actief in Oostende & omgeving
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-start gap-4 mb-2">
                  <div className="bg-white p-2 rounded-full text-primary mt-1">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Contact</h4>
                    <p className="text-primary-foreground/90 text-sm leading-relaxed">
                      +32 486 34 10 12<br />
                      info@accleaning.be
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <div className="flex items-start gap-4 mb-2">
                  <div className="bg-white p-2 rounded-full text-primary mt-1">
                    <Clock size={20} />
                  </div>
                  <div className="w-full">
                    <h4 className="font-bold text-lg mb-2">Openingsuren</h4>
                    <div className="flex justify-between text-sm text-primary-foreground/90 mb-1">
                      <span>Maandag - Vrijdag</span>
                      <span>10:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between text-sm text-primary-foreground/90 mb-1">
                      <span>Zaterdag</span>
                      <span>10:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between text-sm text-primary-foreground/90">
                      <span>Zondag</span>
                      <span>Gesloten</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Volg ons</h4>
                <div className="flex items-center gap-3">
                  <a href="#" className="bg-white text-primary p-2 rounded-full hover:bg-white/90 transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="bg-white text-primary p-2 rounded-full hover:bg-white/90 transition-colors">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
