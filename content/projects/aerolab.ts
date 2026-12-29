import type { Project, SystemDiagram } from '../types';

const diagram: SystemDiagram = {
  label: 'AeroLab V2 architecture',
  tiers: [
    {
      name: 'Growing units',
      nodes: [{ name: 'ESP32 controllers', detail: 'Sensors, pumps, safety interlocks. Keep the irrigation cycle running alone.' }],
      linkToNext: 'MQTT over the local network',
    },
    {
      name: 'On site',
      nodes: [
        { name: 'Raspberry Pi', detail: 'Mosquitto broker and Go edge service' },
        { name: 'SQLite', detail: 'Readings, incidents, commands' },
      ],
      linkToNext: 'Local dashboard. No internet needed up to here.',
    },
    {
      name: 'Optional cloud',
      nodes: [
        { name: 'Cloud API', detail: 'Go and PostgreSQL, several sites' },
        { name: 'Web and mobile', detail: 'React dashboard, Expo application' },
      ],
    },
  ],
};

export const aerolab: Project = {
  slug: 'aerolab',
  title: 'AeroLab',
  kind: 'Aeroponic farm management system',
  summary: 'Monitoring and control for vertical aeroponic farms, designed to keep watering plants when the internet, or the server, is gone.',
  categories: ['iot', 'systems'],
  status: 'In development',
  statusNote: 'V2 tested with simulated controllers, not on hardware yet',
  period: '2025 to 2026',
  role: 'System architecture, edge and cloud services, dashboard, firmware',
  responsibilities: ['Message contract between devices and site', 'Edge service, synchronisation and cloud API', 'Web dashboard and mobile application', 'Portable firmware core and device simulator'],
  stack: ['Go', 'ESP32', 'Raspberry Pi', 'MQTT', 'SQLite', 'PostgreSQL', 'React', 'TypeScript', 'Expo'],
  cover: { src: '/work/aero-overview.webp', width: 1800, height: 1125, alt: 'AeroLab V2 dashboard listing simulated growing units with water temperature, pH and conductivity' },
  mat: '#dbe6df',
  links: [{ label: 'V2 source code', href: 'https://github.com/MehdiBouchachi/aerolab-v2' }, { label: 'First prototype', href: 'https://aero-lab.vercel.app' }],
  diagram,
  sections: [
    {
      id: 'problem',
      title: 'The problem',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'Aeroponic plants grow with their roots in the air and are misted every few minutes. If misting stops, the crop has little time. A farm that depends on a cloud service for that cycle depends on its internet connection to stay alive.',
            'AeroLab puts each responsibility as close to the plant as it can go.',
          ],
        },
      ],
    },
    {
      id: 'versions',
      title: 'From prototype to redesign',
      blocks: [
        {
          type: 'compare',
          before: { label: 'First prototype, 2025', items: ['React dashboard with Supabase', 'Devices over MQTT and ESP-NOW', 'Companies, branches and roles', 'Cloud at the centre'] },
          after: { label: 'V2, Master 2 redesign, 2026', items: ['ESP32 controls the unit by itself', 'Raspberry Pi manages the site offline', 'Cloud is optional and synchronises later', 'Contracts, simulator and tests come first'] },
        },
      ],
    },
    {
      id: 'architecture',
      title: 'Architecture',
      blocks: [
        { type: 'diagram', diagram, caption: 'Losing a layer removes convenience, not irrigation.' },
        {
          type: 'decisions',
          items: [
            { decision: 'Irrigation authority stays on the controller', reason: 'The Raspberry Pi can propose a programme. It cannot start a pump, and safety interlocks cannot be switched off remotely.' },
            { decision: 'Sent is not applied', reason: 'A command shows as applied only after the controller confirms it. The interface never reports a wish as a fact.' },
            { decision: 'Acknowledge after storage', reason: 'The site confirms a reading only once it is written to disk. Controllers keep and resend the rest after an outage.' },
          ],
        },
        {
          type: 'pictures', layout: 'pair',
          pictures: [
            { src: '/work/aero-architecture.webp', width: 1280, height: 853, alt: 'Diagram of a Raspberry Pi master connected over Wi-Fi to two ESP32 growing units with their sensors and pumps', caption: 'Master and controller architecture, from the V2 design document' },
            { src: '/work/aero-circuit.webp', width: 1280, height: 917, alt: 'Circuit diagram of an ESP32 controller with sensors, relay module and pumps', caption: 'Controller circuit, from the V2 design document' },
          ],
        },
      ],
    },
    {
      id: 'dashboard',
      title: 'What the grower sees',
      blocks: [
        { type: 'text', paragraphs: ['The same dashboard runs on site and in the cloud. A missing sensor is shown as missing, and a silent controller is never shown as running. The readings below come from the simulator, and the application says so on every screen.'] },
        { type: 'pictures', layout: 'single', pictures: [{ src: '/work/aero-unit.webp', width: 1800, height: 1125, alt: 'Detail page of a simulated growing unit with controller status and current readings', caption: 'One growing unit. Data is simulated.' }] },
      ],
    },
    {
      id: 'state',
      title: 'Current state',
      blocks: [
        {
          type: 'progress',
          done: ['Edge service and local dashboard', 'Simulator for ten and twenty controllers', 'Cloud API with recovery after a lost connection', 'Firmware logic, tested on a computer', 'Arabic and English interfaces'],
          next: ['Flash and test the ESP32 firmware', 'Install and soak-test on a Raspberry Pi', 'Run the mobile application on a phone', 'A first real crop cycle'],
        },
        { type: 'text', paragraphs: ['No crop has been grown with V2 yet. The tests cover software behaviour, not agronomic results.'] },
      ],
    },
  ],
  related: ['healance', 'the-archive'],
};
