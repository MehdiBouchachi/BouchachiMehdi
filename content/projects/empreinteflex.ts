import type { Project, SystemDiagram } from '../types';

const diagram: SystemDiagram = {
  label: 'Empreinte Flex platform architecture',
  tiers: [
    {
      name: 'People',
      nodes: [
        { name: 'Customers', detail: 'French, English, Arabic' },
        { name: 'Showroom team', detail: 'Staff application' },
      ],
      linkToNext: 'HTTPS',
    },
    { name: 'Edge', nodes: [{ name: 'Caddy', detail: 'Certificates, routing, the only public entry point' }], linkToNext: 'Private container network' },
    {
      name: 'Applications',
      nodes: [
        { name: 'Storefront', detail: 'Next.js' },
        { name: 'Staff application', detail: 'React and Vite, served as static files' },
        { name: 'API', detail: 'NestJS and Drizzle ORM' },
        { name: 'Worker', detail: 'Order expiry, email, search index' },
      ],
      linkToNext: 'API and worker only, through a restricted login',
    },
    { name: 'Data', nodes: [{ name: 'PostgreSQL', detail: 'Catalogue, stock ledger, orders, sessions' }] },
  ],
  aside: { name: 'Migration job', detail: 'Runs once per release with the owner login, applies schema changes and access rights, then exits.' },
};

