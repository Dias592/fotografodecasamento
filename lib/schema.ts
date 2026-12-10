import { FAQ } from './posts';

const SITE_URL = 'https://ivandiasfotografo.com.br';
const PHONE = '+55 11 95302-5177';

export const BAIRROS_ATENDIDOS = [
  'Itaim Bibi',
  'Jardins',
  'Moema',
  'Pinheiros',
  'Vila Mariana',
  'Perdizes',
  'Tatuapé',
  'Santana',
];

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'Ivan Dias Fotografo - Fotografo de Casamento',
    description: 'Fotógrafo de casamento em São Paulo especializado em pré-wedding, mini wedding e destination weddings.',
    url: SITE_URL,
    image: `${SITE_URL}/images/logo/ivan-dias-logo-preto.png`,
    telephone: PHONE,
    foundingDate: '2011',
    priceRange: 'R$ 3.700 – R$ 19.700',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Ibirapuera, 2033',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      postalCode: '04029-901',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -23.55052,
      longitude: -46.633308,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '14:00',
      },
    ],
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: -23.6078,
          longitude: -46.6664,
        },
        geoRadius: '50000',
        description: 'Atendimento sem taxa de deslocamento até 50 km de Moema, São Paulo',
      },
      ...BAIRROS_ATENDIDOS.map((bairro) => ({
        '@type': 'Place' as const,
        name: bairro,
      })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pacotes de Fotografia de Casamento 2027',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Pacote Contando Quilates',
          description: 'Casamento intimista: 1 fotógrafo, fotos em alta resolução para download.',
          price: '3700.00',
          priceCurrency: 'BRL',
          url: `${SITE_URL}/servicos/`,
        },
        {
          '@type': 'Offer',
          name: 'Pacote Encantare Mini Wedding',
          description: 'Mini wedding até 80 convidados: 1 fotógrafo + 1 cinegrafista, vídeo Full HD, álbum 24×30 cm.',
          price: '6700.00',
          priceCurrency: 'BRL',
          url: `${SITE_URL}/servicos/`,
        },
        {
          '@type': 'Offer',
          name: 'Pacote Felicidade Pura',
          description: 'Cobertura completa: 2 fotógrafos + 2 cinegrafistas, fotos e vídeo em alta resolução, álbum bônus.',
          price: '7500.00',
          priceCurrency: 'BRL',
          url: `${SITE_URL}/servicos/`,
        },
        {
          '@type': 'Offer',
          name: 'Pacote Foco no Amor',
          description: 'Pré-wedding + cobertura completa: 2 fotógrafos + 2 cinegrafistas, fotos e vídeo Full HD, álbum 30×30 cm.',
          price: '11950.00',
          priceCurrency: 'BRL',
          url: `${SITE_URL}/servicos/`,
        },
        {
          '@type': 'Offer',
          name: 'Pacote Coleção Atemporal',
          description: 'Pré-wedding + cobertura completa: 2 fotógrafos + 2 cinegrafistas, vídeo 4K, álbum mogno 30×30 cm + kit família.',
          price: '19700.00',
          priceCurrency: 'BRL',
          url: `${SITE_URL}/servicos/`,
        },
        {
          '@type': 'Offer',
          name: 'Drone para ensaio ou casamento',
          description: 'Imagens aéreas certificadas ANAC.',
          price: '2500.00',
          priceCurrency: 'BRL',
        },
        {
          '@type': 'Offer',
          name: 'Same Day Edit',
          description: 'Edição e exibição dos melhores momentos durante a festa.',
          price: '2700.00',
          priceCurrency: 'BRL',
        },
      ],
    },
    sameAs: [
      'https://www.instagram.com/ivandiasfotografo',
      'https://www.facebook.com/ivandiasfotografo',
      'https://www.casamentos.com.br/fotografo-casamento/ivan-dias-fotografo--e209988',
      'https://ivandiasfoto.com.br/',
    ],
  };
}

export function getServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Fotografia de Casamento em São Paulo',
    serviceType: 'Fotografia de Casamento',
    provider: {
      '@id': `${SITE_URL}/#localbusiness`,
    },
    areaServed: {
      '@type': 'Place',
      name: 'São Paulo, Brasil',
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/servicos/`,
      priceCurrency: 'BRL',
      description: 'Cobertura completa de fotografia de casamento em São Paulo e região.',
    },
  };
}

export function getContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE_URL}/contato/`,
    mainEntity: {
      '@type': 'Organization',
      name: 'Ivan Dias Fotógrafo',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: PHONE,
        contactType: 'customer service',
        areaServed: 'BR',
        availableLanguage: ['Portuguese'],
      },
    },
  };
}

