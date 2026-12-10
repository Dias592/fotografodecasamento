import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import SchemaOrg from '@/components/SchemaOrg';
import ServiceFAQ from '@/components/ServiceFAQ';
import LanguageBanner from '@/components/LanguageBanner';
import { getBreadcrumbListSchema } from '@/lib/schema';
import { pageKeywords } from '@/lib/seo-keywords';
import { SHIMMER_BLUR_DATA_URL } from '@/lib/utils';

const SLUG = 'wedding-photographer-sao-paulo';
const CANONICAL = `https://ivandiasfotografo.com.br/${SLUG}/`;

export const metadata: Metadata = {
  title: 'Wedding Photographer in São Paulo | Ivan Dias',
  description:
    'Looking for a wedding photographer near me in São Paulo? Ivan Dias — 700+ weddings, full photo & video coverage, pre-wedding shoots. Request a free quote.',
  keywords: pageKeywords['wedding-photographer-sao-paulo'],
  alternates: {
    canonical: CANONICAL,
    languages: { 'pt-BR': 'https://ivandiasfotografo.com.br/' },
  },
  openGraph: {
    type: 'website',
    title: 'Wedding Photographer in São Paulo | Ivan Dias',
    description:
      'Award-winning wedding photographer near me in São Paulo. 700+ weddings, full photo & video, pre-wedding sessions. Ivan Dias.',
    url: CANONICAL,
    images: [{ url: '/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias — Wedding Photographer in São Paulo' }],
  },
};

