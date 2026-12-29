import { socialImage, socialImageSize } from '@/lib/social-image';

export const alt = 'From architecture to production. Mehdi Bouchachi, Full-Stack Software Engineer';
export const size = socialImageSize;
export const contentType = 'image/png';
export default function Image() {
  return socialImage('From architecture to production.', 'Web applications, business platforms and connected systems');
}
