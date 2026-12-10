import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import SchemaOrg from '@/components/SchemaOrg';
import ServiceFAQ from '@/components/ServiceFAQ';
import { getBreadcrumbListSchema } from '@/lib/schema';
import { pageKeywords } from '@/lib/seo-keywords';
import { SHIMMER_BLUR_DATA_URL } from '@/lib/utils';

const CITY = 'Guarujá';
const SLUG = 'fotografo-de-casamento-guaruja';
const CANONICAL = `https://ivandiasfotografo.com.br/${SLUG}/`;

export const metadata: Metadata = {
  title: 'Fotógrafo de Casamento no Guarujá | Ivan Dias',
  description:
    'Ivan Dias, fotógrafo de casamento no Guarujá e litoral paulista. Destination wedding na praia com mais de 700 casamentos registrados. Solicite orçamento.',
  keywords: pageKeywords['fotografo-de-casamento-guaruja'],
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    title: 'Fotógrafo de Casamento no Guarujá | Ivan Dias',
    description:
      'Fotografia de casamento no Guarujá e litoral de SP. Destination wedding na praia com cobertura completa.',
    url: CANONICAL,
    images: [{ url: '/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias - Fotógrafo de Casamento no Guarujá' }],
  },
};

const faqItems = [
  {
    question: 'Ivan Dias fotografa casamentos no Guarujá?',
    answer:
      'Sim, atendo destination weddings no Guarujá e em toda a costa do litoral paulista — Praia da Enseada, Pitangueiras, Praia do Perequê e outras localidades.',
  },
  {
    question: 'Quanto custa um fotógrafo de casamento no Guarujá?',
    answer:
      'Fotógrafo de casamento no Guarujá: Ivan Dias oferece cobertura completa do making of à festa, galeria digital em alta resolução. Atende o litoral paulista com adicional de deslocamento a partir de 50 km de SP. Solicite orçamento pelo WhatsApp.',
  },
  {
    question: 'Você faz destination wedding na praia do Guarujá?',
    answer:
      'Sim, especializamos em destination weddings à beira-mar no Guarujá. A luz natural do litoral cria cenários únicos para fotos inesquecíveis de casamento.',
  },
  {
    question: 'É possível fazer o ensaio pré-wedding no Guarujá?',
    answer:
      'Sim, o Guarujá oferece praias, costões e pôr do sol incríveis para ensaios pré-wedding. Podemos combinar o ensaio com o próprio dia do casamento ou em data separada.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Fotografia de Casamento no Guarujá',
      serviceType: 'Fotografia de Casamento',
      provider: { '@id': 'https://ivandiasfotografo.com.br/#localbusiness' },
      areaServed: { '@type': 'Place', name: 'Guarujá, SP, Brasil' },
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
  'https://wa.me/5511953025177?text=Ol%C3%A1%20Ivan!%20Vi%20seu%20site%20e%20quero%20saber%20sobre%20fotografia%20de%20casamento%20no%20Guaruj%C3%A1.';

const GALLERY = [
  {
    src: '/images/galeria/cerimonia/casamento-sao-paulo-cerimonia-07.webp',
    alt: 'Noivos durante cerimônia de casamento',
  },
  {
    src: '/images/galeria/festa/casamento-sao-paulo-festa-07.webp',
    alt: 'Momento de festa e alegria no casamento',
  },
  {
    src: '/images/galeria/pre-wedding/casamento-sao-paulo-pre-wedding-04.webp',
    alt: 'Ensaio pré-wedding de casal',
  },
  {
    src: '/images/galeria/detalhes/casamento-sao-paulo-detalhes-02.webp',
    alt: 'Detalhes da decoração e alianças em casamento',
  },
];

export default function GuarujaPage() {
  return (
    <>
      <SchemaOrg schema={[getBreadcrumbListSchema([
        { name: 'Início', url: '/' },
        { name: `Fotógrafo de Casamento no ${CITY}`, url: `/${SLUG}` },
      ])]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-blue-deep text-cream md:grid md:grid-cols-2">
        <span
          aria-hidden="true"
          className="bg-number pointer-events-none absolute -right-16 top-0 z-10 select-none font-heading text-[14rem] leading-none text-cream opacity-[0.06] md:text-[22rem]"
        >
          GRU
        </span>

        <div className="relative z-10 flex flex-col justify-center px-6 pb-24 pt-36 md:min-h-[85vh] md:px-16 md:pb-32 md:pt-44">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
            Litoral Paulista
          </span>
          <h1 className="mt-4 max-w-xl font-heading text-4xl font-black italic tracking-tightest md:text-6xl">
            Fotógrafo de Casamento no Guarujá
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/70 md:text-lg">
            Ivan Dias registra destination weddings no Guarujá com sensibilidade à luz do litoral,
            técnica autoral e mais de 700 celebrações na trajetória.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-blue-accent px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:scale-105 focus-visible-ring"
            >
              Solicitar orçamento
            </a>
            <Link
              href="/portfolio/"
              className="inline-flex rounded-full border border-cream/30 px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:border-cream hover:text-white focus-visible-ring"
            >
              Ver portfólio
            </Link>
          </div>
        </div>

        <div className="relative">
          <Image
            src="/images/hero/fotografo-casamento-sao-paulo-detalhe-aliancas.webp"
            alt="Noivos se abraçando em casamento — Ivan Dias Fotógrafo"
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

      <section className="bg-cream py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: '700+', label: 'Casamentos registrados' },
              { value: '15+', label: 'Anos de experiência' },
              { value: '5★', label: 'Avaliação dos noivos' },
              { value: 'Litoral', label: 'SP atendido' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-heading text-3xl font-bold text-blue-deep md:text-4xl">{value}</p>
                <p className="mt-1 font-body text-sm text-blue-deep/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-deep py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest md:text-4xl">
            Por que Ivan Dias no Guarujá?
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Luz do litoral',
                desc: 'O sol e o reflexo do mar criam cenários únicos — sabemos aproveitar cada hora dourada na praia.',
              },
              {
                title: 'Destination wedding',
                desc: 'Experiência em casamentos fora de SP, com logística e planejamento para o dia perfeito no litoral.',
              },
              {
                title: 'Cobertura completa',
                desc: 'Do making of à festa, cada instante registrado com atenção aos detalhes e emoções.',
              },
              {
                title: 'Entrega em alta resolução',
                desc: 'Galeria digital com edição profissional e álbum impresso exclusivo.',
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

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
            Portfólio
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tightest text-blue-deep md:text-3xl">
            Momentos do portfólio de Ivan Dias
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
              Ver portfólio completo
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-blue-deep py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest md:text-4xl">
            Serviços para casamentos no Guarujá
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/servicos/cobertura-completa/', title: 'Cobertura Completa', desc: 'Making of, cerimônia e recepção com foto e vídeo.' },
              { href: '/servicos/pre-wedding/', title: 'Pré-Wedding', desc: 'Ensaio externo na praia ou locação escolhida pelo casal.' },
              { href: '/servicos/mini-wedding/', title: 'Mini Wedding', desc: 'Celebrações intimistas à beira-mar com até 80 convidados.' },
              { href: '/servicos/drone/', title: 'Drone', desc: 'Imagens aéreas deslumbrantes para casamentos na praia.' },
            ].map(({ href, title, desc }) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-cream/10 bg-cream/5 p-6 transition-colors hover:border-cream/30"
              >
                <h3 className="font-heading text-lg font-semibold text-cream">{title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/65">{desc}</p>
                <span className="mt-4 inline-block font-body text-sm font-semibold text-brown-light">
                  Saiba mais →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <h2 className="font-heading text-2xl font-bold tracking-tightest text-blue-deep md:text-3xl">
            Perguntas frequentes — Guarujá
          </h2>
          <ServiceFAQ items={faqItems} variant="light" />
        </div>
      </section>

      <section className="bg-blue-deep py-16 text-cream">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <svg viewBox="0 0 32 32" fill="currentColor" className="mx-auto h-8 w-8 text-brown-light opacity-60" aria-hidden="true">
            <path d="M10 8C6.7 8 4 10.7 4 14s2.7 6 6 6c.4 0 .8 0 1.2-.1C10.4 21.5 9.3 23 7 24h4c3.9-1.4 6-4.5 6-8 0-4.4-3.1-8-7-8zm14 0c-3.3 0-6 2.7-6 6s2.7 6 6 6c.4 0 .8 0 1.2-.1C24.4 21.5 23.3 23 21 24h4c3.9-1.4 6-4.5 6-8 0-4.4-3.1-8-7-8z" />
          </svg>
          <blockquote className="mt-6 font-heading text-xl italic md:text-2xl">
            O Ivan capturou a magia do nosso casamento à beira-mar no Guarujá de um jeito que jamais
            imaginamos. As fotos são obras de arte.
          </blockquote>
          <p className="mt-4 font-body text-sm text-cream/60">— Casal atendido no litoral paulista</p>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
                Contato
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tightest text-blue-deep md:text-4xl">
                Vamos conversar sobre o seu casamento no Guarujá?
              </h2>
              <p className="mt-6 font-body text-base leading-relaxed text-blue-deep/70">
                Preencha o formulário ou entre em contato diretamente pelo WhatsApp.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full bg-blue-accent px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:scale-105 focus-visible-ring"
              >
                Falar no WhatsApp
              </a>
            </div>
            <div className="rounded-3xl border border-blue-deep/10 bg-white p-8 shadow-sm">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-blue-deep/10 bg-cream py-10">
        <div className="mx-auto max-w-7xl px-6 text-center md:px-12">
          <p className="font-body text-sm text-blue-deep/60">
            Outros serviços:{' '}
            <a
              href="https://pixiformaturas.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-accent hover:underline"
            >
              Pixi Formaturas
            </a>
            {' · '}
            <a
              href="https://ivandiasfoto.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-accent hover:underline"
            >
              Ivan Dias Corporativo
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
