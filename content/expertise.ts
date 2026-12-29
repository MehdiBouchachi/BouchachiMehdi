/** Capabilities, each tied to the projects where it was used. */
export const expertise: { area: string; note: string; items: { name: string; projects: string[] }[] }[] = [
  {
    area: 'Frontend', note: 'Interfaces that hold up on small screens, in several languages, and with a keyboard.',
    items: [
      { name: 'React and TypeScript', projects: ['empreinteflex', 'diwan', 'the-archive'] },
      { name: 'Next.js', projects: ['empreinteflex', 'risk', 'imalex'] },
      { name: 'Tailwind CSS and modern CSS', projects: ['empreinteflex', 'imalex'] },
      { name: 'GSAP and Three.js', projects: ['the-archive', 'imalex'] },
    ],
  },
  {
    area: 'Backend', note: 'APIs, permissions and workflows that stay correct under repeated or simultaneous requests.',
    items: [
      { name: 'Node.js and NestJS', projects: ['empreinteflex', 'risk'] },
      { name: 'C# and ASP.NET Core', projects: ['diwan', 'the-archive'] },
      { name: 'Rust', projects: ['diwan'] },
      { name: 'Go', projects: ['aerolab'] },
      { name: 'Background workers and events', projects: ['diwan', 'risk', 'empreinteflex'] },
    ],
  },
  {
    area: 'Data', note: 'Relational models first. The database takes part in keeping the rules.',
    items: [
      { name: 'PostgreSQL', projects: ['empreinteflex', 'diwan', 'the-archive', 'risk'] },
      { name: 'Migrations and transactions', projects: ['empreinteflex', 'the-archive'] },
      { name: 'SQLite at the edge', projects: ['aerolab'] },
      { name: 'MySQL', projects: [] },
    ],
  },
  {
    area: 'Infrastructure', note: 'Small, repeatable deployments that one person can understand and restore.',
    items: [
      { name: 'Docker and Docker Compose', projects: ['empreinteflex', 'diwan', 'risk'] },
      { name: 'Linux servers and Caddy', projects: ['empreinteflex'] },
      { name: 'Nginx', projects: ['empreinteflex'] },
      { name: 'GitHub Actions', projects: ['empreinteflex', 'risk'] },
      { name: 'Backup and recovery', projects: ['risk', 'diwan', 'empreinteflex'] },
    ],
  },
  {
    area: 'Connected systems', note: 'Devices that keep doing their job when the network does not.',
    items: [
      { name: 'ESP32 and Raspberry Pi', projects: ['aerolab'] },
      { name: 'MQTT', projects: ['aerolab', 'healance'] },
      { name: 'Offline-first synchronisation', projects: ['aerolab'] },
    ],
  },
];