export const empreinteflex: Project = {
  slug: 'empreinteflex',
  title: 'Empreinte Flex',
  kind: 'E-commerce and retail platform',
  summary: 'A trilingual online store, a showroom point of sale and one stock ledger behind both, for an Algerian mattress brand.',
  categories: ['commercial', 'web'],
  status: 'Live',
  statusNote: 'Public at empreinteflex.com',
  period: '2025 to 2026',
  organisation: 'Empreinte Flex',
  role: 'Software architecture and full-stack engineering',
  responsibilities: [
    'Data model, order workflow and API design',
    'Storefront, staff application, API and background worker',
    'Catalogue migration from the previous Supabase system',
    'Containers, HTTPS, backup and restore procedures',
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Drizzle ORM', 'Vite', 'Docker Compose', 'Caddy', 'Linux'],
  cover: {
    src: '/work/ef-product.webp', width: 1800, height: 1125,
    alt: 'Empreinte Flex product page for the Prestige Spring mattress, with price, size and thickness choices',
  },
  mat: '#dde5f1',
  links: [{ label: 'Visit empreinteflex.com', href: 'https://empreinteflex.com' }],
  featured: {
    problem: 'The brand sells online and in a showroom. A storefront alone could not tell the team what was in stock, sold or promised.',
    contribution: 'I designed the architecture and built the storefront, the staff application, the API, the worker and the deployment.',
    engineering: 'Every order step is one database transaction: status, stock, payment and history change together or not at all.',
  },
  diagram,
  sections: [
    {
      id: 'context',
      title: 'The business',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'Empreinte Flex is an Algerian mattress brand with a showroom in Draria. Customers compare models, sizes and thicknesses before they decide, and many still want to speak to someone before paying. Payment happens on delivery or in the showroom.',
            'That makes the website only half of the shop. The team also needs to confirm orders by phone, sell at the counter, and know what is really on the shelf.',
          ],
        },
      ],
    },
    {
      id: 'before',
      title: 'What existed, and where it stopped',
      blocks: [
        {
          type: 'text',
          paragraphs: ['The first version was a Next.js storefront talking to Supabase. It presented the products well. It had no place for showroom sales, reservations or a stock history, and the website worked on the database directly.'],
        },
        {
          type: 'compare',
          before: { label: 'First version', items: ['Next.js storefront', 'Supabase as the backend', 'Catalogue and presentation first', 'Website reads and writes directly'] },
          after: {
            label: 'Current platform',
            items: ['Storefront and staff application on one API', 'PostgreSQL as the single source of truth', 'Online orders and showroom sales share one stock', 'Rules enforced by the API and the database'],
          },
        },
      ],
    },
    {
      id: 'objectives',
      title: 'Objectives and constraints',
      blocks: [
        {
          type: 'list',
          items: [
            'Keep the brand’s existing storefront design while replacing what is behind it.',
            'Serve French, Arabic (right to left) and English from the same catalogue.',
            'Never sell the last mattress twice, online or at the counter.',
            'Run on one Linux server that a small business can afford and understand.',
          ],
        },
      ],
    },
    {
      id: 'architecture',
      title: 'Platform architecture',
      blocks: [
        {
          type: 'text',
          paragraphs: ['Six long-running containers and one migration job. One API owns every business rule, so the website and the showroom cannot disagree about a price or a quantity.'],
        },
        { type: 'diagram', diagram, caption: 'Requests enter through Caddy. Nothing else is reachable from the internet.' },
        {
          type: 'decisions',
          items: [
            { decision: 'One modular API instead of several services', reason: 'Orders, stock and payments change together. Keeping them in one process and one database makes that a transaction, not a distributed problem.', tradeoff: 'The API scales as a unit.' },
            { decision: 'Rules repeated in the database', reason: 'PostgreSQL itself refuses negative stock or a reservation larger than the quantity on hand, even if application code is wrong.' },
            { decision: 'Email requests written with the order, sent by the worker', reason: 'A mail server that is down cannot lose or duplicate an order confirmation.' },
          ],
        },
      ],
    },
    {
      id: 'storefront',
      title: 'Storefront',
      blocks: [
        {
          type: 'text',
          paragraphs: ['Customers browse by model and size, see the exact price for a thickness, check out without an account and follow the order afterwards. If a price changed while someone was at checkout, the site asks before continuing instead of charging a surprise.'],
        },
        {
          type: 'pictures',
          layout: 'single',
          pictures: [{ src: '/work/ef-collection.webp', width: 1800, height: 1125, alt: 'English catalogue page with a banner and the first three mattresses', caption: 'Catalogue in English. Models, prices and availability all come from the API.' }],
        },
        {
          type: 'pictures',
          layout: 'phones',
          pictures: [
            { src: '/work/ef-phone-ar.webp', width: 780, height: 1688, alt: 'Arabic homepage on a phone, laid out right to left', caption: 'Arabic, right to left' },
            { src: '/work/ef-phone-fr.webp', width: 780, height: 1688, alt: 'French homepage on a phone', caption: 'French' },
          ],
        },
      ],
    },
    {
      id: 'staff',
      title: 'Staff and stock workflows',
      blocks: [
        {
          type: 'text',
          paragraphs: ['The team works in a separate application: confirm or cancel orders, sell at the counter, adjust stock, manage the catalogue and its translations, and give colleagues access by role. Every stock change writes a permanent line in the ledger, so a quantity can always be explained.'],
        },
        {
          type: 'pictures',
          layout: 'pair',
          pictures: [
            { src: '/work/ef-staff-pos.webp', width: 1800, height: 1125, alt: 'Point of sale screen with a product list and the current sale', caption: 'Point of sale' },
            { src: '/work/ef-staff-inventory.webp', width: 1800, height: 1125, alt: 'Inventory screen listing products with available quantities', caption: 'Inventory' },
          ],
        },
        { type: 'text', paragraphs: ['Staff screens were captured on a local copy filled with sample products, prices and orders. No customer data is shown.'] },
      ],
    },
    {
      id: 'migration',
      title: 'Data migration',
      blocks: [
        {
          type: 'text',
          paragraphs: ['The catalogue moved from Supabase to PostgreSQL with an import command that can be run again safely: a second run changes nothing. Stock was left out on purpose. It has to be counted in the showroom and entered by the team, because an imported guess would be sold.'],
        },
      ],
    },
    {
      id: 'reliability',
      title: 'Production, security and reliability',
      blocks: [
        {
          type: 'facts',
          items: [
            { term: 'Access', detail: 'Staff roles are checked on every request. The API signs in to the database with a login that cannot change tables, delete orders or edit ledgers.' },
            { term: 'Repeat requests', detail: 'A double click or a lost connection at checkout ends in one order, not two.' },
            { term: 'Backups', detail: 'Encrypted backup and restore scripts, rehearsed by damaging a test database and bringing it back.' },
            { term: 'Delivery', detail: 'Every pull request builds each application, runs the tests and starts the complete stack.' },
          ],
        },
      ],
    },
    {
      id: 'results',
      title: 'Verified results',
      blocks: [
        {
          type: 'evidence',
          rows: [
            { check: 'Catalogue served by the public API', result: '8 products, 225 size and price variants' },
            { check: 'Languages', result: 'French, Arabic, English' },
            { check: 'Long-running services', result: '6 containers' },
            { check: 'Orders, access and search tests on a real database', result: '20 of 20 passed' },
            { check: 'Lighthouse, simulated phone', result: 'Performance 94 to 98, accessibility 100' },
          ],
          note: 'Catalogue counted on the live site on 29 December 2026. Tests and Lighthouse are laboratory results from 26 December 2026, not measurements of real customers.',
        },
        {
          type: 'progress',
          done: ['Storefront, checkout and order tracking', 'Staff application with point of sale and stock', 'Catalogue migration', 'Public deployment over HTTPS'],
          next: ['Card payment', 'Carrier integration and delivery pricing', 'Tax invoices'],
          nextLabel: 'Not part of this version',
        },
      ],
    },
  ],
  related: ['diwan', 'imalex'],
};
