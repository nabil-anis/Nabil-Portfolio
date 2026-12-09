export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  images?: string[];
  video?: string;
}

export interface Website {
  id: string;
  name: string;
  description: string;
  url: string;
  image?: string;
  techStack?: string[];
  /** Public source code, shown as a second link. */
  repo?: string;
  /** Award or headline metric, shown as a badge above the title. */
  highlight?: string;
  /** False when the site refuses to load inside an iframe (X-Frame-Options / frame-ancestors). */
  embeddable?: boolean;
  /** Show an animated system diagram in the preview window instead of the site. */
  diagram?: 'tableflow';
}

export enum Page {
  Home = 'home',
  About = 'about',
  Gallery = 'gallery',
  Websites = 'websites'
}