export type Lang = 'fr' | 'en';

/** A bilingual string. `t()` in $lib/state/ui.svelte resolves it. */
export type T = { fr: string; en: string };

export interface NavLink {
	label: T;
	href: string;
}

export interface Stat {
	value: string;
	label: T;
}

export interface PipelineNode {
	id: string;
	num: string;
	name: string;
	sub: T;
	rule: T;
	blocks: T;
	proof: T;
}

export interface CaseTab {
	id: string;
	label: string;
	claim: T;
	receipt: string[];
	note: T;
}

export interface Mini {
	value: string;
	label: T;
}

export interface StackGroup {
	label: T;
	items: string[];
}

export interface FlowChip {
	key: 'none' | 'had' | 'light' | 'medium' | 'heavy';
	label: T;
}

export const CV_PATH = '/Thirdbridge-Developpeur-Fullstack-Brandon-Dam.pdf';
export const GITHUB_URL = 'https://github.com/MyWaterBottle';
export const EMAIL = 'brandon.dam@hotmail.com';
export const OWNCYCLE_URL = 'https://owncycle.brandondam.dev';
export const OWNCYCLE_REPO = 'https://github.com/MyWaterBottle/owncycle';
export const SITE_REPO = 'https://github.com/MyWaterBottle/brandondam-portfolio';

export const meta: Record<Lang, { title: string; description: string }> = {
	fr: {
		title: 'Brandon Dam — Développeur full stack · Montréal',
		description:
			'Développeur full stack à Montréal. Tout le monde peut générer un prototype avec l’IA ; je livre du code maintenable, sécurisé dès le jour 1 et mesuré en production — un produit live, des agents cadrés par des règles écrites, des machines Linux que d’autres utilisent.'
	},
	en: {
		title: 'Brandon Dam — Full stack developer · Montréal',
		description:
			'Full stack developer in Montréal. Anyone can generate a prototype with AI; I ship maintainable code, secured from day one and measured in production — a live product, agents held to written rules, Linux machines other people rely on.'
	}
};

export const nav: { links: NavLink[]; cv: T; langLabel: string } = {
	links: [
		{ label: { fr: 'Pipeline', en: 'Pipeline' }, href: '#pipeline' },
		{ label: { fr: 'Projets', en: 'Work' }, href: '#projets' },
		{ label: { fr: 'Infra', en: 'Infra' }, href: '#infra' },
		{ label: { fr: 'Contact', en: 'Contact' }, href: '#contact' }
	],
	cv: { fr: 'CV (PDF)', en: 'CV (PDF)' },
	langLabel: 'Langue / Language'
};

export const hero = {
	eyebrow: { fr: 'MONTRÉAL · FR / EN', en: 'MONTRÉAL · FR / EN' },
	name: 'Brandon Dam',
	role: {
		fr: 'Développeur full stack — TypeScript, React, Node, PostgreSQL',
		en: 'Full stack developer — TypeScript, React, Node, PostgreSQL'
	},
	lead: {
		fr: 'Tout le monde peut générer un prototype par IA. Je livre du code maintenable, sécurisé dès le jour 1 et mesuré en production.',
		en: 'Anyone can generate a prototype with AI. I ship maintainable code, secured from day one and measured in production.'
	},
	ctas: {
		primary: { fr: 'Voir OwnCycle', en: 'See OwnCycle' },
		secondary: { fr: 'CV (PDF)', en: 'CV (PDF)' },
		tertiary: { fr: 'GitHub', en: 'GitHub' }
	},
	live: { fr: 'LIVE', en: 'LIVE' }
};

export const heroStats: Stat[] = [
	{ value: '1 413', label: { fr: 'tests verts', en: 'green tests' } },
	{ value: '70', label: { fr: 'fichiers de tests', en: 'test files' } },
	{ value: '25', label: { fr: 'PR fusionnées', en: 'merged PRs' } },
	{ value: '21', label: { fr: 'ADRs', en: 'ADRs' } },
	{ value: '18', label: { fr: 'défauts IA', en: 'AI defects' } }
];

