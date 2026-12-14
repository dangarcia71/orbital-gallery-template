import type { Language, Project, GalleryProject } from '../types';
import { withBase } from '../lib/urls.ts';

/** EDIT HERE: shared interface copy, category labels and all demonstration projects. */
export const galleryConfig = {
  title: { pt: 'Projetos e experiências', en: 'Projects and experiments' },
  eyebrow: { pt: 'Galeria interativa', en: 'Interactive gallery' },
  intro: { pt: 'Dez projetos fictícios. Uma galeria pronta para receber as tuas ideias.', en: 'Ten fictional projects. A gallery ready for your ideas.' },
  hub: {
    kicker: { pt: 'ESTÚDIO EXEMPLO / PORTEFÓLIO', en: 'EXAMPLE STUDIO / PORTFOLIO' },
    title: { pt: 'Ideias que', en: 'Ideas taking' },
    accent: { pt: 'ganham forma.', en: 'shape.' },
    caption: { pt: 'Escolhe um projeto. Explora os detalhes.', en: 'Choose a project. Explore the details.' },
  },
  categories: {
    application: { pt: 'Aplicação', en: 'Application' },
    tool: { pt: 'Ferramenta', en: 'Tool' },
    website: { pt: 'Website', en: 'Website' },
  } as Record<string, Record<Language, string>>,
  statuses: {
    development: { pt: 'Em desenvolvimento', en: 'In development' },
    prototype: { pt: 'Protótipo', en: 'Prototype' },
    validation: { pt: 'Em validação', en: 'In validation' },
    published: { pt: 'Publicado', en: 'Published' },
  } as Record<string, Record<Language, string>>,
};

