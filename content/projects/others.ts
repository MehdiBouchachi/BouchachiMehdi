import type { Project } from '../types';

export const imalex: Project = {
  slug: 'imalex', title: 'IMALEX', kind: 'Company website',
  summary: 'The website of an Algerian startup that develops natural formulations, written for partners in five different industries.',
  categories: ['commercial', 'web'], status: 'Built', statusNote: 'Source code is public', period: '2025 to 2026', organisation: 'IMALEX',
  role: 'Design and front-end engineering',
  responsibilities: ['Structure and page design', 'Front-end implementation', 'Contact path for partners'],
  stack: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Supabase'],
  cover: { src: '/work/imalex.webp', width: 1018, height: 690, alt: 'IMALEX website on a laptop, with the headline “Science and nature in perfect balance” on dark green' },
  tone: 'light', links: [{ label: 'Source code', href: 'https://github.com/MehdiBouchachi/IMALEX' }],
  sections: [
    { id: 'problem', title: 'The problem', blocks: [{ type: 'text', paragraphs: ['IMALEX works on cosmetics, nutraceuticals, biopesticides, animal nutrition and agri-food. A cosmetics brand and an agricultural buyer look for very different proof, and a single brochure page would lose both.'] }] },
    { id: 'solution', title: 'The solution', blocks: [{ type: 'text', paragraphs: ['The site opens with what the company does, then presents its research capabilities, the five industries it serves and its way of working. A request form gives partners a direct way in.'] }] },
    { id: 'outcome', title: 'Outcome', blocks: [{ type: 'text', paragraphs: ['A complete website with a consistent identity, and source code that is public.'] }] },
  ],
  related: ['empreinteflex', 'blida-1-events'],
};

export const events: Project = {
  slug: 'blida-1-events', title: 'Blida 1 event websites', kind: 'University event and registration sites',
  summary: 'Two websites for University of Blida 1 academic events, from programme to registration, used for real workshops in 2026.',
  categories: ['web', 'community'], status: 'Live', statusNote: 'Both sites are online', period: 'February and April 2026', organisation: 'University of Blida 1',
  role: 'Design, development and deployment',
  responsibilities: ['Event and programme pages', 'Registration flow', 'Deployment before each event'],
  stack: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Supabase', 'Vercel'],
  cover: { src: '/work/workshop-1.webp', width: 1800, height: 1125, alt: 'Website for the Distance Learning at Blida 1 University workshop, with date, place and registration button' },
  tone: 'light',
  links: [{ label: 'Distance Learning workshop', href: 'https://workshop-blida.vercel.app' }, { label: 'Pedagogical AI day', href: 'https://blida-event.vercel.app' }],
  sections: [
    { id: 'problem', title: 'The problem', blocks: [{ type: 'text', paragraphs: ['Academic events come with a fixed date and little time. Participants need the programme, the place and a way to register. Organisers need the list.'] }] },
    { id: 'solution', title: 'The solution', blocks: [{ type: 'text', paragraphs: ['The first site was built for “Distance Learning at Blida 1 University” on 12 February 2026. Its structure was then reused for “Pedagogical AI and Expertise in Online Course Certification Day” on 15 April 2026, with its own identity and content.'] }, { type: 'pictures', layout: 'single', pictures: [{ src: '/work/workshop-2.webp', width: 1800, height: 1125, alt: 'Website for the Pedagogical AI and Online Course Certification Day', caption: 'The second event, two months later' }] }] },
    { id: 'outcome', title: 'Outcome', blocks: [{ type: 'text', paragraphs: ['Both sites are still online. The university issued a certificate for each contribution, shown on the recognition page.'] }] },
  ],
  related: ['itc-blida', 'imalex'],
};

