import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SiteArrow } from '@/components/ui/site-arrow';
import heroKitchen from '@assets/5e5afd932c9b80cbea0111585ea73a5c503827db_1787917140401.jpg';
import heroBalcony from '@assets/01e78e05ec779e3df19a43bf465cd3d1fb0dc05e_1787917140402.jpg';
import heroBedroom from '@assets/dc0cf2389a79a52d90476e86da065e535ea17057_1787917140402.jpg';
import heroBathroom from '@assets/6c2c789dfbe2fa4315a9c63576b3028953d642fa_1787917140403.jpg';
import heroDoorway from '@assets/c502a9578ff19783a829cefaaf9bb0bbdf23adaa_1787917140403.jpg';
import heroRoom from '@assets/21b55895d27905ef1437772ed7817fb25c4484cb_1787917140404.jpg';
import heroKitchenDuplicate from '@assets/5e5afd932c9b80cbea0111585ea73a5c503827db_(1)_1787917140403.jpg';
import statTile from '@assets/Rectangle_51_1787921515273.png';
import trophyIcon from '@assets/Vector_1787921515273.svg';
import shieldIcon from '@assets/Group_33885_1787921515274.svg';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-background pb-14 pt-28 sm:pb-16 sm:pt-32">
      <div className="container mx-auto max-w-[1720px] px-6 lg:px-12">
        <div className="mb-10 grid items-start gap-8 lg:mb-12 lg:grid-cols-[minmax(0,1fr)_minmax(340px,390px)] lg:gap-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[720px]"
          >
            <div className="mb-5 inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
              <MapPin size={13} />
              <span>Actief In De Kustregio</span>
            </div>
            
            <h1 className="max-w-[1050px] font-sans text-[44px] font-normal leading-[0.99] tracking-[-0.055em] text-foreground sm:text-[52px] lg:text-[64px] xl:text-[76px]">
              Ramenwasser &<br />
              <span className="xl:whitespace-nowrap">Schoonmaak In Oostende</span>
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[390px] lg:pt-1"
          >
            <p className="mb-5 text-sm font-normal leading-[1.3] text-foreground/80 sm:text-base">
              Gespecialiseerd in vakantiehuizen, Airbnb's en gemene delen. Meer dan 6 jaar ervaring aan de kust.
            </p>
            
            <a 
              href="#quote" 
              className="group mb-5 inline-flex items-center gap-2 rounded-[15px] bg-transparent bg-no-repeat px-4 pt-3 pb-2.5 text-sm font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95 sm:rounded-[15px] sm:px-5 sm:pt-3.5 sm:pb-3"
              style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
            >
              Offerte aanvragen
              <SiteArrow className="w-[16px] transition-transform group-hover:translate-x-0.5" />
            </a>

            <div className="flex flex-nowrap gap-x-5 sm:gap-x-6">
              <div className="flex items-start gap-2">
                <div className="relative mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px]">
                  <img src={statTile} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" />
                  <img src={trophyIcon} alt="" aria-hidden="true" className="relative h-auto w-[20px] sm:w-[24px]" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight text-foreground sm:text-base">500+</p>
                  <p className="text-[10px] leading-tight text-foreground/70 sm:text-xs">Tevreden klanten</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="relative mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px]">
                  <img src={statTile} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" />
                  <img src={shieldIcon} alt="" aria-hidden="true" className="relative h-[22px] w-auto sm:h-[26px]" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight text-foreground sm:text-base">100%</p>
                  <p className="text-[10px] leading-tight text-foreground/70 sm:text-xs">Tevredenheidsgarantie</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2.5 sm:space-y-3"
        >
          <div className="grid grid-cols-[0.8fr_1.65fr_0.8fr] gap-2.5 sm:gap-3">
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[250px]">
              <img src={heroBathroom} alt="Badkamer" className="h-full w-full object-cover" />
            </div>
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[250px]">
              <img src={heroBedroom} alt="Slaapkamer" className="h-full w-full object-cover object-center" />
            </div>
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[250px]">
              <img src={heroBalcony} alt="Balkon met ramen" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-[1.45fr_1fr_1.45fr_1fr] gap-2.5 sm:gap-3">
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[190px]">
              <img src={heroKitchen} alt="Woonruimte met keuken" className="h-full w-full object-cover" />
            </div>
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[190px]">
              <img src={heroRoom} alt="Lichte kamer" className="h-full w-full object-cover object-bottom" />
            </div>
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[190px]">
              <img src={heroKitchenDuplicate} alt="Woonruimte met keuken" className="h-full w-full object-cover" />
            </div>
            <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[160px] xl:h-[190px]">
              <img src={heroDoorway} alt="Deuren en ramen" className="h-full w-full object-cover object-bottom" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