export const projects: Project[] = [
  {
    "slug": "lumina-tasks",
    "title": "Lumina Tasks",
    "category": "application",
    "status": "development",
    "description": {
      "pt": "Um espaço calmo para organizar tarefas, prioridades e pequenos objetivos de equipa.",
      "en": "A calm workspace for organising tasks, priorities and small team goals."
    },
    "tags": [
      {
        "pt": "Produtividade",
        "en": "Productivity"
      },
      {
        "pt": "Equipas",
        "en": "Teams"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/lumina-tasks-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Lumina Tasks: lista de tarefas.",
        "en": "Lumina Tasks demonstration interface: task list."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/lumina-tasks-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Lumina Tasks, com cartões de informação e notas.",
          "en": "Fictional detail view of Lumina Tasks, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/lumina-tasks-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Lumina Tasks, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Lumina Tasks, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Lumina Tasks é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Lumina Tasks is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "atlas-routes",
    "title": "Atlas Routes",
    "category": "application",
    "status": "prototype",
    "description": {
      "pt": "Um planeador de percursos que reúne etapas, distâncias e notas de viagem.",
      "en": "A route planner bringing together stops, distances and travel notes."
    },
    "tags": [
      {
        "pt": "Viagens",
        "en": "Travel"
      },
      {
        "pt": "Mapas",
        "en": "Maps"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/atlas-routes-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Atlas Routes: percursos guardados.",
        "en": "Atlas Routes demonstration interface: saved routes."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/atlas-routes-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Atlas Routes, com cartões de informação e notas.",
          "en": "Fictional detail view of Atlas Routes, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/atlas-routes-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Atlas Routes, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Atlas Routes, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Atlas Routes é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Atlas Routes is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "tempo-studio",
    "title": "Tempo Studio",
    "category": "application",
    "status": "validation",
    "description": {
      "pt": "Um diário de hábitos com rotinas semanais e espaço para reflexão.",
      "en": "A habit journal with weekly routines and space for reflection."
    },
    "tags": [
      {
        "pt": "Bem-estar",
        "en": "Wellbeing"
      },
      {
        "pt": "Pessoal",
        "en": "Personal"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/tempo-studio-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Tempo Studio: rotinas semanais.",
        "en": "Tempo Studio demonstration interface: weekly routines."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/tempo-studio-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Tempo Studio, com cartões de informação e notas.",
          "en": "Fictional detail view of Tempo Studio, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/tempo-studio-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Tempo Studio, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Tempo Studio, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Tempo Studio é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Tempo Studio is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "mosaic-learn",
    "title": "Mosaic Learn",
    "category": "application",
    "status": "prototype",
    "description": {
      "pt": "Uma biblioteca de pequenos cursos com percursos e progresso individual.",
      "en": "A library of short courses with learning paths and individual progress."
    },
    "tags": [
      {
        "pt": "Educação",
        "en": "Education"
      },
      {
        "pt": "Cursos",
        "en": "Courses"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/mosaic-learn-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Mosaic Learn: biblioteca de cursos.",
        "en": "Mosaic Learn demonstration interface: course library."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/mosaic-learn-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Mosaic Learn, com cartões de informação e notas.",
          "en": "Fictional detail view of Mosaic Learn, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/mosaic-learn-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Mosaic Learn, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Mosaic Learn, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Mosaic Learn é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Mosaic Learn is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "signal-board",
    "title": "Signal Board",
    "category": "tool",
    "status": "development",
    "description": {
      "pt": "Um painel que transforma conjuntos de dados demonstrativos em indicadores claros.",
      "en": "A dashboard turning demonstration datasets into clear indicators."
    },
    "tags": [
      {
        "pt": "Análise",
        "en": "Analytics"
      },
      {
        "pt": "Dados",
        "en": "Data"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/signal-board-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Signal Board: indicadores principais.",
        "en": "Signal Board demonstration interface: key indicators."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/signal-board-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Signal Board, com cartões de informação e notas.",
          "en": "Fictional detail view of Signal Board, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/signal-board-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Signal Board, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Signal Board, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Signal Board é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Signal Board is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "palette-forge",
    "title": "Palette Forge",
    "category": "tool",
    "status": "prototype",
    "description": {
      "pt": "Uma bancada de design para explorar paletas, contrastes e combinações visuais.",
      "en": "A design workbench for exploring palettes, contrast and visual combinations."
    },
    "tags": [
      {
        "pt": "Design",
        "en": "Design"
      },
      {
        "pt": "Cores",
        "en": "Colour"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/palette-forge-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Palette Forge: paletas e contrastes.",
        "en": "Palette Forge demonstration interface: palettes and contrast."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/palette-forge-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Palette Forge, com cartões de informação e notas.",
          "en": "Fictional detail view of Palette Forge, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/palette-forge-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Palette Forge, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Palette Forge, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Palette Forge é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Palette Forge is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "metric-garden",
    "title": "Metric Garden",
    "category": "tool",
    "status": "validation",
    "description": {
      "pt": "Uma ferramenta de observação de serviços com métricas e eventos simulados.",
      "en": "A service observation tool with simulated metrics and events."
    },
    "tags": [
      {
        "pt": "Sistemas",
        "en": "Systems"
      },
      {
        "pt": "Monitorização",
        "en": "Monitoring"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/metric-garden-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Metric Garden: estado dos serviços.",
        "en": "Metric Garden demonstration interface: service status."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/metric-garden-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Metric Garden, com cartões de informação e notas.",
          "en": "Fictional detail view of Metric Garden, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/metric-garden-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Metric Garden, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Metric Garden, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Metric Garden é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Metric Garden is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "northstar-journal",
    "title": "Northstar Journal",
    "category": "website",
    "status": "published",
    "description": {
      "pt": "Uma publicação independente fictícia sobre cultura, viagens e ideias.",
      "en": "A fictional independent publication about culture, travel and ideas."
    },
    "tags": [
      {
        "pt": "Editorial",
        "en": "Editorial"
      },
      {
        "pt": "Leitura",
        "en": "Reading"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/northstar-journal-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Northstar Journal: publicações recentes.",
        "en": "Northstar Journal demonstration interface: recent stories."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/northstar-journal-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Northstar Journal, com cartões de informação e notas.",
          "en": "Fictional detail view of Northstar Journal, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/northstar-journal-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Northstar Journal, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Northstar Journal, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Northstar Journal é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Northstar Journal is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "orbit-studio",
    "title": "Orbit Studio",
    "category": "website",
    "status": "published",
    "description": {
      "pt": "Um portefólio fictício de um estúdio criativo com estudos de caso e processos.",
      "en": "A fictional creative studio portfolio with case studies and processes."
    },
    "tags": [
      {
        "pt": "Portefólio",
        "en": "Portfolio"
      },
      {
        "pt": "Criatividade",
        "en": "Creativity"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/orbit-studio-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Orbit Studio: projetos do estúdio.",
        "en": "Orbit Studio demonstration interface: studio projects."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/orbit-studio-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Orbit Studio, com cartões de informação e notas.",
          "en": "Fictional detail view of Orbit Studio, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/orbit-studio-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Orbit Studio, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Orbit Studio, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Orbit Studio é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Orbit Studio is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  },
  {
    "slug": "canopy-market",
    "title": "Canopy Market",
    "category": "website",
    "status": "prototype",
    "description": {
      "pt": "Um catálogo de produtos fictícios com coleções sazonais e informação editorial.",
      "en": "A catalogue of fictional products with seasonal collections and editorial information."
    },
    "tags": [
      {
        "pt": "Catálogo",
        "en": "Catalogue"
      },
      {
        "pt": "Comércio",
        "en": "Commerce"
      }
    ],
    "stack": [
      "Astro",
      "TypeScript",
      "CSS"
    ],
    "imageNote": {
      "pt": "Projeto e interfaces inteiramente fictícios, criados para demonstrar a galeria.",
      "en": "Entirely fictional project and interfaces, created to demonstrate the gallery."
    },
    "cover": {
      "width": 1200,
      "height": 750,
      "src": "/images/projects/canopy-market-overview.svg",
      "alt": {
        "pt": "Interface demonstrativa de Canopy Market: coleções sazonais.",
        "en": "Canopy Market demonstration interface: seasonal collections."
      }
    },
    "gallery": [
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/canopy-market-detail.svg",
        "alt": {
          "pt": "Vista de detalhe fictícia de Canopy Market, com cartões de informação e notas.",
          "en": "Fictional detail view of Canopy Market, with information cards and notes."
        }
      },
      {
        "width": 1200,
      "height": 750,
      "src": "/images/projects/canopy-market-mobile.svg",
        "alt": {
          "pt": "Composição mobile fictícia de Canopy Market, apresentada num ecrã de demonstração.",
          "en": "Fictional mobile composition of Canopy Market, presented on a demonstration screen."
        }
      }
    ],
    "details": [
      {
        "pt": "Canopy Market é um exemplo de apresentação de projeto. O objetivo deste cenário é mostrar como reunir a capa, as imagens secundárias, a descrição, os temas e as tecnologias numa única entrada de dados.",
        "en": "Canopy Market is an example project presentation. This scenario shows how to bring together the cover, secondary images, description, topics and technologies in one data entry."
      },
      {
        "pt": "Os números, nomes e funcionalidades apresentados nas imagens são demonstrativos. Substitui estes parágrafos pelo contexto do teu projeto, pelo problema que resolve e pelas decisões que queres partilhar.",
        "en": "The figures, names and features shown in the images are illustrative. Replace these paragraphs with your project context, the problem it solves and the decisions you want to share."
      }
    ]
  }
];

/** One data source feeds both languages, cards, dialogs and complete project pages. */
export function getProjects(language: Language): GalleryProject[] {
  return projects.map(project => ({
    ...project,
    description: project.description[language],
    tags: project.tags.map(tag => tag[language]),
    imageNote: project.imageNote[language],
    cover: { ...project.cover, alt: project.cover.alt[language] },
    gallery: project.gallery.map(image => ({ ...image, alt: image.alt[language] })),
    details: project.details.map(paragraph => paragraph[language]),
  }));
}

export function projectHref(slug: string, language: Language) {
  return withBase(`${language === 'en' ? '/en/projects/' : '/projetos/'}${slug}/`);
}
