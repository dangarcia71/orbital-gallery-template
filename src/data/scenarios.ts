import type { Language, GalleryProject } from '../types';
import { getProjects } from './projects';
import { withBase } from '../lib/urls';

export const scenarios = {
  all: { pt: 'Galeria completa', en: 'Complete gallery', path: { pt: '/', en: '/en/' } },
  few: { pt: 'Poucos projetos', en: 'Few projects', path: { pt: '/exemplos/poucos/', en: '/en/examples/few/' } },
  single: { pt: 'Um projeto', en: 'One project', path: { pt: '/exemplos/um/', en: '/en/examples/single/' } },
  empty: { pt: 'Galeria vazia', en: 'Empty gallery', path: { pt: '/exemplos/vazia/', en: '/en/examples/empty/' } },
  many: { pt: 'Mais de 12', en: 'More than 12', path: { pt: '/exemplos/muitos/', en: '/en/examples/many/' } },
  multiple: { pt: 'Duas galerias', en: 'Two galleries', path: { pt: '/exemplos/multiplas/', en: '/en/examples/multiple/' } },
} as const;
export type Scenario = keyof typeof scenarios;
export function scenarioHref(key: Scenario, language: Language) { return withBase(scenarios[key].path[language]); }
export function scenarioProjects(key: Scenario, language: Language): GalleryProject[] {
  const projects = getProjects(language);
  if (key === 'empty') return [];
  if (key === 'single') return projects.slice(0, 1);
  if (key === 'few') return projects.slice(0, 4);
  if (key === 'many') return [...projects, ...projects.slice(0,3).map((project, i) => ({
    ...project, slug: `${project.slug}-collection`, title: `${project.title} Collection ${i+1}`,
    description: language === 'en' ? 'An additional fictional collection to demonstrate the large-gallery fallback.' : 'Uma coleção fictícia adicional para demonstrar a alternativa para galerias grandes.',
  }))];
  return projects;
}
