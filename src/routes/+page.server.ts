import { loadScraps } from '../lib/scraps';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		scraps: loadScraps()
	};
};
