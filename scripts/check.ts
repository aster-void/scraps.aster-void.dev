import { validateScraps } from '../src/lib/scraps.ts';

const { scraps, errors } = validateScraps();

if (errors.length > 0) {
	console.error(`scraps check failed (${errors.length}):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exit(1);
}

console.log(`scraps check passed (${scraps.length} scrap${scraps.length === 1 ? '' : 's'})`);
