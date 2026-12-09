import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

const loc = z.object({ name: z.string(), summary: z.string() });
const toolLoc = loc.extend({ chips: z.array(z.string()) });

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
			text: z.object({ 'pt-br': toolLoc, en: toolLoc }),
		}),
	}),
	applications: defineCollection({
		loader: glob({ pattern: '**/*.json', base: './src/content/applications' }),
		schema: z.object({
			order: z.number(),
			status: z.enum(['in-development']),
			text: z.object({ 'pt-br': loc, en: loc }),
		}),
	}),
};
