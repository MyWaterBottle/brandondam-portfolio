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
			'Développeur full stack à Montréal. Je construis des applications web complètes en TypeScript, React, Node et PostgreSQL — simples, fiables et en production.'
	},
	en: {
		title: 'Brandon Dam · Full stack developer · Montréal',
		description:
			'Full stack developer in Montréal. I build complete web applications in TypeScript, React, Node, and PostgreSQL — simple, reliable, and running in production.'
	}
};

export const hero = {
	greeting: { fr: 'Salut, je suis Brandon.', en: 'Hi, I’m Brandon.' } as T,
	intro: {
		fr: 'Développeur full stack à Montréal. Je construis des applications web complètes en TypeScript, React, Node et PostgreSQL — simples, fiables et en production.',
		en: 'Full stack developer in Montréal. I build complete web applications in TypeScript, React, Node, and PostgreSQL — simple, reliable, and running in production.'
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
			links: [{ text: 'GitHub ↗', href: OWNCYCLE_REPO }],
			body: {
				fr: 'Une app privée de suivi de cycle avec partage partenaire révocable. Les permissions sont vérifiées côté serveur, les notes privées sont chiffrées au repos et chaque changement passe par des tests automatisés et la CI.',
				en: 'A private period tracker with optional, revocable partner sharing. Permissions are enforced on the server, private notes are encrypted at rest, and every change runs through automated tests and CI.'
			}
		},
		{
			title: { fr: 'Planificateur de capacité', en: 'Capacity Planner' },
			meta: { fr: 'Étude de cas sur demande', en: 'Case study on request' },
			body: {
				fr: 'L’équipe évaluait la capacité à la main. J’ai fait la découverte sur six systèmes avec la direction, défini ce que l’outil ne devait pas remplacer, puis bâti un MVP fonctionnel en React et FastAPI ainsi que l’étude de cas.',
				en: 'The team had no capacity tool and tracked room by hand. I ran discovery across six systems with leadership, defined what the tool shouldn’t replace, and built a working React and FastAPI MVP along with the case study.'
			}
		},
		{
			title: { fr: 'Dwella', en: 'Dwella' },
			meta: { fr: 'Concordia · 2025', en: 'Concordia · 2025' },
			body: {
				fr: 'Projet de fin d’études en génie logiciel où j’ai mené une équipe de 11 personnes jusqu’à la mise en production — planification, revues de code et développement full stack en React, Node et PostgreSQL.',
				en: 'Software engineering capstone where I led a team of 11 to a production release — planning, code reviews, and full stack development in React, Node, and PostgreSQL.'
			}
		}
	] as WorkItem[]
};

export const about = {
	label: { fr: 'À propos', en: 'About' } as T,
	paragraphs: [
		{
			fr: 'Chez ADP Canada à Montréal, mon rôle principal est en implantation, mais j’y mène aussi des projets transversaux : j’ai cartographié de bout en bout un processus hérité accumulant des années de correctifs (schéma approuvé servant aujourd’hui à la refonte), participé au pilote UAT Next Gen avec des clients bilingues, et servi de pont entre les équipes opérationnelles, produit et techniques.',
			en: 'At ADP Canada in Montréal, my main role is implementation, though a lot of my proudest work happens across teams: I mapped an end-to-end legacy workflow weighed down by years of patchwork (now approved to guide the redesign), joined the Next Gen UAT pilot with bilingual clients, and act as a translator between operations, product, and technical teams.'
		},
		{
			fr: 'Au quotidien, je travaille avec des outils IA pour planifier, coder et relire chaque diff avant de fusionner — le code public montre ma façon de faire.',
			en: 'Day to day, I use AI coding tools to plan, build, and review every diff before merging — the public code speaks for itself.'
		},
		{
			fr: 'En dehors du travail, j’administre un petit serveur Linux avec Docker pour une douzaine de proches, avec des sauvegardes testées et aucun port d’admin public.',
			en: 'Outside of work, I run a small Linux and Docker server setup for about a dozen people, with tested backups and no public admin ports.'
		}
	] as T[]
};

export const colophon = {
	email: EMAIL,
	cv: { fr: 'CV (PDF)', en: 'CV (PDF)' } as T,
	github: { text: 'GitHub ↗', href: GITHUB_URL }
};
