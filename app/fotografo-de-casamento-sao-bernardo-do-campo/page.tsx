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

const CITY = 'São Bernardo do Campo';
const SLUG = 'fotografo-de-casamento-sao-bernardo-do-campo';
const CANONICAL = `https://ivandiasfotografo.com.br/${SLUG}/`;

export const metadata: Metadata = {
  title: 'Fotógrafo de Casamento em São Bernardo do Campo | Ivan Dias',
  description:
    'Fotógrafo de casamento em São Bernardo do Campo. Foto e filmagem, cobertura completa, pré-wedding e mini wedding. 700+ casamentos. Ivan Dias — solicite orçamento.',
  keywords: pageKeywords['fotografo-de-casamento-sao-bernardo-do-campo'],
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    title: 'Fotógrafo de Casamento em São Bernardo do Campo | Ivan Dias',
    description:
      'Fotografia de casamento em São Bernardo do Campo e ABC Paulista. Cobertura completa, pré-wedding e mini wedding.',
    url: CANONICAL,
    images: [{ url: '/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias - Fotógrafo de Casamento em São Paulo' }],
  },
};

const faqItems = [
  {
    question: 'Ivan Dias atende casamentos em São Bernardo do Campo?',
    answer:
      'Sim, atendo casamentos em São Bernardo do Campo e em toda a região do ABC Paulista — Santo André, São Caetano do Sul e cidades vizinhas.',
  },
  {
    question: 'Quanto custa um fotógrafo de casamento em São Bernardo do Campo?',
    answer:
      'Os pacotes de fotografia de casamento em São Bernardo do Campo com Ivan Dias partem de R$ 3.700 para casamentos intimistas e chegam a R$ 19.700 para cobertura completa em 4K com álbuns exclusivos. SBC está dentro do raio de 50 km de São Paulo — deslocamento sem custo adicional. Solicite orçamento personalizado pelo WhatsApp.',
  },
  {
    question: 'Você atende mini weddings em São Bernardo do Campo?',
    answer:
      'Sim, atendo mini weddings com até 80 convidados em São Bernardo do Campo e região. Temos pacotes específicos para cerimônias intimistas com o mesmo cuidado fotográfico de uma grande celebração.',
  },
  {
    question: 'Ivan Dias faz filmagem de casamento em São Bernardo do Campo?',
    answer:
      'Sim. A cobertura completa inclui foto e filmagem integradas — a mesma equipe registra o casamento do making of à festa, garantindo coerência de estilo entre as imagens e o vídeo entregue em alta resolução.',
  },
  {
    question: 'É possível fazer o ensaio pré-wedding em São Bernardo do Campo?',
    answer:
      'Sim, São Bernardo do Campo tem espaços variados — sítios, reservas naturais e áreas urbanas — perfeitos para ensaios pré-wedding autênticos e memoráveis.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Fotografia de Casamento em São Bernardo do Campo',
      serviceType: 'Fotografia de Casamento',
      provider: { '@id': 'https://ivandiasfotografo.com.br/#localbusiness' },
      areaServed: { '@type': 'Place', name: 'São Bernardo do Campo, SP, Brasil' },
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
  'https://wa.me/5511953025177?text=Ol%C3%A1%20Ivan!%20Vi%20seu%20site%20e%20quero%20saber%20sobre%20fotografia%20de%20casamento%20em%20S%C3%A3o%20Bernardo%20do%20Campo.';

const GALLERY = [
  {
    src: '/images/galeria/cerimonia/casamento-sao-paulo-cerimonia-10.webp',
    alt: 'Cerimônia de casamento registrada',
  },
  {
    src: '/images/galeria/festa/casamento-sao-paulo-festa-12.webp',
    alt: 'Momento de festa e alegria no casamento',
  },
  {
    src: '/images/galeria/pre-wedding/casamento-sao-paulo-pre-wedding-10.webp',
    alt: 'Ensaio pré-wedding de casal',
  },
  {
    src: '/images/galeria/detalhes/casamento-sao-paulo-detalhes-08.webp',
    alt: 'Detalhes de decoração em casamento',
  },
];

export default function SaoBernardoPage() {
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

      {/* Hero — texto + imagem 2 colunas */}
      <section className="relative overflow-hidden bg-blue-deep text-cream md:grid md:grid-cols-2">
        <span
          aria-hidden="true"
          className="bg-number pointer-events-none absolute -right-16 top-0 z-10 select-none font-heading text-[14rem] leading-none text-cream opacity-[0.06] md:text-[22rem]"
        >
          SBC
        </span>

        {/* Conteúdo */}
        <div className="relative z-10 flex flex-col justify-center px-6 pb-24 pt-36 md:min-h-[85vh] md:px-16 md:pb-32 md:pt-44">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
            ABC Paulista
          </span>
          <h1 className="mt-4 max-w-xl font-heading text-4xl font-black italic tracking-tightest md:text-6xl">
            Fotógrafo de Casamento em São Bernardo do Campo
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/70 md:text-lg">
            Ivan Dias registra casamentos em São Bernardo do Campo e toda a região do ABC Paulista
            com sensibilidade, técnica autoral e mais de 700 celebrações na trajetória.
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

        {/* Imagem hero */}
        <div className="relative">
          <Image
            src="/images/portfolio/casamento-sao-paulo-noiva-altar-cerimonia.webp"
            alt="Noiva no altar durante cerimônia de casamento — Ivan Dias Fotógrafo"
            width={800}
            height={1200}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="block h-auto w-full"
            priority
            placeholder="blur"
            blurDataURL={SHIMMER_BLUR_DATA_URL}
          />
          <div className="absolute inset-0 bg-blue-deep/25" />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-cream py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: '700+', label: 'Casamentos registrados' },
              { value: '15+', label: 'Anos de experiência' },
              { value: '5★', label: 'Avaliação dos noivos' },
              { value: 'ABC', label: 'Paulista atendido' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-heading text-3xl font-bold text-blue-deep md:text-4xl">{value}</p>
                <p className="mt-1 font-body text-sm text-blue-deep/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por que Ivan Dias */}
      <section className="bg-blue-deep py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest md:text-4xl">
            Por que Ivan Dias em São Bernardo do Campo?
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Olhar autoral',
                desc: 'Fotografia de casamento com identidade própria — natural, emotiva e atemporal.',
              },
              {
                title: 'Experiência no ABC',
                desc: 'Conhecemos as locações, a luz e a logística dos principais espaços da região.',
              },
              {
                title: 'Cobertura completa',
                desc: 'Do making of à festa, cada instante registrado com atenção aos detalhes.',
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

      {/* Galeria de fotos */}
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

      {/* Serviços */}
      <section className="bg-blue-deep py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest md:text-4xl">
            Serviços para casamentos em São Bernardo do Campo
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/servicos/cobertura-completa/', title: 'Cobertura Completa', desc: 'Making of, cerimônia e recepção com foto e vídeo.' },
              { href: '/servicos/pre-wedding/', title: 'Pré-Wedding', desc: 'Ensaio externo na locação escolhida pelo casal.' },
              { href: '/servicos/mini-wedding/', title: 'Mini Wedding', desc: 'Celebrações intimistas com até 80 convidados.' },
              { href: '/servicos/drone/', title: 'Drone', desc: 'Imagens aéreas para casamentos ao ar livre.' },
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

      {/* FAQ */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <h2 className="font-heading text-2xl font-bold tracking-tightest text-blue-deep md:text-3xl">
            Perguntas frequentes — São Bernardo do Campo
          </h2>
          <ServiceFAQ items={faqItems} variant="light" />
        </div>
      </section>

      {/* Depoimento */}
      <section className="bg-blue-deep py-16 text-cream">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <svg viewBox="0 0 32 32" fill="currentColor" className="mx-auto h-8 w-8 text-brown-light opacity-60" aria-hidden="true">
            <path d="M10 8C6.7 8 4 10.7 4 14s2.7 6 6 6c.4 0 .8 0 1.2-.1C10.4 21.5 9.3 23 7 24h4c3.9-1.4 6-4.5 6-8 0-4.4-3.1-8-7-8zm14 0c-3.3 0-6 2.7-6 6s2.7 6 6 6c.4 0 .8 0 1.2-.1C24.4 21.5 23.3 23 21 24h4c3.9-1.4 6-4.5 6-8 0-4.4-3.1-8-7-8z" />
          </svg>
          <blockquote className="mt-6 font-heading text-xl italic md:text-2xl">
            Ivan capturou cada detalhe do nosso casamento no ABC com uma sensibilidade incrível.
            As fotos emocionam toda vez que olhamos.
          </blockquote>
          <p className="mt-4 font-body text-sm text-cream/60">— Casal atendido no ABC Paulista</p>
        </div>
      </section>

      {/* Formulário de contato */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
                Contato
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tightest text-blue-deep md:text-4xl">
                Vamos conversar sobre o seu casamento em São Bernardo do Campo?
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

      {/* Cross-domain */}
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
