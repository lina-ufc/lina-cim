// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const { site, base } = JSON.parse(readFileSync(new URL('./site.json', import.meta.url), 'utf8'));

const section = (directory, pt, en) => ({
	label: pt,
	translations: { en },
	items: [{ autogenerate: { directory } }],
});
const page = (slug, pt, en) => ({ label: pt, translations: { en }, slug });

// https://astro.build/config
export default defineConfig({
	site,
	base,
	redirects: { '/': `${base}/pt-br/` },
	integrations: [
		starlight({
			title: { 'pt-BR': 'Modelagem da Informação da Cidade', en: 'City Information Modeling' },
			customCss: [
				...['colors', 'typography', 'spacing', 'radius', 'elevation', 'motion', 'diagram'].map(
					(t) => `./src/styles/lina/${t}.css`,
				),
				'./src/styles/lina/fonts.css',
				'./src/styles/lina-theme.css',
			],
			components: {
				Head: './src/components/SiteHead.astro',
				Header: './src/components/SiteHeader.astro',
				Footer: './src/components/SiteFooter.astro',
				Hero: './src/components/home/Hero.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
			},
			defaultLocale: 'pt-br',
			locales: {
				'pt-br': { label: 'Português', lang: 'pt-BR' },
				en: { label: 'English', lang: 'en' },
			},
			sidebar: [
				section('approach', 'Abordagem', 'Approach'),
				section('data', 'Dados', 'Data'),
				section('platforms', 'Plataformas', 'Platforms'),
				{
					label: 'Carcará',
					items: [
						'tools/carcara',
						'tools/carcara/install',
						'tools/carcara/components',
						{ label: 'Ensaio', translations: { en: 'Essay' }, slug: 'tools/carcara/ensaio/a-logica' },
					],
				},
				section('setup', 'Banco de dados', 'Database setup'),
				section('exercises', 'Exercícios', 'Exercises'),
				page('glossary', 'Glossário', 'Glossary'),
				page('references', 'Referências', 'References'),
				page('credits', 'Créditos', 'Credits'),
			],
		}),
	],
});