export function getBlogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: `${SITE_URL}/blog`,
    name: 'Blog Ivan Dias Fotógrafo',
    description: 'Dicas, inspirações e informações sobre fotografia de casamento em São Paulo e região.',
    publisher: {
      '@type': 'Organization',
      name: 'Ivan Dias Fotógrafo',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo/ivan-dias-logo-preto.png`,
      },
    },
  };
}

export function getHomeFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Qual é o prazo de entrega das fotos de casamento?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O prazo médio é de 30 a 60 dias após o casamento, dependendo do pacote contratado. Todas as fotos são entregues em alta resolução.',
        },
      },
      {
        '@type': 'Question',
        name: 'Ivan Dias faz backup das fotos?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim, todas as fotos são armazenadas em múltiplos backups durante e após o evento, garantindo a segurança dos seus registros.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quais tipos de casamento você fotografa?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Fotografo casamentos tradicionais, mini weddings, pré-weddings, destination weddings e bodas de ouro. Atendo São Paulo e toda a região, além de destinos nacionais.',
        },
      },
      {
        '@type': 'Question',
        name: 'Com quanto tempo de antecedência devo contratar o fotógrafo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O ideal é contratar com 8 a 12 meses de antecedência para garantir a disponibilidade na sua data, especialmente entre outubro e dezembro.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quanto custa contratar um fotógrafo de casamento em São Paulo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Os pacotes de fotografia de casamento em São Paulo com Ivan Dias partem de R$ 3.700 para casamentos intimistas e chegam a R$ 19.700 para cobertura completa em 4K com álbuns exclusivos. Todos os pacotes são parceláveis em até 10x no cartão. Solicite um orçamento personalizado pelo WhatsApp.',
        },
      },
      {
        '@type': 'Question',
        name: 'Qual o valor de pacote para Mini Wedding em São Paulo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O Pacote Encantare Mini Wedding, exclusivo para eventos de até 80 convidados em São Paulo, parte de R$ 6.700 e inclui 1 fotógrafo + 1 cinegrafista, vídeo Full HD, fotos em alta resolução e álbum 24×30 cm. Parcelável em até 10x.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quanto custa foto e filmagem completa com 2 fotógrafos e 2 cinegrafistas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A cobertura completa com equipe de 2 fotógrafos e 2 cinegrafistas (Pacote Felicidade Pura) parte de R$ 7.500 e inclui making of, cerimônia, recepção, fotos em alta resolução, vídeo e álbum bônus. Parcelável em até 10x.',
        },
      },
      {
        '@type': 'Question',
        name: 'Há cobrança de deslocamento para casamentos fora de São Paulo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Casamentos em um raio de até 50 km de Moema (São Paulo) — cobrindo SP capital, grande parte do ABC Paulista e Osasco — têm deslocamento isento. Acima de 50 km (Guarujá, Ilhabela, Campos do Jordão, interior), há um adicional calculado conforme a quilometragem e o tamanho da equipe.',
        },
      },
    ],
  };
}

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Ivan Dias',
    jobTitle: 'Fotógrafo de Casamento',
    url: `${SITE_URL}/sobre`,
    image: `${SITE_URL}/images/about/ivan-dias-fotografo-retrato.webp`,
    worksFor: {
      '@type': 'Organization',
      name: 'Ivan Dias Fotografia',
    },
    knowsAbout: [
      'Fotografia de casamento',
      'Fotografia de retrato',
      'Pré-wedding',
      'Fotografia aérea com drone',
    ],
    sameAs: [
      'https://www.instagram.com/ivandiasfotografo',
      'https://www.facebook.com/ivandiasfotografo',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Ibirapuera, 2033',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      postalCode: '04029-901',
      addressCountry: 'BR',
    },
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Ivan Dias | Fotógrafo de Casamento em São Paulo',
    url: SITE_URL,
    inLanguage: 'pt-BR',
    publisher: {
      '@id': `${SITE_URL}/#person`,
    },
  };
}

export function getFAQPageSchema(faq: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getHowToSchema(data: {
  slug: string;
  title: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: data.title,
    description: data.description,
    step: data.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
      url: `${SITE_URL}/blog/${data.slug}/#passo-${i + 1}`,
    })),
  };
}

export function getBreadcrumbListSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function getArticleSchema(options: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  bairro: string;
  image: string;
}) {
  const published = options.datePublished.includes('T')
    ? options.datePublished
    : `${options.datePublished}T00:00:00-03:00`;
  const modified = options.dateModified
    ? options.dateModified.includes('T')
      ? options.dateModified
      : `${options.dateModified}T00:00:00-03:00`
    : published;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: options.title.slice(0, 110),
    description: options.description,
    datePublished: published,
    dateModified: modified,
    author: {
      '@type': 'Person',
      name: 'Ivan Dias',
      url: `${SITE_URL}/sobre/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ivan Dias Fotógrafo',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo/ivan-dias-logo-preto.png`,
      },
    },
    image: [`${SITE_URL}${options.image}`],
    url: `${SITE_URL}/blog/${options.slug}/`,
    about: {
      '@type': 'Place',
      name: options.bairro,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${options.slug}/`,
    },
  };
}