export const mock = {
	appName: 'OwnCycle',
	day: { fr: 'Jour 14', en: 'Day 14' },
	caption: { fr: 'Cycle en cours', en: 'Cycle in progress' },
	flowLabel: { fr: 'Flux', en: 'Flow' },
	flows: [
		{ key: 'none', label: { fr: 'Aucun', en: 'No flow' } },
		{ key: 'had', label: { fr: 'Avait', en: 'Had flow' } },
		{ key: 'light', label: { fr: '• Léger', en: '• Light' } },
		{ key: 'medium', label: { fr: '•• Moyen', en: '•• Medium' } },
		{ key: 'heavy', label: { fr: '••• Fort', en: '••• Heavy' } }
	] as FlowChip[],
	privateBadge: { fr: 'Privé', en: 'Private' },
	sharedBadge: { fr: 'Partagé', en: 'Shared' },
	noteTitle: { fr: 'Note du jour', en: 'Today’s note' },
	noteBody: { fr: 'Chiffrée, illisible sans la clé', en: 'Encrypted, unreadable without the key' },
	nav: [
		{ fr: 'Accueil', en: 'Home' },
		{ fr: 'Historique', en: 'History' },
		{ fr: 'Partage', en: 'Sharing' },
		{ fr: 'Compte', en: 'Account' }
	] as T[],
	views: { private: { fr: 'Privée', en: 'Private' }, shared: { fr: 'Partagée', en: 'Shared' } },
	shareTitle: { fr: 'Partenaire', en: 'Partner' },
	shareBody: { fr: 'Lecture seule · révocable', en: 'Read-only · revocable' }
};

export const pipeline = {
	kicker: { fr: 'GARDE-FOUS', en: 'GUARDRAILS' },
	num: '02',
	title: {
		fr: 'Six étapes entre une idée et un merge',
		en: 'Six steps from an idea to a merge'
	},
	deck: {
		fr: 'Chaque étape a une permission écrite. Cliquez : la règle et la preuve.',
		en: 'Every step has a written permission. Click: the rule and the proof.'
	},
	labels: {
		rule: { fr: 'Règle', en: 'Rule' },
		blocks: { fr: 'Ce que ça empêche', en: 'What it prevents' },
		proof: { fr: 'Preuve', en: 'Proof' }
	},
	nodes: [
		{
			id: 'scout',
			num: '01',
			name: 'SCOUT',
			sub: { fr: 'lecture seule', en: 'read-only' },
			rule: {
				fr: 'allow: Read, Grep, Glob, git status · deny: Write, Edit, Bash',
				en: 'allow: Read, Grep, Glob, git status · deny: Write, Edit, Bash'
			},
			blocks: {
				fr: 'Aucune écriture possible : le diagnostic reste un diagnostic.',
				en: 'No write path at all: the diagnosis stays a diagnosis.'
			},
			proof: { fr: 'AGENTS.md', en: 'AGENTS.md' }
		},
		{
			id: 'worker',
			num: '02',
			name: 'WORKER',
			sub: { fr: 'tranche verticale', en: 'vertical slice' },
			rule: {
				fr: 'Une tranche à la fois. Après chaque délégation : git status, puis git diff.',
				en: 'One slice at a time. After every delegation: git status, then git diff.'
			},
			blocks: {
				fr: 'Un lot de changements que personne n’a lu.',
				en: 'A batch of changes nobody has read.'
			},
			proof: { fr: '25 PR fusionnées', en: '25 merged PRs' }
		},
		{
			id: 'edge',
			num: '03',
			name: 'EDGE TESTER',
			sub: { fr: 'tests/**', en: 'tests/**' },
			rule: {
				fr: 'Écrit uniquement dans tests/**.',
				en: 'Writes inside tests/** only.'
			},
			blocks: {
				fr: 'Un test rendu vert en touchant au code de production.',
				en: 'A test turned green by touching production code.'
			},
			proof: { fr: '70 fichiers de tests', en: '70 test files' }
		},
		{
			id: 'sec',
			num: '04',
			name: 'SEC REVIEWER',
			sub: { fr: 'sans shell', en: 'no shell' },
			rule: {
				fr: 'Aucun accès shell. Revue de sécurité sur chaque PR.',
				en: 'No shell access. Security review on every PR.'
			},
			blocks: {
				fr: 'Un reviewer avec un shell sur une PR non fiable.',
				en: 'A reviewer holding a shell on an untrusted PR.'
			},
			proof: { fr: 'workflow du dépôt', en: 'repository workflow' }
		},
		{
			id: 'cross',
			num: '05',
			name: 'CROSS-MODEL',
			sub: { fr: 'second modèle', en: 'second model' },
			rule: {
				fr: 'Implémentation dans OpenCode, revue de diff dans Antigravity.',
				en: 'Implementation in OpenCode, diff review in Antigravity.'
			},
			blocks: {
				fr: 'Un audit fait par le modèle qui a écrit le code, seul.',
				en: 'An audit done only by the model that wrote the code.'
			},
			proof: { fr: '21 ADRs', en: '21 ADRs' }
		},
		{
			id: 'gate',
			num: '06',
			name: 'CI GATE',
			sub: { fr: 'exit 2 / exit 1', en: 'exit 2 / exit 1' },
			rule: {
				fr: 'exit 2 = constat bloquant. exit 1 = l’outil n’a pas pu tourner.',
				en: 'exit 2 = blocking finding. exit 1 = the tool could not run.'
			},
			blocks: {
				fr: 'Un échec d’outil déguisé en succès.',
				en: 'A tool failure dressed up as a pass.'
			},
			proof: { fr: 'docs/ai-log.md', en: 'docs/ai-log.md' }
		}
	] as PipelineNode[],
	strip: [
		'OpenCode CLI',
		'Google Antigravity',
		'MCP navigateur',
		'Hermes → DSH → OpenCode',
		{ fr: 'coût IA 4–6× moindre · 9 tâches', en: 'AI cost 4–6× lower · 9 tasks' }
	] as (string | T)[]
};

