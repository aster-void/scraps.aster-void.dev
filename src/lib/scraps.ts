import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

export type ScrapMeta = {
	title: string;
	description: string;
	date: string;
};

export type Scrap = ScrapMeta & {
	slug: string;
};

export type ScrapValidation = {
	scraps: Scrap[];
	errors: string[];
};

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const REQUIRED_FILES = ['index.html', 'meta.json', 'screenshot.png'] as const;
const META_KEYS = ['date', 'description', 'title'] as const;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function isNonEmptyString(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}

function isValidDate(value: string): boolean {
	if (!DATE_PATTERN.test(value)) return false;
	const parsed = new Date(`${value}T00:00:00Z`);
	return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function validateMeta(file: string, slug: string, errors: string[]): ScrapMeta | undefined {
	let value: unknown;
	try {
		value = JSON.parse(readFileSync(file, 'utf8'));
	} catch (error) {
		errors.push(`${slug}: meta.json is not valid JSON (${(error as Error).message})`);
		return undefined;
	}

	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		errors.push(`${slug}: meta.json must be a JSON object`);
		return undefined;
	}

	const record = value as Record<string, unknown>;
	const keys = Object.keys(record).sort();
	if (keys.join(',') !== [...META_KEYS].join(',')) {
		errors.push(`${slug}: meta.json must have exactly the keys ${META_KEYS.join(', ')}`);
		return undefined;
	}

	let valid = true;
	if (!isNonEmptyString(record.title)) {
		errors.push(`${slug}: meta.json title must be a non-empty string`);
		valid = false;
	}
	if (!isNonEmptyString(record.description)) {
		errors.push(`${slug}: meta.json description must be a non-empty string`);
		valid = false;
	}
	if (!isNonEmptyString(record.date) || !isValidDate(record.date)) {
		errors.push(`${slug}: meta.json date must be a valid YYYY-MM-DD date`);
		valid = false;
	}
	if (!valid) return undefined;

	return {
		title: record.title as string,
		description: record.description as string,
		date: record.date as string
	};
}

export function validateScraps(root = process.cwd()): ScrapValidation {
	const scrapsDir = path.join(root, 'scraps');
	const scraps: Scrap[] = [];
	const errors: string[] = [];

	if (!existsSync(scrapsDir)) {
		return { scraps, errors: ['scraps/ directory does not exist'] };
	}

	const names = readdirSync(scrapsDir).sort();
	for (const name of names) {
		if (name.startsWith('.')) continue;
		const dir = path.join(scrapsDir, name);
		if (!statSync(dir).isDirectory()) {
			errors.push(`${name}: expected only scrap directories under scraps/`);
			continue;
		}
		if (!SLUG_PATTERN.test(name)) {
			errors.push(`${name}: slug must match ${SLUG_PATTERN}`);
			continue;
		}

		const files = readdirSync(dir).sort();
		const missing = REQUIRED_FILES.filter((file) => !files.includes(file));
		const unexpected = files.filter(
			(file) => !REQUIRED_FILES.includes(file as (typeof REQUIRED_FILES)[number])
		);
		for (const file of missing) {
			errors.push(`${name}: missing ${file}`);
		}
		for (const file of unexpected) {
			errors.push(`${name}: unexpected file ${file}`);
		}
		if (missing.length > 0 || unexpected.length > 0) continue;

		const html = readFileSync(path.join(dir, 'index.html'));
		if (html.length === 0) {
			errors.push(`${name}: index.html is empty`);
		}

		const screenshot = readFileSync(path.join(dir, 'screenshot.png'));
		if (
			screenshot.length < PNG_SIGNATURE.length ||
			!screenshot.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
		) {
			errors.push(`${name}: screenshot.png is not a PNG image`);
		}

		const meta = validateMeta(path.join(dir, 'meta.json'), name, errors);
		if (meta) scraps.push({ slug: name, ...meta });
	}

	scraps.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
	return { scraps, errors };
}

export function loadScraps(root = process.cwd()): Scrap[] {
	const { scraps, errors } = validateScraps(root);
	if (errors.length > 0) {
		throw new Error(`Invalid scraps:\n${errors.map((error) => `- ${error}`).join('\n')}`);
	}
	return scraps;
}
