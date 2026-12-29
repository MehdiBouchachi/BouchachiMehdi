import type { Project, SystemDiagram } from '../types';

const diagram: SystemDiagram = {
  label: 'The Archive architecture overview',
  tiers: [
    {
      name: 'What a player sees',
      nodes: [
        { name: '3D atlas', detail: 'Three.js' },
        { name: '2D chart', detail: 'Canvas, painted in a worker' },
        { name: 'Index', detail: 'Plain list with search' },
      ],
      linkToNext: 'One shared world model, no rules',
    },
    { name: 'Boundary', nodes: [{ name: 'World snapshot', detail: 'Only what this player may see. Planned link: the atlas is not connected to the engine yet.' }], linkToNext: 'API contract' },
    { name: 'Competition engine', nodes: [{ name: '.NET modular monolith', detail: 'Submissions, hints, scoring, corrections, final results' }], linkToNext: 'Explicit SQL, one transaction per command' },
    {
      name: 'Record',
      nodes: [
        { name: 'PostgreSQL', detail: 'Append-only journal' },
        { name: 'Outbox', detail: 'Feeds the ranking' },
      ],
    },
  ],
};

export const archive: Project = {
  slug: 'the-archive',
  title: 'The Archive',
  kind: 'CTF platform with a 3D world',
  summary: 'A cybersecurity competition platform where challenges live in an explorable 3D world, and the scoring never depends on the picture.',
  categories: ['systems', 'experimental'],
  status: 'In development',
  statusNote: 'Engine and atlas built separately, not connected yet',
  period: '2026',
  role: 'Software architecture, backend and 3D engine',
  responsibilities: ['Competition engine and data model', 'World model, terrain and rendering engine', 'Accessible 2D and text alternatives', 'Load, concurrency and browser testing'],
  stack: ['C#', '.NET', 'PostgreSQL', 'TypeScript', 'React', 'Three.js', 'Docker'],
  cover: { src: '/work/archive-world.webp', width: 1800, height: 1125, alt: 'Night view of a domed hall on a moor in The Archive’s 3D atlas, with lit windows and roads leading away' },
  tone: 'dark',
  links: [],
  featured: {
    problem: 'Capture-the-flag events run on a page of boxes. Making one feel like a place usually puts fairness and performance at risk.',
    contribution: 'I built the competition engine, and separately the engine that draws an 8 by 8 km world in the browser.',
    engineering: 'The renderer knows no rule, owner or score. The same world also works as a flat chart and as a plain list.',
  },
  diagram,
  sections: [
    {
      id: 'idea',
      title: 'The idea',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'In a Jeopardy-style capture-the-flag competition, teams solve security challenges and submit a hidden text, the flag, for points. The Archive keeps those rules and places the challenges in a world players can travel through.',
            'That is two hard problems at once. A competition must be exact: one solve counts once, in the right order, even in the last second. A 3D world must be forgiving: it has to run on a tired laptop, or step aside.',
          ],
        },
        {
          type: 'pictures', layout: 'single',
          pictures: [{ src: '/work/archive-app.webp', width: 1800, height: 1125, alt: 'The Archive application with a list of places on the left and the 3D map with a selected building', caption: 'The atlas: six territories and 26 landmarks, all modelled in code.' }],
        },
      ],
    },
    {
      id: 'separation',
      title: 'Two systems, kept apart',
      blocks: [
        { type: 'diagram', diagram, caption: 'The picture can fail, slow down or be switched off without touching a result.' },
        {
          type: 'decisions',
          items: [
            { decision: 'No authority in the renderer', reason: 'What a player may see is decided before the data reaches the browser. An automated test rejects network calls and scoring vocabulary in renderer code.' },
            { decision: 'An append-only journal of results', reason: 'A wrong solve is corrected by adding an entry, never by editing one. The score can be replayed and compared at any time.' },
            { decision: 'A modular monolith', reason: 'One process and one database keep the order of submissions provable. Module boundaries are enforced by architecture tests.', tradeoff: 'Updates need a short interruption.' },
          ],
        },
      ],
    },
    {
      id: 'engine',
      title: 'Competition engine',
      blocks: [
        {
          type: 'list',
          items: [
            'Flag submission, hints, opening and closing an event, disqualification, corrections and final results.',
            'A repeated request returns the first answer instead of scoring twice.',
            'Reserved capacity for organisers, so a flood of submissions cannot stop them from acting.',
            'Rankings follow from recorded events, and are reconciled against the journal.',
          ],
        },
      ],
    },
    {
      id: 'atlas',
      title: 'The atlas',
      blocks: [
        {
          type: 'text',
          paragraphs: ['The world is built offline from authored borders and landmarks, then streamed in tiles. Low, medium and high profiles change resolution, detail and vegetation. If the device still struggles, or has no WebGL, the map opens as a 2D chart with the same place selected.'],
        },
        {
          type: 'pictures', layout: 'pair',
          pictures: [
            { src: '/work/archive-observatory.webp', width: 1800, height: 1125, alt: 'An observatory with a large metal arc on a crater rim', caption: 'Landmark study: the Rim Observatory' },
            { src: '/work/archive-viaduct.webp', width: 1800, height: 1125, alt: 'A narrow bridge crossing between tall mossy rock towers', caption: 'The Stacks, crossed by a viaduct' },
            { src: '/work/archive-chart.webp', width: 1800, height: 1125, alt: 'The same world drawn as a flat chart', caption: 'The same world as a 2D chart' },
            { src: '/work/archive-harbour.webp', width: 1800, height: 1125, alt: 'A small harbour village with a long jetty at dusk', caption: 'A harbour in The Margins' },
          ],
        },
        { type: 'text', paragraphs: ['Challenge content and story discoveries are left out of this page on purpose.'] },
      ],
    },
    {
      id: 'verification',
      title: 'Testing and measurements',
      blocks: [
        {
          type: 'evidence',
          rows: [
            { check: 'Competition engine tests', result: '298 passed, 0 failed' },
            { check: 'Atlas tests', result: '100 unit and 40 browser tests passed' },
            { check: '200 simulated users, mixed requests', result: '95% answered within 12 ms' },
            { check: 'Frame rate on a physical graphics card', result: 'Not measured yet' },
          ],
          note: 'Recorded on 22 and 23 December 2026 in one development container with a fast disk. This does not certify a production server.',
        },
        {
          type: 'progress',
          done: ['Competition engine and scoring', '3D atlas, 2D chart and index', 'Quality profiles and fallback', 'A playable showcase with simulated teams'],
          next: ['Accounts, permissions and team management', 'Connecting the atlas to the engine', 'Measurements on real devices', 'Challenge hosting and deployment'],
        },
      ],
    },
  ],
  related: ['diwan', 'risk'],
};