const faqItems = [
  {
    question: 'How do I find the best wedding photographer near me in São Paulo?',
    answer:
      'Ivan Dias is based in Moema, São Paulo, and covers weddings across the city and Greater São Paulo — including the ABC region, the coast (Guarujá, Ilhabela), and destination weddings throughout Brazil. Contact via WhatsApp for availability.',
  },
  {
    question: 'What does full wedding coverage include?',
    answer:
      'Full coverage starts with the getting-ready (making of) and runs through the ceremony and reception. It includes both photography and videography delivered as a high-resolution digital gallery and a cinematic highlight film.',
  },
  {
    question: 'Do you offer wedding videography as well?',
    answer:
      'Yes. Photo and video are captured by an integrated team, ensuring consistent style between the stills and the film. The highlight video is delivered in high resolution, ready to share or screen.',
  },
  {
    question: 'How much does a wedding photographer cost in São Paulo?',
    answer:
      'Pricing varies depending on coverage selected — photography only, videography only, or a combined package with album. Contact via WhatsApp for a personalised quote.',
  },
  {
    question: 'How far in advance should I book a wedding photographer?',
    answer:
      'São Paulo venues fill up fast — most couples book 10 to 18 months ahead for peak season dates (June to August and October to December). Contact early to check availability for your date.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Wedding Photography in São Paulo',
      serviceType: 'Wedding Photography',
      provider: { '@id': 'https://ivandiasfotografo.com.br/#localbusiness' },
      areaServed: { '@type': 'Place', name: 'São Paulo, SP, Brazil' },
      availableLanguage: [
        { '@type': 'Language', name: 'Portuguese' },
        { '@type': 'Language', name: 'English' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

const WHATSAPP_URL =
  'https://wa.me/5511953025177?text=Hello%20Ivan!%20I%20found%20your%20site%20and%20would%20like%20to%20know%20about%20wedding%20photography%20in%20S%C3%A3o%20Paulo.';

const GALLERY = [
  {
    src: '/images/galeria/cerimonia/casamento-sao-paulo-cerimonia-01.webp',
    alt: 'Couple at ceremony — Ivan Dias Wedding Photographer São Paulo',
  },
  {
    src: '/images/galeria/festa/casamento-sao-paulo-festa-03.webp',
    alt: 'Wedding reception in São Paulo',
  },
  {
    src: '/images/galeria/pre-wedding/casamento-sao-paulo-pre-wedding-04.webp',
    alt: 'Pre-wedding engagement shoot in São Paulo',
  },
  {
    src: '/images/galeria/detalhes/casamento-sao-paulo-detalhes-02.webp',
    alt: 'Wedding details and rings — São Paulo',
  },
];

export default function WeddingPhotographerSaoPauloPage() {
  return (
    <>
      <LanguageBanner />

      <SchemaOrg schema={[getBreadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Wedding Photographer São Paulo', url: `/${SLUG}` },
      ])]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-blue-deep text-cream md:grid md:grid-cols-2">
        <span
          aria-hidden="true"
          className="bg-number pointer-events-none absolute -right-16 top-0 z-10 select-none font-heading text-[14rem] leading-none text-cream opacity-[0.06] md:text-[22rem]"
        >
          SPW
        </span>

        <div className="relative z-10 flex flex-col justify-center px-6 pb-24 pt-36 md:min-h-[85vh] md:px-16 md:pb-32 md:pt-44">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
            São Paulo · Brazil
          </span>
          <h1 className="mt-4 max-w-xl font-heading text-4xl font-black italic tracking-tightest md:text-6xl">
            Wedding Photographer in São Paulo
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/70 md:text-lg">
            Ivan Dias is a São Paulo–based wedding photographer with 700+ weddings across
            Brazil. Full photo &amp; video coverage, from the getting-ready to the last dance.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-blue-accent px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:scale-105 focus-visible-ring"
            >
              Request a quote
            </a>
            <Link
              href="/portfolio/"
              className="inline-flex rounded-full border border-cream/30 px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:border-cream hover:text-white focus-visible-ring"
            >
              View portfolio
            </Link>
          </div>
        </div>

        <div className="relative">
          <Image
            src="/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp"
            alt="Couple embracing at their wedding — Ivan Dias Wedding Photographer São Paulo"
            width={1400}
            height={2172}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="block h-auto w-full"
            priority
            placeholder="blur"
            blurDataURL={SHIMMER_BLUR_DATA_URL}
          />
          <div className="absolute inset-0 bg-blue-deep/30" />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-cream py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: '700+', label: 'Weddings photographed' },
              { value: '20+', label: 'Years of experience' },
              { value: '5★', label: 'Client rating' },
              { value: 'BR', label: 'São Paulo & all Brazil' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-heading text-3xl font-bold text-blue-deep md:text-4xl">{value}</p>
                <p className="mt-1 font-body text-sm text-blue-deep/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Ivan Dias */}
      <section className="bg-blue-deep py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest md:text-4xl">
            Why hire Ivan Dias for your São Paulo wedding?
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'São Paulo–based',
                desc: 'Studio in Moema, São Paulo — deep knowledge of the city\'s venues, light conditions and logistics.',
              },
              {
                title: 'Authorial eye',
                desc: 'Photography with a distinctive identity — natural, emotional, timeless. No staged poses.',
              },
              {
                title: 'Photo + video',
                desc: 'Integrated team covers photo and film from getting-ready to the reception, in a consistent visual style.',
              },
              {
                title: 'High-res delivery',
                desc: 'Professional-edited digital gallery, cinematic highlight film, and optional printed album.',
              },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-2xl border border-cream/10 bg-cream/5 p-6">
                <h3 className="font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/65">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
            Portfolio
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tightest text-blue-deep md:text-3xl">
            Moments from Ivan Dias' portfolio
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map(({ src, alt }) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  placeholder="blur"
                  blurDataURL={SHIMMER_BLUR_DATA_URL}
                />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wide text-brown-warm transition-colors hover:text-blue-accent"
            >
              View full portfolio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-blue-deep py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest md:text-4xl">
            Wedding photography services in São Paulo
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/servicos/cobertura-completa/', title: 'Full Coverage', desc: 'Getting-ready, ceremony and reception — photo and video.' },
              { href: '/servicos/pre-wedding/', title: 'Pre-Wedding Shoot', desc: 'Engagement session at a location of your choice.' },
              { href: '/servicos/mini-wedding/', title: 'Mini Wedding', desc: 'Intimate celebrations up to 80 guests.' },
              { href: '/servicos/drone/', title: 'Drone Footage', desc: 'Aerial imagery for outdoor venues.' },
            ].map(({ href, title, desc }) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-cream/10 bg-cream/5 p-6 transition-colors hover:border-cream/30"
              >
                <h3 className="font-heading text-lg font-semibold text-cream">{title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/65">{desc}</p>
                <span className="mt-4 inline-block font-body text-sm font-semibold text-brown-light">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Areas covered */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-2xl font-bold tracking-tightest text-blue-deep md:text-3xl">
            Areas covered
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-blue-deep/70 max-w-2xl">
            Ivan Dias covers weddings across São Paulo and the metropolitan region — from the city
            centre and Zona Sul to the ABC corridor, the coast, and destination weddings throughout Brazil.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { label: 'São Paulo City', href: '/' },
              { label: 'ABC Paulista', href: '/fotografo-de-casamento-sao-bernardo-do-campo/' },
              { label: 'Santo André', href: '/fotografo-de-casamento-santo-andre/' },
              { label: 'Moema', href: '/fotografo-de-casamento-moema/' },
              { label: 'São Caetano', href: '/fotografo-de-casamento-sao-caetano-do-sul/' },
              { label: 'Guarujá', href: '/fotografo-de-casamento-guaruja/' },
              { label: 'Ilhabela', href: '/fotografo-de-casamento-ilhabela/' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-blue-deep/20 px-5 py-2 font-body text-sm text-blue-deep transition-colors hover:border-blue-accent hover:text-blue-accent"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-blue-deep py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <h2 className="font-heading text-2xl font-bold tracking-tightest text-cream md:text-3xl">
            Frequently asked questions
          </h2>
          <ServiceFAQ items={faqItems} variant="dark" />
        </div>
      </section>

      {/* Quote */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <svg viewBox="0 0 32 32" fill="currentColor" className="mx-auto h-8 w-8 text-brown-light opacity-60" aria-hidden="true">
            <path d="M10 8C6.7 8 4 10.7 4 14s2.7 6 6 6c.4 0 .8 0 1.2-.1C10.4 21.5 9.3 23 7 24h4c3.9-1.4 6-4.5 6-8 0-4.4-3.1-8-7-8zm14 0c-3.3 0-6 2.7-6 6s2.7 6 6 6c.4 0 .8 0 1.2-.1C24.4 21.5 23.3 23 21 24h4c3.9-1.4 6-4.5 6-8 0-4.4-3.1-8-7-8z" />
          </svg>
          <blockquote className="mt-6 font-heading text-xl italic text-blue-deep md:text-2xl">
            Ivan photographed our São Paulo wedding with such sensitivity and precision.
            Every moment we wanted to remember is there — forever.
          </blockquote>
          <p className="mt-4 font-body text-sm text-blue-deep/60">— Couple, São Paulo</p>
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-blue-deep py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
                Contact
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tightest text-cream md:text-4xl">
                Let's talk about your São Paulo wedding
              </h2>
              <p className="mt-6 font-body text-base leading-relaxed text-cream/70">
                Fill in the form or reach out directly on WhatsApp — in English or Portuguese.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full bg-blue-accent px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:scale-105 focus-visible-ring"
              >
                WhatsApp Ivan
              </a>
            </div>
            <div className="rounded-3xl border border-cream/10 bg-cream/5 p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
