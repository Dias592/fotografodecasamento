import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import SchemaOrg from '@/components/SchemaOrg';
import { getBreadcrumbListSchema, getHomeFAQSchema } from '@/lib/schema';
import { services } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Serviços | Ivan Dias Fotógrafo de Casamento SP',
  description: 'Conheça os serviços de Ivan Dias: fotografia de casamento, pré-wedding, mini wedding e ensaios de casal em São Paulo e região.',
  alternates: { canonical: 'https://ivandiasfotografo.com.br/servicos/' },
  openGraph: { type: 'website', title: 'Serviços | Ivan Dias Fotógrafo de Casamento SP', url: '/servicos/', images: [{ url: '/images/hero/fotografo-casamento-sao-paulo-noivos-abraco.webp', width: 1200, height: 630, alt: 'Ivan Dias - Fotógrafo de Casamento em São Paulo' }] },
};

export default function ServicosPage() {
  return (
    <>
      <SchemaOrg
        schema={getBreadcrumbListSchema([
          { name: 'Início', url: '/' },
          { name: 'Serviços', url: '/servicos/' },
        ])}
      />
      <SchemaOrg schema={getHomeFAQSchema()} />

      <section className="relative bg-cream pb-24 pt-36 md:pb-32 md:pt-44">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-blue-accent">
            Serviços
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tightest text-blue-deep md:text-6xl">
            Pacotes pensados para registrar cada fase da sua celebração
          </h1>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <Link
                key={service.id}
                href={`/servicos/${service.slug}/`}
                data-cursor-hover
                className={`group relative overflow-hidden rounded-3xl border border-blue-deep/10 bg-white p-8 transition-transform duration-500 hover:scale-[1.02] focus-visible-ring md:p-10 ${
                  index % 2 === 1 ? 'md:translate-y-10' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-4 -top-6 select-none font-heading text-7xl font-black text-blue-accent/10 transition-colors duration-500 group-hover:text-blue-accent/20 md:text-8xl"
                >
                  {service.number}
                </span>
                <h2 className="font-heading text-2xl font-bold tracking-tightest text-blue-deep">
                  {service.title}
                </h2>
                <p className="mt-3 font-body text-base text-blue-deep/65">{service.shortDescription}</p>
                {service.startingFrom && (
                  <p className="mt-2 font-body text-sm font-semibold text-brown-light">
                    A partir de {service.startingFrom}
                  </p>
                )}
                <ul className="mt-6 flex flex-col gap-2">
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 font-body text-sm text-blue-deep/60">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brown-light" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wide text-blue-accent">
                  Ver detalhes
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tightest text-blue-deep md:text-4xl">
            Faixas de investimento — perguntas frequentes
          </h2>
          <dl className="mt-10 space-y-8">
            {[
              {
                q: 'Quanto custa contratar um fotógrafo de casamento em São Paulo?',
                a: 'Os pacotes com Ivan Dias partem de R$ 3.700 para casamentos intimistas e chegam a R$ 19.700 para cobertura completa em 4K com álbuns exclusivos. Todos são parceláveis em até 10x no cartão. O investimento exato varia conforme o pacote, equipe e opcionais escolhidos.',
              },
              {
                q: 'Qual o valor de pacote para Mini Wedding em São Paulo?',
                a: 'O Pacote Encantare Mini Wedding, exclusivo para eventos de até 80 convidados, parte de R$ 6.700 e inclui 1 fotógrafo + 1 cinegrafista, vídeo Full HD, fotos em alta resolução e álbum 24×30 cm, parcelável em até 10x.',
              },
              {
                q: 'Quanto custa foto e filmagem completa com 2 fotógrafos e 2 cinegrafistas?',
                a: 'A cobertura completa com equipe de 2 fotógrafos e 2 cinegrafistas (Pacote Felicidade Pura) parte de R$ 7.500 — inclui making of, cerimônia, recepção, fotos em alta resolução, vídeo e álbum bônus, parcelável em até 10x.',
              },
              {
                q: 'Há cobrança de deslocamento para casamentos fora de São Paulo?',
                a: 'Casamentos em até 50 km de Moema (SP capital, ABC Paulista, Osasco) têm deslocamento isento. Acima de 50 km — Guarujá, Ilhabela, Campos do Jordão, interior — há um adicional calculado conforme quilometragem e tamanho da equipe contratada.',
              },
            ].map(({ q, a }) => (
              <div key={q}>
                <dt className="font-body text-base font-semibold text-blue-deep">{q}</dt>
                <dd className="mt-2 font-body text-base text-blue-deep/65">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Footer />
    </>
  );
}
