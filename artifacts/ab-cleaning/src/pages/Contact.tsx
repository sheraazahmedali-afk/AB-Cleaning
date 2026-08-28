import { useRef, useState, type DragEvent, type FormEvent } from 'react';
import { Clock3, Mail, MapPin, MessageCircle, Paperclip, Phone, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SiteArrow } from '@/components/ui/site-arrow';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';
import contactImage from '@assets/5e5afd932c9b80cbea0111585ea73a5c503827db_1787917140401.jpg';

const SERVICE_OPTIONS = [
  "Vakantiehuizen/Airbnb's",
  'Kantoren',
  'Gemene delen',
  'Opritten & Terras',
  'Schoonmaak na bouw',
  'Ramen wassen',
  'Andere',
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const inputClassName =
  'mt-1 h-11 w-full rounded-[6px] border border-[#E1D7BD] bg-background/40 px-3 text-sm text-foreground outline-none placeholder:text-foreground/35 transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15';

const actionClass =
  'group inline-flex items-center justify-center gap-2 rounded-[15px] bg-transparent bg-no-repeat px-5 pt-3.5 pb-3 text-sm font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2';

function FileUploadField({
  files,
  error,
  isDragging,
  inputRef,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onFilesSelected,
}: {
  files: File[];
  error: string;
  isDragging: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onDragEnter: () => void;
  onDragLeave: () => void;
  onDragOver: (event: DragEvent<HTMLDivElement>) => void;
  onDrop: (event: DragEvent<HTMLDivElement>) => void;
  onFilesSelected: (files: FileList | null) => void;
}) {
  return (
    <div>
      <span className="block text-sm font-medium text-foreground">
        Foto&apos;s toevoegen <span className="font-normal text-foreground/55">(optioneel)</span>
      </span>
      <div
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={`relative mt-2 rounded-[8px] border border-dashed px-5 py-7 text-center transition-colors ${
          isDragging ? 'border-primary bg-secondary/50' : 'border-[#D6C9A9] bg-background/35 hover:border-primary'
        }`}
      >
        <input
          ref={inputRef}
          id="photos"
          name="photos"
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          multiple
          onChange={(event) => onFilesSelected(event.target.files)}
          className="sr-only"
        />
        <Upload size={22} strokeWidth={1.5} className="mx-auto text-primary" />
        <p className="mt-2 text-sm font-medium text-foreground">Sleep foto&apos;s hierheen</p>
        <p className="mt-1 text-xs text-foreground/55">of</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-foreground"
        >
          <Paperclip size={14} strokeWidth={1.7} />
          Kies bestanden
        </button>
        <p className="mt-3 text-[11px] text-foreground/50">JPG, PNG of WEBP · max. 5MB per bestand</p>
      </div>
      {files.length > 0 && (
        <p className="mt-2 text-xs text-primary" role="status">
          {files.length === 1 ? files[0].name : `${files.length} bestanden geselecteerd`}
        </p>
      )}
      {error && (
        <p className="mt-2 text-xs text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (fileList: FileList | null) => {
    const nextFiles = Array.from(fileList ?? []);
    const invalidFile = nextFiles.find((file) => !ACCEPTED_FILE_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE);

    if (invalidFile) {
      const reason = !ACCEPTED_FILE_TYPES.includes(invalidFile.type)
        ? 'Gebruik JPG, PNG of WEBP-bestanden.'
        : 'Elk bestand mag maximaal 5MB groot zijn.';
      setFiles([]);
      setFileError(reason);
      if (inputRef.current) inputRef.current.value = '';
      return;
    }

    setFiles(nextFiles);
    setFileError('');
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (fileError) return;
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-grow">
        <section id="contact" className="bg-background pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="container mx-auto grid max-w-[1720px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-5 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                Neem Contact Op
              </div>
              <h1 className="max-w-[800px] font-sans text-[40px] font-normal leading-[0.98] tracking-[-0.055em] text-foreground sm:text-[57px] lg:text-[72px]">
                Contact | Gratis Offerte
                <br />
                Schoonmaak Oostende
              </h1>
              <p className="mt-6 max-w-[580px] text-sm leading-[1.45] text-foreground/80 sm:text-base">
                Vraag vandaag nog uw gratis offerte aan. We nemen binnen 24 uur contact met u op om uw wensen te bespreken en samen de beste aanpak te bepalen.
              </p>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <a
                  href="tel:0465441812"
                  className={actionClass}
                  style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
                >
                  <Phone size={16} strokeWidth={1.8} />
                  Bel ons — 0465 44 18 12
                  <SiteArrow className="w-[16px]" />
                </a>
                <a
                  href="mailto:info@abcleaning.be"
                  className={actionClass}
                  style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
                >
                  <Mail size={16} strokeWidth={1.8} />
                  Email ons — info@abcleaning.be
                  <SiteArrow className="w-[16px]" />
                </a>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-sm text-foreground/70">
                <MapPin size={17} strokeWidth={1.6} className="text-primary" />
                Aan de kust
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-[1.25rem]"
            >
              <img src={contactImage} alt="Lichte woonruimte in Oostende" className="aspect-[1.45] h-full w-full object-cover" />
            </motion.div>
          </div>
        </section>

        <section className="bg-secondary/35 py-16 sm:py-20 lg:py-28">
          <div className="container mx-auto grid max-w-[1720px] items-start gap-8 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-12">
            <motion.div
              id="quote-form"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[1.15rem] bg-[#FFF0CC] p-6 sm:p-8 lg:p-10"
            >
              <div className="mb-7">
                <div className="mb-4 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                  Gratis &amp; Vrijblijvend
                </div>
                <h2 className="font-sans text-[36px] font-normal leading-none tracking-[-0.05em] text-foreground sm:text-[48px]">
                  Vraag offerte aan
                </h2>
                <p className="mt-3 max-w-[570px] text-sm leading-[1.45] text-foreground/70">
                  Vul uw gegevens in en vertel ons kort waar u hulp bij nodig heeft. We reageren binnen 24 uur.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate={false}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-foreground">
                    Naam <span className="text-primary">*</span>
                    <input className={inputClassName} name="name" placeholder="Uw naam" required />
                  </label>
                  <label className="block text-sm font-medium text-foreground">
                    Telefoon
                    <input className={inputClassName} name="phone" type="tel" placeholder="0465 44 18 12" />
                  </label>
                  <label className="block text-sm font-medium text-foreground">
                    Email <span className="text-primary">*</span>
                    <input className={inputClassName} name="email" type="email" placeholder="uw@email.be" required />
                  </label>
                  <label className="block text-sm font-medium text-foreground">
                    Type dienst <span className="text-primary">*</span>
                    <select className={`${inputClassName} appearance-none`} name="service" defaultValue="" required>
                      <option value="" disabled>
                        Kies een dienst
                      </option>
                      {SERVICE_OPTIONS.map((service) => (
                        <option key={service}>{service}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="mt-5 block text-sm font-medium text-foreground">
                  Beschrijving van uw project
                  <textarea
                    className="mt-1 min-h-[130px] w-full resize-y rounded-[6px] border border-[#E1D7BD] bg-background/40 px-3 py-3 text-sm text-foreground outline-none placeholder:text-foreground/35 transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                    name="description"
                    placeholder="Vertel ons kort wat u nodig heeft..."
                  />
                </label>

                <div className="mt-5">
                  <FileUploadField
                    files={files}
                    error={fileError}
                    isDragging={isDragging}
                    inputRef={inputRef}
                    onDragEnter={() => setIsDragging(true)}
                    onDragLeave={() => setIsDragging(false)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={handleDrop}
                    onFilesSelected={handleFiles}
                  />
                </div>

                <button
                  type="submit"
                  className={`${actionClass} mt-7`}
                  style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
                >
                  {submitted ? 'Aanvraag verzonden' : 'Verstuur aanvraag'}
                  <SiteArrow className="w-[16px]" />
                </button>
                {submitted && (
                  <p className="mt-3 text-sm text-primary" role="status">
                    Bedankt, we nemen binnen 24 uur contact met u op.
                  </p>
                )}
              </form>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 lg:sticky lg:top-28"
            >
              <div className="rounded-[1.15rem] bg-primary p-7 text-primary-foreground sm:p-9">
                <div className="mb-4 inline-flex items-center rounded-md bg-cta px-2.5 py-1 text-xs font-medium text-cta-foreground sm:text-sm">
                  Openingstijden
                </div>
                <h2 className="font-sans text-[30px] font-normal leading-[1.02] tracking-[-0.045em] sm:text-[40px]">
                  Wanneer zijn wij bereikbaar?
                </h2>

                <div className="mt-7 space-y-4 border-t border-white/20 pt-6 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <Clock3 size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-cta" />
                    <div>
                      <p className="font-medium">Maandag - Zaterdag</p>
                      <p className="mt-1 text-primary-foreground/75">07:00 - 18:00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock3 size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-cta" />
                    <div>
                      <p className="font-medium">Zondag</p>
                      <p className="mt-1 text-primary-foreground/75">Gesloten</p>
                    </div>
                  </div>
                </div>

                <a
                  href="tel:0465441812"
                  className="mt-7 flex items-center justify-between gap-4 rounded-[10px] bg-white/10 px-4 py-4 transition-colors hover:bg-white/15"
                >
                  <div className="flex items-center gap-3">
                    <Phone size={19} strokeWidth={1.7} className="text-cta" />
                    <div>
                      <p className="text-sm font-medium">Spoed? Bel direct</p>
                      <p className="mt-1 text-sm text-primary-foreground/75">0465 44 18 12</p>
                    </div>
                  </div>
                  <SiteArrow color="light" className="w-[20px]" />
                </a>
              </div>

              <div className="rounded-[1.15rem] bg-background p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <MessageCircle size={19} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">Liever eerst overleggen?</h3>
                    <p className="mt-1.5 text-sm leading-[1.45] text-foreground/70">
                      Bel of stuur een bericht. We denken graag met u mee over de juiste dienst.
                    </p>
                  </div>
                </div>
                <a href="mailto:info@abcleaning.be" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-foreground">
                  <Mail size={15} strokeWidth={1.7} />
                  info@abcleaning.be
                </a>
              </div>
            </motion.aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}