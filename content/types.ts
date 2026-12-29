export type Status =
  | 'Live'
  | 'Production deployment'
  | 'In development'
  | 'Academic project'
  | 'Hackathon project'
  | 'Prototype'
  | 'Concept'
  | 'Built';

export const categories = [
  { id: 'commercial', label: 'Commercial' },
  { id: 'web', label: 'Web applications' },
  { id: 'systems', label: 'Software systems' },
  { id: 'iot', label: 'IoT and embedded' },
  { id: 'community', label: 'Community platforms' },
  { id: 'experimental', label: 'Experimental' },
] as const;
export type CategoryId = (typeof categories)[number]['id'];

export type Picture = { src: string; width: number; height: number; alt: string; caption?: string };

/** An architecture drawing: tiers from the outside in, with the connection written between them. */
export type SystemDiagram = {
  label: string;
  tiers: { name: string; nodes: { name: string; detail: string }[]; linkToNext?: string }[];
  aside?: { name: string; detail: string };
};

export type Block =
  | { type: 'text'; paragraphs: string[] }
  | { type: 'list'; items: string[] }
  | { type: 'facts'; items: { term: string; detail: string }[] }
  | { type: 'decisions'; items: { decision: string; reason: string; tradeoff?: string }[] }
  | { type: 'compare'; before: { label: string; items: string[] }; after: { label: string; items: string[] } }
  | { type: 'diagram'; diagram: SystemDiagram; caption: string }
  | { type: 'pictures'; pictures: Picture[]; layout?: 'single' | 'pair' | 'phones' }
  | { type: 'progress'; done: string[]; next: string[]; nextLabel?: string }
  | { type: 'evidence'; rows: { check: string; result: string }[]; note: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type Project = {
  slug: string;
  title: string;
  /** One line used on cards and as the page introduction. */
  summary: string;
  /** What the thing is, in plain words: "E-commerce platform for a mattress brand". */
  kind: string;
  categories: CategoryId[];
  status: Status;
  /** What the status means for this project. */
  statusNote: string;
  period: string;
  organisation?: string;
  role: string;
  responsibilities: string[];
  stack: string[];
  /** Null when no picture may be published: the card then draws the architecture. */
  cover: Picture | null;
  /** Colour of the frame around the cover. 'full' lets a picture fill the frame. */
  mat: string;
  links: { label: string; href: string }[];
  /** Homepage answers. Only the flagship projects have them. */
  featured?: { problem: string; contribution: string; engineering: string };
  diagram?: SystemDiagram;
  sections: Section[];
  related: string[];
};
