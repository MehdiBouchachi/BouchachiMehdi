/** Identity and site-wide settings. Page copy lives in /content. */
export const site = {
  name: 'Bouchachi Mohamed Mehdi',
  shortName: 'Mehdi Bouchachi',
  role: 'Full-Stack Software Engineer',
  description:
    'Full-stack software engineer in Blida, Algeria. I design and build web applications, business platforms and connected systems, from requirements to production deployment.',
  location: 'Blida, Algeria',
  email: 'mehdibch.dev@gmail.com',
  github: 'https://github.com/MehdiBouchachi',
  cv: '/resume/Bouchachi-Mohamed-Mehdi-CV.pdf',
  education: 'Master 2 in Software Engineering, University of Blida 1',
  /** Shown in the hero when set. Leave null unless you are accepting work right now. */
  availability: null as string | null,
};

/** Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bouchachi-mehdi.vercel.app').replace(/\/$/, '');

export const navigation = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
