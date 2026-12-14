export type Language = 'pt' | 'en';
export type LocalisedText = Record<Language, string>;
export interface ProjectImage { src: string; width: number; height: number; alt: LocalisedText }
export interface Project {
  slug: string;
  title: string;
  category: string;
  status: string;
  description: LocalisedText;
  tags: LocalisedText[];
  stack: string[];
  imageNote: LocalisedText;
  cover: ProjectImage;
  gallery: ProjectImage[];
  details: LocalisedText[];
}
export interface GalleryProject {
  slug: string; title: string; category: string; status: string;
  description: string; tags: string[]; stack: string[]; imageNote: string;
  cover: { src: string; width: number; height: number; alt: string }; gallery: { src: string; width: number; height: number; alt: string }[];
  details: string[];
}
