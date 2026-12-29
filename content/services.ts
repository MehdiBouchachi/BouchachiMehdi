export type Service = {
  id: string;
  title: string;
  /** Homepage line: the client's situation. */
  problem: string;
  /** Homepage line: what they get. */
  outcome: string;
  audience: string;
  build: string[];
  deliverables: string[];
  start: string;
  projects: string[];
  /** Value of the project type field on the contact form. */
  inquiry: string;
};

export const services: Service[] = [
  {
    id: 'web-applications', title: 'Custom web applications',
    problem: 'Your work runs on spreadsheets, messages and memory.',
    outcome: 'One application your team opens in the morning, built around how you already work.',
    audience: 'Companies and organisations whose daily work no longer fits general-purpose tools.',
    build: ['Management systems and internal tools', 'Administration panels and dashboards', 'Applications with roles, approvals and history', 'Interfaces in several languages, including right-to-left'],
    deliverables: ['Working application, online', 'Source code and database schema', 'Automated tests for the critical paths', 'Short guide for the people who run it'],
    start: 'We walk through one normal working day and pick the part that costs you most.',
    projects: ['diwan', 'risk'], inquiry: 'web-application',
  },
  {
    id: 'e-commerce', title: 'E-commerce engineering',
    problem: 'Online orders, showroom sales and stock tell three different stories.',
    outcome: 'A store and a staff application that share the same prices, orders and quantities.',
    audience: 'Brands and retailers who sell online, in person, or both.',
    build: ['Storefronts and product catalogues', 'Sizes, variants and pricing', 'Stock, reservations and point of sale', 'Checkout, order tracking and staff workflows'],
    deliverables: ['Storefront and staff application', 'Catalogue moved from your current system', 'Production deployment with backups', 'Search engine foundations and measured page speed'],
    start: 'We follow one order from the first click to delivery and note every place it can go wrong.',
    projects: ['empreinteflex'], inquiry: 'e-commerce',
  },
  {
    id: 'backend', title: 'Backend and database engineering',
    problem: 'The interface is fine. What happens behind it is slow, fragile or unclear.',
    outcome: 'An API and a database that keep their rules when two people click at once.',
    audience: 'Teams with a product to extend, and front-end teams who need a dependable backend.',
    build: ['APIs and business workflows', 'Relational data models and migrations', 'Sign-in, roles and permissions', 'Background jobs and event processing'],
    deliverables: ['Documented API', 'Reviewed schema with migrations', 'Integration tests against a real database', 'Notes on limits and known trade-offs'],
    start: 'I read the existing code and schema, then tell you what I would keep.',
    projects: ['empreinteflex', 'the-archive', 'diwan'], inquiry: 'backend',
  },
  {
    id: 'architecture', title: 'Software architecture',
    problem: 'You are about to build something, and the expensive decisions come first.',
    outcome: 'A design your developers can build from, with the reasons written down.',
    audience: 'Founders and technical leads before a new build, or before a rewrite.',
    build: ['System and service boundaries', 'Conceptual and logical data models', 'API contracts', 'Deployment and recovery design'],
    deliverables: ['Architecture document with diagrams', 'Data model', 'Decision records with alternatives', 'Build order and main risks'],
    start: 'Send me what you have, even if it is one page. I come back with questions first.',
    projects: ['diwan', 'the-archive', 'aerolab'], inquiry: 'architecture',
  },
  {
    id: 'infrastructure', title: 'DevOps and infrastructure',
    problem: 'It works on one laptop, or on a server nobody dares to touch.',
    outcome: 'A deployment that can be repeated, updated and restored.',
    audience: 'Small teams running their own software without a dedicated operations person.',
    build: ['Linux servers and container setups', 'Reverse proxy and HTTPS', 'Automated build and release', 'Backups, restore rehearsals and troubleshooting'],
    deliverables: ['Running environment', 'Configuration kept in version control', 'Restore tested, not assumed', 'Runbook in plain language'],
    start: 'We list what is running today, and what would happen if that machine disappeared.',
    projects: ['empreinteflex', 'risk'], inquiry: 'infrastructure',
  },
  {
    id: 'integrations', title: 'Integrations and automation',
    problem: 'People copy the same information from one tool to another.',
    outcome: 'Tools that pass work along by themselves, and report when they cannot.',
    audience: 'Communities, event organisers and teams tied to several services.',
    build: ['Discord bots and community tooling', 'Event and registration workflows', 'Connections to third-party services', 'Internal automation'],
    deliverables: ['Working integration', 'Retries and error reporting', 'Setup kept as code', 'Handover notes'],
    start: 'Show me the task you repeat most. We automate that one first.',
    projects: ['risk', 'blida-1-events'], inquiry: 'integrations',
  },
];

export const connectedSystems = {
  title: 'Connected systems',
  text: 'I also work where software meets hardware: ESP32 controllers, Raspberry Pi gateways and dashboards that keep working offline. It is a speciality, and AeroLab shows how I approach it.',
  project: 'aerolab',
  inquiry: 'iot',
};
