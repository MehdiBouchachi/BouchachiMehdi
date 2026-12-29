import type { Picture } from './types';

export const award = {
  title: 'Second place, Huawei AI Hackathon 2026',
  category: 'Agritech and Environmental Protection',
  team: 'Team ITC Randoms',
  picture: { src: '/media/photos/huawei-stage.webp', width: 1800, height: 1012, alt: 'Team ITC Randoms on stage in front of a screen reading “2nd place winners, Agritech and Environmental Protection”' } as Picture,
};

export const recognitions = [
  { year: '2026', title: 'Huawei AI Hackathon, second place', detail: 'Agritech and Environmental Protection category, with team ITC Randoms.' },
  { year: '2026', title: 'University of Blida 1, workshop contributions', detail: 'Design and deployment of two event websites, recognised by the university.' },
  { year: '2026', title: 'SolveX 3.0, participant', detail: 'Healance, a connected emergency response prototype.' },
  { year: '2024, 2025', title: 'ITCP, competitive programming coach', detail: 'Coached participants in two editions of the event.' },
  { year: '2024 to 2025', title: 'ITC technical team recognition', detail: 'Infrastructure, clean code delivery and incident response.' },
];

export const certificates: Picture[] = [
  { src: '/media/certificates/huawei-appreciation.webp', width: 1280, height: 720, alt: 'Appreciation certificate, Huawei AI Hackathon', caption: 'Huawei AI Hackathon, March 2026' },
  { src: '/media/certificates/tech-recognition.webp', width: 1280, height: 720, alt: 'Certificate of recognition, ITC technical team', caption: 'ITC technical team, 2024 to 2025' },
  { src: '/media/certificates/itcp-coach.webp', width: 1280, height: 720, alt: 'Certificate of appreciation, ITCP coach', caption: 'ITCP coach, December 2024' },
  { src: '/media/certificates/pedagogical-ai.webp', width: 1280, height: 720, alt: 'Workshop certificate, Pedagogical AI event website', caption: 'Pedagogical AI day, April 2026' },
  { src: '/media/certificates/workshop-registration.webp', width: 1280, height: 720, alt: 'Workshop certificate, Distance Learning registration website', caption: 'Distance Learning workshop, February 2026' },
];

export const photographs: Picture[] = [
  { src: '/media/photos/huawei-award.webp', width: 1800, height: 1013, alt: 'Team members receiving the second place award on stage', caption: 'Receiving the award, Huawei AI Hackathon 2026' },
  { src: '/media/photos/university-pedagogy.webp', width: 1280, height: 960, alt: 'Mehdi receiving a certificate at the University of Blida 1', caption: 'Pedagogical AI day, University of Blida 1' },
  { src: '/media/photos/huawei-team-wide.webp', width: 1800, height: 1013, alt: 'Hackathon winners gathered on stage at ICT Day 2026', caption: 'ICT Day 2026' },
  { src: '/media/photos/university-plaque.webp', width: 960, height: 1280, alt: 'Engraved glass plaque from the University of Blida 1, in Arabic', caption: 'Plaque from the University of Blida 1' },
  { src: '/media/photos/recognition-ceremony.webp', width: 720, height: 1280, alt: 'Mehdi holding a certificate and a plaque with university staff', caption: 'University recognition ceremony' },
  { src: '/media/photos/community-photo.webp', width: 1146, height: 871, alt: 'Mehdi with three others at an event', caption: 'With the community' },
  { src: '/media/photos/ict-day.webp', width: 1800, height: 1012, alt: 'Large group photograph of ICT Day 2026 participants', caption: 'ICT Day 2026 participants' },
];
