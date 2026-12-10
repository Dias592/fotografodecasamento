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

const CITY = 'Vila Olímpia';
const SLUG = 'fotografo-de-casamento-vila-olimpia';
const CANONICAL = `https://ivandiasfotografo.com.br/${SLUG}/`;

export const metadata: Metadata = {
  title: 'Fotógrafo de Casamento na Vila Olímpia | Ivan Dias',
  description:
    'Fotógrafo de casamento na Vila Olímpia. Foto e filmagem em rooftops, salões e espaços exclusivos. 700+ casamentos. Ivan Dias — solicite orçamento.',
  keywords: pageKeywords['fotografo-de-casamento-vila-olimpia'],
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    title: 'Fotógrafo de Casamento na Vila Olímpia | Ivan Dias',
    description:
      'Fotografia de casamento na Vila Olímpia. Rooftops, salões corporativos e espaços exclusivos. Foto e filmagem.',
    url: CANONICAL,
    images: [{ url: '/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias - Fotógrafo de Casamento em São Paulo' }],
  },
};

const faqItems = [
  {
    question: 'Ivan Dias fotografa casamentos na Vila Olímpia?',
    answer:
      'Sim. Ivan Dias atende casamentos na Vila Olímpia e em toda a região — incluindo Itaim Bibi, Moema e espaços ao longo da Faria Lima e da Berrini. Possui experiência em rooftops como o Spazio Olímpia, espaços exclusivos como Bisutti, Lugar 166, Trafôo e Welucci Estaiada.',
  },
  {
    question: 'Qual o valor de um fotógrafo de casamento na Vila Olímpia?',
    answer:
      'Os valores variam conforme a cobertura escolhida — foto, filmagem ou pacote completo com making of, cerimônia, recepção e álbum impresso. Solicite um orçamento personalizado pelo WhatsApp.',
  },
  {
    question: 'Ivan Dias faz filmagem de casamento na Vila Olímpia?',
    answer:
      'Sim. A cobertura completa inclui foto e filmagem integradas — a mesma equipe acompanha o casamento do making of à festa, entregando vídeo em alta resolução com o mesmo olhar autoral das fotografias.',
  },
  {
    question: 'Você fotografa em rooftops noturnos na Vila Olímpia?',
    answer:
      'Sim. Rooftops com iluminação mista e vista para o skyline são um dos cenários mais pedidos na região. Ivan Dias tem experiência com flash de apoio e luz ambiente em espaços corporativos — a transição do golden hour para a noite é coberta sem perda de qualidade.',
  },
  {
    question: 'É possível fazer o ensaio pré-wedding na Vila Olímpia?',
    answer:
      'Sim. O Parque do Povo, na divisa com Moema, é uma das locações mais completas: espelhos d\'água, verde e skyline no mesmo enquadramento. A melhor janela de luz vai das 16h às 18h de março a setembro.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Fotografia de Casamento na Vila Olímpia',
      serviceType: 'Fotografia de Casamento',
      provider: { '@id': 'https://ivandiasfotografo.com.br/#localbusiness' },
      areaServed: { '@type': 'Place', name: 'Vila Olímpia, São Paulo, SP, Brasil' },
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
  'https://wa.me/5511953025177?text=Ol%C3%A1%20Ivan!%20Vi%20seu%20site%20e%20quero%20saber%20sobre%20fotografia%20de%20casamento%20na%20Vila%20Ol%C3%ADmpia.';

const GALLERY = [
  {
    src: '/images/galeria/cerimonia/casamento-sao-paulo-cerimonia-04.webp',
    alt: 'Cerimônia de casamento em São Paulo — Ivan Dias Fotógrafo',
  },
  {
    src: '/images/galeria/festa/casamento-sao-paulo-festa-01.webp',
    alt: 'Recepção de casamento — Ivan Dias Fotógrafo',
  },
  {
    src: '/images/galeria/pre-wedding/casamento-sao-paulo-pre-wedding-01.webp',
    alt: 'Ensaio pré-wedding de casal em São Paulo',
  },
  {
    src: '/images/galeria/detalhes/casamento-sao-paulo-detalhes-04.webp',
    alt: 'Detalhes e alianças em casamento',
  },
];

export default function VilaOlimpiaPage() {
  return (
    <>
      <SchemaOrg schema={[getBreadcrumbListSchema([
        { name: 'Início', url: '/' },
        { name: `Fotógrafo de Casamento na ${CITY}`, url: `/${SLUG}` },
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
          VOL
        </span>

        <div className="relative z-10 flex flex-col justify-center px-6 pb-24 pt-36 md:min-h-[85vh] md:px-16 md:pb-32 md:pt-44">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
            Zona Sul · São Paulo
          </span>
          <h1 className="mt-4 max-w-xl font-heading text-4xl font-black italic tracking-tightest md:text-6xl">
            Fotógrafo de Casamento na Vila Olímpia
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/70 md:text-lg">
            Rooftops com vista para o skyline, salões premium e espaços exclusivos como Bisutti,
            Lugar 166 e Welucci Estaiada. Ivan Dias registra cada detalhe com mais de 700
            casamentos na trajetória.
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
            src="/images/hero/fotografo-casamento-sao-paulo-noivos-igreja-flores.webp"
            alt="Noivos em frente à igreja decorada com flores — Ivan Dias Fotógrafo"
            width={1400}
            height={2100}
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
              { value: '700+', label: 'Casamentos registrados' },
              { value: '15+', label: 'Anos de experiência' },
              { value: '5★', label: 'Avaliação dos noivos' },
              { value: 'SP', label: 'Capital e Grande SP' },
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
            Por que Ivan Dias na Vila Olímpia?
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Experiência em rooftops',
                desc: 'Conhecimento técnico para cobrir o golden hour e a transição noturna em espaços com iluminação mista e skyline ao fundo.',
              },
              {
                title: 'Olhar autoral',
                desc: 'Fotografia com identidade própria — natural, emotiva e atemporal. Sem poses forçadas.',
              },
              {
                title: 'Foto + filmagem',
                desc: 'Equipe integrada cobre foto e vídeo do making of à festa, em um único estilo coerente.',
              },
              {
                title: 'Entrega em alta resolução',
                desc: 'Galeria digital com edição profissional e álbum impresso com identidade exclusiva.',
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

      {/* Galeria */}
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
            Serviços para casamentos na Vila Olímpia
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/servicos/cobertura-completa/', title: 'Cobertura Completa', desc: 'Making of, cerimônia e recepção com foto e vídeo.' },
              { href: '/servicos/pre-wedding/', title: 'Pré-Wedding', desc: 'Ensaio no Parque do Povo ou na locação do casal.' },
              { href: '/servicos/mini-wedding/', title: 'Mini Wedding', desc: 'Celebrações intimistas com até 80 convidados.' },
              { href: '/servicos/drone/', title: 'Drone', desc: 'Imagens aéreas — sujeito a autorização ANAC na região.' },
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
            Perguntas frequentes — Vila Olímpia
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
            O rooftop ao entardecer ficou exatamente como a gente imaginou — e as fotos noturnas
            foram uma surpresa. Ivan sabe como usar a luz da cidade a favor das imagens.
          </blockquote>
          <p className="mt-4 font-body text-sm text-cream/60">— Casal atendido na Vila Olímpia, São Paulo</p>
        </div>
      </section>

      {/* Formulário */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
                Contato
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tightest text-blue-deep md:text-4xl">
                Vamos conversar sobre o seu casamento na Vila Olímpia?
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

      {/* Cross-links */}
      <section className="border-t border-blue-deep/10 bg-cream py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <p className="font-body text-sm text-blue-deep/60 text-center">
            Outros bairros:{' '}
            <Link href="/fotografo-de-casamento-itaim-bibi/" className="font-semibold text-blue-accent hover:underline">Itaim Bibi</Link>
            {' · '}
            <Link href="/fotografo-de-casamento-moema/" className="font-semibold text-blue-accent hover:underline">Moema</Link>
            {' · '}
            <Link href="/fotografo-de-casamento-pinheiros/" className="font-semibold text-blue-accent hover:underline">Pinheiros</Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