export const owncycle = {
	kicker: { fr: 'ÉTUDE DE CAS', en: 'CASE STUDY' },
	num: '03',
	badge: { fr: 'En production · code public', en: 'Live · public code' },
	name: 'OwnCycle',
	thesis: {
		fr: 'Suivi de cycle privé, partage partenaire révocable. Du schéma de données au déploiement.',
		en: 'Private cycle tracking, revocable partner sharing. From data schema to deployment.'
	},
	stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Vitest'],
	strip: [
		{ value: '1 413', label: { fr: 'tests verts', en: 'green tests' } },
		{ value: '25', label: { fr: 'PR', en: 'PRs' } },
		{ value: '10', label: { fr: 'migrations', en: 'migrations' } },
		{ value: '21', label: { fr: 'ADRs', en: 'ADRs' } }
	] as Stat[],
	tabs: [
		{
			id: 'crypto',
			label: 'Crypto',
			claim: {
				fr: 'Chiffrement enveloppe : une clé par utilisateur, un IV unique.',
				en: 'Envelope encryption: one key per user, a unique IV.'
			},
			receipt: ['KEK v1 → DEK(user) · AAD(userId, period)', 'rotateKek() → DEK réenveloppées · 0 réécriture'],
			note: {
				fr: 'rotateKek() réenveloppe les DEK sans réécrire une ligne de données.',
				en: 'rotateKek() rewraps DEKs without rewriting a single data row.'
			}
		},
		{
			id: 'invariants',
			label: 'Invariants',
			claim: {
				fr: 'Le chevauchement est impossible par le moteur, pas par le code.',
				en: 'Overlap is impossible by the engine, not by application code.'
			},
			receipt: [
				'btree_gist + EXCLUDE USING gist (',
				'  "userId" WITH =, daterange(…) WITH && )'
			],
			note: {
				fr: 'La règle vit dans Postgres : aucun chemin applicatif ne peut la contourner.',
				en: 'The rule lives in Postgres: no application path can route around it.'
			}
		},
		{
			id: 'locks',
			label: 'Concurrence',
			claim: {
				fr: 'count() + create() laissait encore dépasser le cap.',
				en: 'count() + create() still let the cap overflow.'
			},
			receipt: ['SELECT … FOR NO KEY UPDATE', '→ double-accept impossible'],
			note: {
				fr: 'Acceptation atomique : un double-accept est impossible.',
				en: 'Atomic acceptance: a double-accept is impossible.'
			}
		},
		{
			id: 'ci',
			label: 'CI & IA',
			claim: {
				fr: '1 413 tests verts, Postgres 17 éphémère, revue de sécurité LLM.',
				en: '1,413 green tests, ephemeral Postgres 17, LLM security review.'
			},
			receipt: [
				'exit 2 → blocking · exit 1 → tool failed',
				'P2022 + regex 387 ms captés en prod, pas en local',
				'permissions partenaire → refus 404, zéro fuite'
			],
			note: {
				fr: 'Le P2022 et la regex quadratique ont été trouvés en production, pas en local.',
				en: 'The P2022 and the quadratic regex were found in production, not locally.'
			}
		}
	] as CaseTab[],
	links: {
		live: { fr: 'owncycle.brandondam.dev', en: 'owncycle.brandondam.dev' },
		code: { fr: 'Code public', en: 'Public code' }
	}
};

