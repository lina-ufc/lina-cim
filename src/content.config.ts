import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

const loc = z.object({ name: z.string(), summary: z.string(), chips: z.array(z.string()) });
const caseLoc = z.object({ title: z.string(), line: z.string() });

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	i18n: defineCollection({
		loader: i18nLoader(),
		schema: i18nSchema({ extend: z.record(z.string(), z.string()) }),
	}),
	tools: defineCollection({
		loader: glob({ pattern: '**/*.json', base: './src/content/tools' }),
		schema: z.object({
			order: z.number(),
			status: z.enum(['available', 'in-development']),
			page: z.string().optional(),
			paper: z.string().optional(),
			text: z.object({ 'pt-br': loc, en: loc }),
		}),
	}),
	cases: defineCollection({
		loader: glob({ pattern: '**/*.json', base: './src/content/cases' }),
		schema: z.object({
			year: z.number(),
			current: z.boolean(),
			tool: reference('tools'),
			text: z.object({ 'pt-br': caseLoc, en: caseLoc }),
		}),
	}),
};