export const itc: Project = {
  slug: 'itc-blida', title: 'ITC Blida', kind: 'Community website',
  summary: 'The website of a student technology community at the University of Blida 1, for its projects, events, members and departments.',
  categories: ['community', 'web'], status: 'Built', statusNote: 'Next.js version, source not public', period: '2025 to 2026', organisation: 'Information Technology Community',
  role: 'Front-end engineering within the technical team',
  responsibilities: ['Website interfaces', 'Reusable components and responsive layouts', 'Collaboration and delivery workflow'],
  stack: ['Next.js', 'React', 'Git'],
  cover: { src: '/work/itc-blida.webp', width: 874, height: 484, alt: 'ITC Blida website with the headline “Information Technology Community” on black' },
  tone: 'light', links: [],
  sections: [
    { id: 'problem', title: 'The problem', blocks: [{ type: 'text', paragraphs: ['Student communities change every year. New members, new departments and new events arrive, and the people who built the website graduate. The site has to survive its authors.'] }] },
    { id: 'solution', title: 'My contribution', blocks: [{ type: 'text', paragraphs: ['I worked on the interfaces as part of the technical team: page sections built from shared components, layouts that hold on small screens, and the shared Git workflow behind them.'] }, { type: 'decisions', items: [{ decision: 'Sections as components', reason: 'A new event or department reuses existing parts instead of a new page design.' }] }] },
    { id: 'outcome', title: 'Outcome', blocks: [{ type: 'text', paragraphs: ['ITC recognised my work in the technical team for the 2024 to 2025 season with a certificate that names infrastructure, code quality and incident response.'] }] },
  ],
  related: ['itcp', 'blida-1-events'],
};

export const itcp: Project = {
  slug: 'itcp', title: 'ITCP', kind: 'Programming tournament platform',
  summary: 'Product and system design for a two-day competitive programming tournament, by someone who has coached it twice.',
  categories: ['community', 'experimental'], status: 'Concept', statusNote: 'Designed, not in operation', period: '2025 to 2026', organisation: 'Information Technology Community',
  role: 'Product design and system design',
  responsibilities: ['Tournament rules turned into states and permissions', 'Participant and organiser journeys', 'Interface design'],
  stack: ['System design', 'Product design', 'React'],
  cover: { src: '/work/itcp.webp', width: 1031, height: 690, alt: 'ITCP tournament website on a laptop, with the headline “Code. Compete. Conquer.” and a coliseum illustration' },
  tone: 'light', links: [],
  sections: [
    { id: 'problem', title: 'The problem', blocks: [{ type: 'text', paragraphs: ['A team tournament has rounds, a bracket, visible and hidden test cases, and organisers who must be able to intervene. During an event nobody has time to read a manual, so the rules have to be clear in the interface.'] }] },
    { id: 'solution', title: 'The design', blocks: [{ type: 'facts', items: [{ term: 'Roles', detail: 'Participants, teams and organisers, each with a defined set of actions.' }, { term: 'Phases', detail: 'Registration, rounds and results move forward only when an organiser decides.' }, { term: 'Submissions', detail: 'Public tests give feedback. Hidden tests decide the score.' }] }] },
    { id: 'outcome', title: 'Where it stands', blocks: [{ type: 'text', paragraphs: ['The design covers the complete event. It has not run a tournament. My coaching in the 2024 and 2025 editions is where the requirements come from.'] }] },
  ],
  related: ['the-archive', 'risk'],
};

export const healance: Project = {
  slug: 'healance', title: 'Healance', kind: 'Emergency response prototype',
  summary: 'A hackathon prototype linking a crash-detecting bracelet, a citizen application and hospital coordination.',
  categories: ['iot', 'experimental'], status: 'Hackathon project', statusNote: 'Team prototype for SolveX 3.0', period: '2026', organisation: 'SolveX 3.0 team',
  role: 'Platform and workflow design, within a team',
  responsibilities: ['Response workflow from alert to hospital', 'Bracelet-to-platform communication concept', 'Emergency dashboards and medical record access'],
  stack: ['Next.js', 'NestJS', 'PostgreSQL', 'MQTT', 'Figma'],
  cover: { src: '/work/healance.webp', width: 975, height: 690, alt: 'Healance website on a laptop, with a map showing an accident alert and a route' },
  tone: 'light', links: [],
  sections: [
    { id: 'problem', title: 'The problem', blocks: [{ type: 'text', paragraphs: ['After a road accident, time is lost in finding out where it happened, who is hurt and which hospital can take them. A victim who is alone may not be able to call at all.'] }] },
    { id: 'solution', title: 'The prototype', blocks: [{ type: 'text', paragraphs: ['A bracelet detects a crash and raises an alert with its location. The platform passes it to a coordinating hospital, and an emergency record called LDX gives responders access to key medical information. During the hackathon the bracelet’s sensor data was simulated.'] }] },
    { id: 'outcome', title: 'Outcome', blocks: [{ type: 'text', paragraphs: ['A demonstration built and presented with the team at SolveX 3.0. It has not been used with patients or emergency services.'] }] },
  ],
  related: ['aerolab', 'itcp'],
};