export const projects = {
	kicker: { fr: 'PROJETS', en: 'WORK' },
	num: '04',
	title: { fr: 'Deux autres niveaux de preuve', en: 'Two more levels of proof' },
	capacity: {
		badge: { fr: 'Étude de cas · dépôt privé', en: 'Case study · private repo' },
		name: { fr: 'Planificateur de capacité', en: 'Capacity planner' },
		line: {
			fr: 'React + FastAPI. Services purs, aucun SQL hors de la couche données ; le rapport de 444 lignes dit aussi ce qu’il ne faut pas construire.',
			en: 'React + FastAPI. Pure services, no SQL outside the data layer; the 444-line report also says what not to build.'
		},
		minis: [
			{ value: '360+', label: { fr: 'tests', en: 'tests' } },
			{ value: '444', label: { fr: 'lignes de rapport', en: 'report lines' } },
			{ value: '6', label: { fr: 'systèmes', en: 'systems' } }
		] as Mini[],
		gate: { fr: 'Compétence = barrière dure', en: 'Skill = hard gate' },
		cta: { fr: 'Étude de cas sur demande', en: 'Case study on request' }
	},
	dwella: {
		badge: { fr: 'Capstone · SOEN-491', en: 'Capstone · SOEN-491' },
		name: 'Dwella',
		line: {
			fr: 'Livraison en production, équipe de 11, à Concordia.',
			en: 'Production release, team of 11, at Concordia.'
		},
		minis: [
			{ value: '11', label: { fr: 'personnes', en: 'people' } },
			{ value: '3', label: { fr: 'env. Docker', en: 'Docker envs' } },
			{ value: 'E2E', label: { fr: 'Cypress', en: 'Cypress' } }
		] as Mini[],
		note: {
			fr: 'Pipeline CI écrit par l’équipe — revues de PR et livraison prod',
			en: 'CI pipeline written by the team — PR reviews and prod delivery'
		}
	}
};

