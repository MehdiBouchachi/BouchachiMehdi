import type { Project } from '../types';
import { aerolab } from './aerolab';
import { archive } from './archive';
import { diwan } from './diwan';
import { empreinteflex } from './empreinteflex';
import { events, healance, imalex, itc, itcp } from './others';
import { risk } from './risk';

/** Order here is the order on /work. */
export const projects: Project[] = [empreinteflex, diwan, archive, aerolab, risk, events, imalex, itc, healance, itcp];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export const flagships = { empreinteflex, diwan, archive };
