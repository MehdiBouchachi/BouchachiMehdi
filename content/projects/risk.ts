import type { Project, SystemDiagram } from '../types';

const diagram: SystemDiagram = {
  label: 'RISK architecture',
  tiers: [
    {
      name: 'Where members are',
      nodes: [{ name: 'Discord', detail: 'Commands, panels, rooms' }, { name: 'Website', detail: 'Next.js, three languages' }],
      linkToNext: 'Requests and events',
    },
    {
      name: 'Processes',
      nodes: [{ name: 'Bot', detail: 'Observes Discord, never changes it' }, { name: 'API', detail: 'NestJS, default-deny permissions' }, { name: 'Worker', detail: 'The only process that changes Discord' }],
      linkToNext: 'Jobs written in the same transaction as the change',
    },
    { name: 'State', nodes: [{ name: 'PostgreSQL', detail: 'Members, roles, rooms, competitions, job queue, audit log' }] },
  ],
};

export const risk: Project = {
  slug: 'risk',
  title: 'RISK',
  kind: 'Gaming community infrastructure',
  summary: 'One system that runs a gaming community across Discord and the web: members, roles, rooms, support and competitions.',
  categories: ['community', 'systems', 'web'],
  status: 'In development',
  statusNote: 'Running on a private test server',
  period: '2026',
  role: 'Software architecture and full-stack engineering',
  responsibilities: ['Permission model and job queue', 'Discord bot, worker and server provisioning', 'Website, creator and staff workspaces', 'Backups and operating procedures'],
  stack: ['TypeScript', 'Next.js', 'NestJS', 'discord.js', 'PostgreSQL', 'Prisma', 'Docker Compose', 'Caddy'],
  cover: { src: '/work/risk-home.webp', width: 1800, height: 1040, alt: 'RISK website with the headline “Play. Compete. Make your mark.” beside a red emblem' },
  mat: '#241316',
  links: [],
  diagram,
  sections: [
    {
      id: 'problem',
      title: 'The problem',
      blocks: [
        { type: 'text', paragraphs: ['Growing Discord communities collect bots. One gives roles, another opens voice rooms, a third runs tickets, and competitions live in a spreadsheet. Permissions drift until nobody is sure who can see which channel.', 'RISK replaces that with one database that knows who a member is, and Discord becomes a view of it.'] },
      ],
    },
    {
      id: 'architecture',
      title: 'Architecture',
      blocks: [
        { type: 'diagram', diagram, caption: 'The database is the handoff between seeing a change and making one.' },
        {
          type: 'decisions',
          items: [
            { decision: 'Bot and worker are separate', reason: 'The bot answers quickly and only observes. The worker makes changes one job at a time, with retries, so a crash cannot leave half a server configured.' },
            { decision: 'The server layout is code', reason: 'Channels, roles and permissions are described in a versioned blueprint. A plan shows what would change before anything does.' },
            { decision: 'PostgreSQL as the job queue', reason: 'A job is saved in the same transaction as the reason for it. No second system to keep in step.', tradeoff: 'Enough for one community, not meant for very high volume.' },
          ],
        },
        { type: 'pictures', layout: 'single', pictures: [{ src: '/work/risk-network.webp', width: 1800, height: 1040, alt: 'RISK website section describing teammates, game communities, voice rooms and clans', caption: 'Public website, development build' }] },
      ],
    },
    {
      id: 'features',
      title: 'What is implemented',
      blocks: [
        {
          type: 'facts',
          items: [
            { term: 'Membership', detail: 'Sign-in with Discord, rules acceptance, language and game roles.' },
            { term: 'Rooms and teams', detail: 'Rooms on demand, looking-for-group posts, clans and support tickets.' },
            { term: 'Competitions', detail: 'Registration with waitlist and check-in, elimination and points formats, match reports and disputes.' },
            { term: 'Staff control', detail: 'Audited actions, two-person approval for sensitive steps, and an emergency pause.' },
          ],
        },
      ],
    },
    {
      id: 'verification',
      title: 'Testing and current state',
      blocks: [
        {
          type: 'evidence',
          rows: [
            { check: '200 simultaneous registrations for 80 places', result: 'Exact result, no errors' },
            { check: 'Encrypted backup restored to an isolated server', result: 'Identical to the source' },
            { check: 'Permission drift on a managed channel', result: 'Detected and closed in 13.4 seconds' },
          ],
          note: 'Recorded on 5 and 6 December 2026 on the development server.',
        },
        {
          type: 'progress',
          done: ['Membership, rooms, support and clans', 'Competition engine', 'Creator and staff workspaces', 'Server provisioning and drift detection'],
          next: ['Final acceptance with real members', 'Production hosting', 'Live stream detection with Twitch', 'Paid plans, which do not exist today'],
        },
      ],
    },
  ],
  related: ['diwan', 'itcp'],
};
