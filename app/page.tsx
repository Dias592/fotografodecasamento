import type { Metadata } from 'next';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import IntroMarquee from '@/components/IntroMarquee';
import About from '@/components/About';
import SchemaOrg from '@/components/SchemaOrg';
import { getHomeFAQSchema, getLocalBusinessSchema } from '@/lib/schema';
import { posts } from '@/lib/posts';
import { pageKeywords } from '@/lib/seo-keywords';

// Componentes abaixo do fold — carregados de forma lazy (code splitting)
const Portfolio = dynamic(() => import('@/components/Portfolio'), { ssr: true });
const Services = dynamic(() => import('@/components/Services'), { ssr: true });
const Testimonials = dynamic(() => import('@/components/Testimonials'), { ssr: true });
const BlogGrid = dynamic(() => import('@/components/BlogGrid'), { ssr: true });
const FinalCTA = dynamic(() => import('@/components/FinalCTA'), { ssr: true });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });

export const metadata: Metadata = {
  title: 'Ivan Dias | Fotógrafo de Casamento em São Paulo',
  description:
    'Fotógrafo de casamento em São Paulo. 700+ casamentos, 15 anos de experiência. Cobertura completa, pré-wedding, mini wedding e drone. Solicite orçamento.',
  keywords: pageKeywords['home'],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ivan Dias | Fotógrafo de Casamento em São Paulo',
    description:
      'Fotografia de casamento autoral em São Paulo. Conheça o trabalho de Ivan Dias e agende sua sessão.',
    url: '/',
    images: [{ url: 'https://ivandiasfotografo.com.br/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias - Fotógrafo de Casamento em São Paulo' }],
  },
};

export default function HomePage() {
  return (
    <>
      <SchemaOrg schema={getLocalBusinessSchema()} />
      <SchemaOrg schema={getHomeFAQSchema()} />
      <Hero />
      <IntroMarquee />
      <About />
      <Portfolio />
      <Services />
      <Testimonials />

      <section className="bg-cream py-24 md:py-32" id="blog-preview">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
            Blog
          </span>
          <h2 className="mt-4 max-w-2xl font-heading text-4xl font-bold tracking-tightest text-blue-deep md:text-5xl">
            Histórias de casamentos por bairro de São Paulo
          </h2>
          <div className="mt-14">
            <BlogGrid posts={posts.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* Bairros — standalone landing pages */}
      <section className="bg-blue-deep py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-brown-light">
            Fotógrafo de casamento por bairro
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { label: 'Vila Olímpia', href: '/fotografo-de-casamento-vila-olimpia/' },
              { label: 'Itaim Bibi', href: '/fotografo-de-casamento-itaim-bibi/' },
              { label: 'Pinheiros', href: '/fotografo-de-casamento-pinheiros/' },
              { label: 'Moema', href: '/fotografo-de-casamento-moema/' },
              { label: 'Santo André', href: '/fotografo-de-casamento-santo-andre/' },
              { label: 'São Bernardo do Campo', href: '/fotografo-de-casamento-sao-bernardo-do-campo/' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-cream/20 px-5 py-2 font-body text-sm text-cream/80 transition-colors hover:border-cream/50 hover:text-cream focus-visible-ring"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
      <Footer />
    </>
  );
}
