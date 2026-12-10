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

const CITY = 'Ilhabela';
const SLUG = 'fotografo-de-casamento-ilhabela';
const CANONICAL = `https://ivandiasfotografo.com.br/${SLUG}/`;

export const metadata: Metadata = {
  title: 'Fotógrafo de Casamento em Ilhabela | Ivan Dias',
  description:
    'Ivan Dias, fotógrafo de casamento em Ilhabela e litoral norte paulista. Destination wedding na ilha com mais de 700 casamentos registrados. Solicite orçamento.',
  keywords: pageKeywords['fotografo-de-casamento-ilhabela'],
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    title: 'Fotógrafo de Casamento em Ilhabela | Ivan Dias',
    description:
      'Fotografia de casamento em Ilhabela e litoral norte de SP. Destination wedding na ilha com cobertura completa.',
    url: CANONICAL,
    images: [{ url: '/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias - Fotógrafo de Casamento em Ilhabela' }],
  },
};

const faqItems = [
  {
    question: 'Ivan Dias fotografa casamentos em Ilhabela?',
    answer:
      'Sim, atendo destination weddings em Ilhabela e no litoral norte paulista — Praia do Curral, Praia Grande, Perequê e outros locais exclusivos da ilha.',
  },
  {
    question: 'Quanto custa um fotógrafo de casamento em Ilhabela?',
    answer:
      'Fotógrafo de casamento em Ilhabela: Ivan Dias oferece cobertura completa do making of à festa, galeria digital em alta resolução. Atende o litoral norte com adicional de deslocamento a partir de 50 km de SP. Solicite orçamento pelo WhatsApp.',
  },
  {
    question: 'Você faz destination wedding em Ilhabela?',
    answer:
      'Sim, especializamos em destination weddings em Ilhabela. A natureza exuberante da ilha, com praias cristalinas e Mata Atlântica, cria um cenário inigualável para registros fotográficos.',
  },
  {
    question: 'Como funciona a logística para casamento em Ilhabela?',
    answer:
      'Planejamos tudo com antecedência — deslocamento via balsa, hospedagem próxima ao local do evento e equipamentos preparados para a luz do litoral norte. Sua história merece o melhor registro.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Fotografia de Casamento em Ilhabela',
      serviceType: 'Fotografia de Casamento',
      provider: { '@id': 'https://ivandiasfotografo.com.br/#localbusiness' },
      areaServed: { '@type': 'Place', name: 'Ilhabela, SP, Brasil' },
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
  'https://wa.me/5511953025177?text=Ol%C3%A1%20Ivan!%20Vi%20seu%20site%20e%20quero%20saber%20sobre%20fotografia%20de%20casamento%20em%20Ilhabela.';

const GALLERY = [
  {
    src: '/images/galeria/cerimonia/casamento-sao-paulo-cerimonia-08.webp',
    alt: 'Noivos durante cerimônia de casamento',
  },
  {
    src: '/images/galeria/festa/casamento-sao-paulo-festa-08.webp',
    alt: 'Momento de festa e alegria no casamento',
  },
  {
    src: '/images/galeria/pre-wedding/casamento-sao-paulo-pre-wedding-06.webp',
    alt: 'Ensaio pré-wedding de casal',
  },
  {
    src: '/images/galeria/detalhes/casamento-sao-paulo-detalhes-06.webp',
    alt: 'Detalhes da decoração e alianças em casamento',
  },
];

export default function IlhabelaPage() {
  return (
    <>
      <SchemaOrg schema={[getBreadcrumbListSchema([
        { name: 'Início', url: '/' },
        { name: `Fotógrafo de Casamento em ${CITY}`, url: `/${SLUG}` },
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
          ILH
        </span>

        <div className="relative z-10 flex flex-col justify-center px-6 pb-24 pt-36 md:min-h-[85vh] md:px-16 md:pb-32 md:pt-44">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
            Litoral Norte Paulista
          </span>
          <h1 className="mt-4 max-w-xl font-heading text-4xl font-black italic tracking-tightest md:text-6xl">
            Fotógrafo de Casamento em Ilhabela
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/70 md:text-lg">
            Ivan Dias registra destination weddings em Ilhabela com sensibilidade única à luz da ilha,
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
            src="/images/galeria/cerimonia/casamento-sao-paulo-cerimonia-08.webp"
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
              { value: 'Ilha', label: 'Destino exclusivo' },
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
            Por que Ivan Dias em Ilhabela?
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Natureza exuberante',
                desc: 'Mata Atlântica, praias cristalinas e por do sol — a ilha oferece cenários únicos para registros inesquecíveis.',
              },
              {
                title: 'Destination specialist',
                desc: 'Experiência e logística completa para casamentos em destinos fora de SP, com planejamento e equipamento adequados.',
              },
              {
                title: 'Cobertura completa',
                desc: 'Do making of à festa, cada instante registrado com atenção às emoções e aos detalhes do ambiente.',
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
            Serviços para casamentos em Ilhabela
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/servicos/cobertura-completa/', title: 'Cobertura Completa', desc: 'Making of, cerimônia e recepção com foto e vídeo.' },
              { href: '/servicos/pre-wedding/', title: 'Pré-Wedding', desc: 'Ensaio externo nas praias e trilhas de Ilhabela.' },
              { href: '/servicos/mini-wedding/', title: 'Mini Wedding', desc: 'Celebrações intimistas na ilha com até 80 convidados.' },
              { href: '/servicos/drone/', title: 'Drone', desc: 'Imagens aéreas da ilha para registros únicos e deslumbrantes.' },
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
            Perguntas frequentes — Ilhabela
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
            Escolher o Ivan para registrar nosso casamento em Ilhabela foi a melhor decisão.
            A ilha na fotografia ficou ainda mais mágica.
          </blockquote>
          <p className="mt-4 font-body text-sm text-cream/60">— Casal atendido em Ilhabela</p>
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
                Vamos conversar sobre o seu casamento em Ilhabela?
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