export const infra = {
	kicker: { fr: 'INFRA', en: 'INFRA' },
	num: '05',
	title: { fr: 'Des machines que d’autres utilisent', en: 'Machines other people rely on' },
	deck: {
		fr: 'Douze personnes s’y connectent. Aucun port d’administration public.',
		en: 'Twelve people connect to them. No public admin port.'
	},
	diagram: {
		internet: { fr: 'INTERNET', en: 'INTERNET' },
		firewall: { fr: 'FIREWALL', en: 'FIREWALL' },
		firewallSub: { fr: 'ports jeu seul.', en: 'game ports only' },
		vps: { fr: 'VPS ARM64 · Ubuntu', en: 'VPS ARM64 · Ubuntu' },
		vpsSub: { fr: '4 tenants Docker / cgroups', en: '4 Docker tenants / cgroups' },
		home: { fr: 'MAISON · Fedora', en: 'HOME · Fedora' },
		homeSub: { fr: 'sauvegardes + restauration testée', en: 'backups + tested restore' },
		operator: { fr: 'OPÉRATEUR', en: 'OPERATOR' },
		wake: { fr: 'API HTTPS', en: 'HTTPS API' },
		wakeSub: { fr: 'Wake-on-LAN', en: 'Wake-on-LAN' },
		admin: { fr: 'Admin · Tailscale Serve + TLS timer', en: 'Admin · Tailscale Serve + TLS timer' },
		title: {
			fr: 'Topologie : Internet, pare-feu, VPS multi-tenant, serveur maison',
			en: 'Topology: internet, firewall, multi-tenant VPS, home server'
		},
		desc: {
			fr: 'Le trafic public n’atteint que les ports de jeu. L’administration passe par un tunnel chiffré et des certificats renouvelés par timer. Le serveur maison est réveillé par une requête HTTPS.',
			en: 'Public traffic reaches game ports only. Administration runs over an encrypted tunnel with timer-renewed certificates. The home server is woken by an HTTPS request.'
		}
	},
	metrics: [
		{ value: '4', label: { fr: 'serveurs', en: 'servers' } },
		{ value: '12', label: { fr: 'utilisateurs', en: 'users' } },
		{ value: '−75 %', label: { fr: 'RAM au repos (8,7 → 2,12 Go)', en: 'idle RAM (8.7 → 2.12 GB)' } },
		{ value: '0', label: { fr: 'port d’admin public', en: 'public admin port' } }
	] as Mini[],
	note: { fr: 'Pas de dépôt public : mes machines, pas une démo.', en: 'No public repo: my machines, not a demo.' }
};

export const stack = {
	kicker: { fr: 'STACK', en: 'STACK' },
	num: '06',
	title: { fr: 'Stack vérifiée', en: 'Verified stack' },
	line: { fr: 'Si ce n’est pas dans un dépôt, ce n’est pas ici.', en: 'If it is not in a repository, it is not here.' },
	groups: [
		{
			label: { fr: 'IA & Agents', en: 'AI & Agents' },
			items: [
				'OpenCode',
				'Google Antigravity',
				'MCP navigateur',
				'sous-agents allow/deny',
				'revue croisée',
				'revue LLM en CI',
				'ADRs'
			]
		},
		{
			label: { fr: 'Front-end', en: 'Front-end' },
			items: ['React 19', 'Next.js 16', 'SvelteKit', 'TypeScript', 'Tailwind', 'Vite', 'Zod']
		},
		{
			label: { fr: 'Back-end & Données', en: 'Back-end & Data' },
			items: ['Node.js', 'Express', 'FastAPI', 'REST', 'Prisma', 'PostgreSQL', 'SQLite']
		},
		{
			label: { fr: 'Tests', en: 'Testing' },
			items: ['Vitest', 'Jest', 'Cypress', 'Playwright', 'Pytest']
		},
		{
			label: { fr: 'Infra & Ops', en: 'Infra & Ops' },
			items: [
				'Linux',
				'Docker',
				'systemd',
				'iptables',
				'Tailscale',
				'GitHub Actions',
				'Vercel',
				'Cloudflare'
			]
		},
		{
			label: { fr: 'Langues', en: 'Languages' },
			items: ['Français natif', 'English professional']
		}
	] as StackGroup[],
	site: { fr: 'Ce site', en: 'This site' },
	siteStack: 'SvelteKit 2 · Svelte 5 · Tailwind 4'
};

export const contact = {
	kicker: { fr: 'CONTACT', en: 'CONTACT' },
	num: '07',
	title: { fr: 'Prochaine étape', en: 'Next step' },
	line: {
		fr: 'Le test technique est là où je suis le plus à l’aise.',
		en: 'The technical test is where I am most at ease.'
	},
	cv: { fr: 'CV (PDF)', en: 'CV (PDF)' }
};

export const footer = 'SvelteKit · Cloudflare Pages · © 2026 Brandon Dam';
