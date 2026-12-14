export type Lang = 'fr' | 'en';

/** A bilingual string, resolved against the active language. */
export type T = { fr: string; en: string };

export const CV_PATHS: Record<Lang, string> = {
	fr: '/Brandon-Dam-CV-FR.pdf',
	en: '/Brandon-Dam-CV-EN.pdf'
};

export const EMAIL = 'brandon@brandondam.dev';
export const GITHUB_URL = 'https://github.com/MyWaterBottle';
export const OWNCYCLE_URL = 'https://owncycle.brandondam.dev';
export const OWNCYCLE_REPO = 'https://github.com/MyWaterBottle/owncycle';

export const meta: Record<Lang, { title: string; description: string }> = {
	fr: {
		title: 'Brandon Dam · Développeur full stack · Montréal',
		description:
			'Développeur full stack à Montréal. Je conçois et mets en production des applications web complètes en TypeScript, React, Node.js et PostgreSQL.'
	},
	en: {
		title: 'Brandon Dam · Full stack developer · Montréal',
		description:
			'Full stack developer in Montréal. I design and ship complete web applications in TypeScript, React, Node.js, and PostgreSQL.'
	}
};

export const hero = {
	greeting: { fr: 'Salut, je suis Brandon.', en: 'Hi, I’m Brandon.' } as T,
	intro: {
		fr: 'Développeur full stack à Montréal. Je conçois et mets en production des applications web complètes en TypeScript, React, Node.js et PostgreSQL.',
		en: 'Full stack developer in Montréal. I design and ship complete web applications in TypeScript, React, Node.js, and PostgreSQL.'
	} as T
};

export interface WorkLink {
	text: string;
	href: string;
}

export interface WorkItem {
	title: T;
	/** Right of the dotted leader: a link, a note, or a year. */
	meta: T;
	metaHref?: string;
	/** Short, quiet tech stack line under the project title. */
	stack: string;
	/** Quiet links shown after the body. */
	links?: WorkLink[];
	body: T;
}

export const work = {
	label: { fr: 'Projets', en: 'Selected work' } as T,
	items: [
		{
			title: { fr: 'OwnCycle', en: 'OwnCycle' },
			meta: { fr: 'owncycle.brandondam.dev ↗', en: 'owncycle.brandondam.dev ↗' },
			metaHref: OWNCYCLE_URL,
			stack: 'Next.js · React · TypeScript · Prisma · PostgreSQL · Vercel',
			links: [{ text: 'GitHub ↗', href: OWNCYCLE_REPO }],
			body: {
				fr: 'Application privée de suivi de cycle avec partage partenaire révocable. Développée et mise en production seul, avec chiffrement des notes privées, permissions côté serveur et tests automatisés.',
				en: 'Private period tracker with optional, revocable partner sharing. Built and shipped solo, with encrypted private notes, server-side permissions, and automated tests.'
			}
		},
		{
			title: { fr: 'Planificateur de capacité', en: 'Capacity Planner' },
			meta: { fr: 'Étude de cas sur demande', en: 'Case study on request' },
			stack: 'React · TypeScript · FastAPI · Python · SQLite',
			body: {
				fr: 'L’équipe gérait la charge de travail à la main. J’ai mené l’analyse sur 6 systèmes avec la direction, produit l’étude de cas et bâti un MVP fonctionnel.',
				en: 'The team tracked workload by hand. I ran discovery across 6 systems with leadership, put together the case study, and built a working MVP.'
			}
		},
		{
			title: { fr: 'Dwella', en: 'Dwella' },
			meta: { fr: 'Concordia · 2025', en: 'Concordia · 2025' },
			stack: 'React · Node.js · Express · PostgreSQL · Docker',
			body: {
				fr: 'Projet de fin d’études en génie logiciel à Concordia. J’ai dirigé une équipe de 11 personnes jusqu’à la mise en production : planification, revues de code et développement full stack.',
				en: 'Software engineering capstone at Concordia. I led a team of 11 to a production release: sprint planning, code reviews, and full stack development.'
			}
		}
	] as WorkItem[]
};

export const about = {
	label: { fr: 'À propos', en: 'About' } as T,
	paragraphs: [
		{
			fr: 'Chez ADP Canada à Montréal, j’implante des clients sur 3 plateformes de paie. En parallèle, je prends en charge des projets transversaux : j’ai cartographié de bout en bout un processus opérationnel complexe (le schéma approuvé guide maintenant la refonte de l’unité), participé au pilote UAT Next Gen avec 4 clients bilingues, et je fais régulièrement le pont entre le terrain, les opérations et l’équipe produit.',
			en: 'At ADP Canada in Montréal, I implement clients across 3 payroll platforms. Alongside my main role, I take on cross-team projects: I mapped a complex operational workflow end to end (the approved diagram now guides the unit’s redesign), joined the Next Gen UAT pilot with 4 bilingual clients, and regularly bridge field teams, operations, and product.'
		},
		{
			fr: 'Diplômé en génie logiciel de l’Université Concordia (2025) et bilingue français/anglais. En dehors du travail, j’aime expérimenter et bâtir pour mes propres besoins, des serveurs maison jusqu’à l’hébergement et aux petits plugins Minecraft.',
			en: 'Software Engineering graduate from Concordia University (2025), bilingual in French and English. Outside of work, I like tinkering and building things for my own needs, from home servers to hosting and writing small Minecraft plugins.'
		}
	] as T[]
};

export const colophon = {
	email: EMAIL,
	cv: { fr: 'CV (PDF)', en: 'CV (PDF)' } as T,
	github: { text: 'GitHub ↗', href: GITHUB_URL }
};
