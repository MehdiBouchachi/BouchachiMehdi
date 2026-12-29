import type { Project, SystemDiagram } from '../types';

const diagram: SystemDiagram = {
  label: 'Diwan architecture overview',
  tiers: [
    {
      name: 'Clients',
      nodes: [
        { name: 'Member application', detail: 'React and TypeScript, invitation only' },
        { name: 'Public portal', detail: 'Separate application, no member data' },
      ],
      linkToNext: 'TLS',
    },
    {
      name: 'Entry',
      nodes: [
        { name: 'Caddy', detail: 'Gateway' },
        { name: 'ZITADEL', detail: 'Identity and sign-in' },
      ],
      linkToNext: 'Each service authorises the request again',
    },
    {
      name: 'Services',
      nodes: [
        { name: 'C# and ASP.NET Core', detail: 'Organisation, governance, productivity, confidential workflows' },
        { name: 'Rust', detail: 'Activities, communication, progression, social' },
      ],
      linkToNext: 'Durable events',
    },
    {
      name: 'State',
      nodes: [
        { name: 'PostgreSQL', detail: 'Separate databases and roles per service' },
        { name: 'NATS JetStream', detail: 'Event delivery with retries' },
        { name: 'Workers', detail: 'Media, operational and restricted jobs' },
      ],
    },
  ],
};

export const diwan: Project = {
  slug: 'diwan',
  title: 'Diwan',
  kind: 'Organisation management platform',
  summary: 'A private platform for running a student club: identity, structure, events, governance and confidential workflows, with authorisation at its centre.',
  categories: ['systems', 'community'],
  status: 'In development',
  statusNote: 'Runs locally, not deployed',
  period: '2026',
  organisation: 'CSCC club',
  role: 'Software architecture and full-stack engineering',
  responsibilities: ['Service boundaries and data ownership', 'Authorisation and session model', 'Service, worker and interface implementation', 'Test strategy, recovery drills and release rehearsal'],
  stack: ['Rust', 'C#', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'NATS JetStream', 'ZITADEL', 'Caddy', 'Docker Compose'],
  cover: null,
  mat: '#0f151d',
  links: [],
  featured: {
    problem: 'A club’s decisions, roles and sensitive reports end up scattered across chats and spreadsheets, where nobody controls who sees what.',
    contribution: 'I designed the service boundaries and the authorisation model, and I am building the services, the workers and the interface.',
    engineering: 'Eight services in two languages share no tables. When a member loses access, every one of them has to know.',
  },
  diagram,
  sections: [
    {
      id: 'problem',
      title: 'The problem',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'A student club behaves like a small organisation. It has departments, elected roles, events, budgets, recognition and sometimes reports that must stay between two people. Most clubs run all of it through group chats.',
            'Diwan gives the CSCC club one private place for this work. It is invitation only and internal, so this page describes the engineering and leaves out the club’s data, screens and internal rules.',
          ],
        },
      ],
    },
    {
      id: 'constraints',
      title: 'Requirements and constraints',
      blocks: [
        {
          type: 'list',
          items: [
            'Permissions follow a person’s current position, and end when the position ends.',
            'Confidential reports are kept apart from the rest of the platform.',
            'Every sensitive action leaves an audit record.',
            'Everything fits on a single modest server, in English, French and Arabic.',
          ],
        },
      ],
    },
    {
      id: 'architecture',
      title: 'Architecture',
      blocks: [
        { type: 'diagram', diagram, caption: 'Simplified on purpose. Network layout and security configuration are not published.' },
        {
          type: 'decisions',
          items: [
            { decision: 'Eight services with separate data', reason: 'The confidential workflows needed a real boundary, with their own database, role and worker, not a flag in a shared table.', tradeoff: 'More moving parts on one server, so each service has a fixed memory and connection budget.' },
            { decision: 'Two languages', reason: 'ASP.NET Core carries organisation, governance and document rules. Rust carries activity, messaging and progression.', tradeoff: 'Contracts are generated from one source so the two sides cannot drift.' },
            { decision: 'Events through NATS JetStream', reason: 'A service that was down catches up when it returns. Consumers are written so a repeated event has no second effect.' },
            { decision: 'Sign-in delegated to ZITADEL', reason: 'Passwords, second factors and recovery belong in a dedicated identity system. The platform keeps its own sessions and permissions.' },
          ],
        },
      ],
    },
    {
      id: 'challenges',
      title: 'The hard parts',
      blocks: [
        {
          type: 'facts',
          items: [
            { term: 'Distributed authorisation', detail: 'Removing someone’s access must take effect in all eight services. A drill revokes access on the running system and waits for every service to acknowledge it.' },
            { term: 'Identity lifecycle', detail: 'Invitation, enrolment, second factor, lost device and departure are designed as one path, and tested against a disposable identity server.' },
            { term: 'Confidential isolation', detail: 'Restricted reports have their own service, database and worker. Backup and recovery for them follow a separate procedure.' },
            { term: 'One server', detail: 'Connection pools and memory are budgeted service by service, because one greedy process would affect all the others.' },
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
            { check: 'Browser tests', result: '292 of 292 passed' },
            { check: '.NET integration tests', result: '103 of 103 passed' },
            { check: 'Rust integration tests', result: '10 of 10 passed' },
            { check: 'Encrypted backup restored to an isolated copy', result: 'Passed' },
          ],
          note: 'Recorded on 25 December 2026 on the development installation, with synthetic members only.',
        },
        {
          type: 'progress',
          done: ['Identity, invitations and sessions', 'Organisation structure and profiles', 'Events, announcements and messaging', 'Governance requests and audit log', 'Points and progression', 'Release and restore rehearsals'],
          next: ['Approval of the club’s own rules', 'Production server and load test', 'Pilot group, then all members'],
        },
      ],
    },
    {
      id: 'lessons',
      title: 'What I take from it',
      blocks: [
        {
          type: 'text',
          paragraphs: ['Built and ready are different things. The software can do the work long before an organisation has agreed who may approve what. Business powers stay switched off in Diwan until those decisions exist, and the platform says so instead of guessing.'],
        },
      ],
    },
  ],
  related: ['risk', 'the-archive'],
};
