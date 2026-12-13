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
	name: T;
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

export const CV_PATHS: Record<Lang, string> = {
	fr: '/Brandon-Dam-CV-FR.pdf',
	en: '/Brandon-Dam-CV-EN.pdf'
};

export const GITHUB_URL = 'https://github.com/MyWaterBottle';
export const EMAIL = 'brandon.dam@hotmail.com';
export const OWNCYCLE_URL = 'https://owncycle.brandondam.dev';
export const OWNCYCLE_REPO = 'https://github.com/MyWaterBottle/owncycle';
export const SITE_REPO = 'https://github.com/MyWaterBottle/brandondam-portfolio';

export const meta: Record<Lang, { title: string; description: string }> = {
	fr: {
		title: 'Brandon Dam · Développeur full stack · Montréal',
		description:
			'Développeur full stack à Montréal. J’ai livré OwnCycle en production : frontend React, backend Node et PostgreSQL, bien testé et déployé pour de vrai.'
	},
	en: {
		title: 'Brandon Dam · Full stack developer · Montréal',
		description:
			'Full stack developer in Montréal. I shipped OwnCycle to production: React frontend, Node and PostgreSQL backend, tested and actually deployed.'
	}
};

export const nav: { links: NavLink[]; cv: T; langLabel: string } = {
	links: [
		{ label: { fr: 'Projets', en: 'Projects' }, href: '#projets' },
		{ label: { fr: 'Infra', en: 'Infra' }, href: '#infra' },
		{ label: { fr: 'Workflow IA', en: 'AI workflow' }, href: '#workflow' },
		{ label: { fr: 'Contact', en: 'Contact' }, href: '#contact' }
	],
	cv: { fr: 'CV (PDF)', en: 'CV (PDF)' },
	langLabel: 'Langue / Language'
};

export const hero = {
	eyebrow: { fr: 'Montréal · FR / EN', en: 'Montréal · FR / EN' },
	name: 'Brandon Dam',
	role: {
		fr: 'Développeur full stack · TypeScript, React, Node, PostgreSQL',
		en: 'Full stack developer · TypeScript, React, Node, PostgreSQL'
	},
	lead: {
		fr: 'Je construis des apps full stack en TypeScript, React, Node et PostgreSQL : bien testées, sécurisées, et déployées pour de vrai.',
		en: 'I build full stack apps in TypeScript, React, Node and PostgreSQL: tested, secure, and running in production.'
	},
	ctas: {
		primary: { fr: 'Voir OwnCycle', en: 'See OwnCycle' },
		secondary: { fr: 'CV (PDF)', en: 'CV (PDF)' },
		tertiary: { fr: 'GitHub', en: 'GitHub' }
	},
	live: { fr: 'LIVE', en: 'LIVE' }
};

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
	kicker: { fr: 'Workflow IA', en: 'AI workflow' },
	title: {
		fr: 'Six étapes entre une idée et un merge',
		en: 'Six steps from an idea to a merge'
	},
	deck: {
		fr: 'Chaque étape suit une règle écrite. Clique sur une étape pour la voir.',
		en: 'Every step follows a written rule. Click a step to see it.'
	},
	note: {
		fr: 'Chaque défaut trouvé par la revue IA devient une règle écrite dans ai-log.md. Le modèle est choisi sur un benchmark de 9 tâches, à un coût d’inférence 4–6× moindre.',
		en: 'Every defect found by the AI review becomes a written rule in ai-log.md. The model is picked on a 9-task benchmark, at 4–6× lower inference cost.'
	},
	labels: {
		rule: { fr: 'Règle', en: 'Rule' },
		blocks: { fr: 'Ce que ça empêche', en: 'What it prevents' },
		proof: { fr: 'Preuve', en: 'Proof' }
	},
	nodes: [
		{
			id: 'read',
			name: { fr: 'Lecture seule', en: 'Read-only' },
			sub: { fr: 'diagnostic', en: 'diagnosis' },
			rule: {
				fr: 'allow : Read, Grep, Glob, git status · deny : Write, Edit, Bash',
				en: 'allow: Read, Grep, Glob, git status · deny: Write, Edit, Bash'
			},
			blocks: {
				fr: 'Il ne peut pas écrire : il lit et analyse, c’est tout.',
				en: 'It cannot write anything: it only reads and diagnoses.'
			},
			proof: { fr: 'AGENTS.md', en: 'AGENTS.md' }
		},
		{
			id: 'build',
			name: { fr: 'Implémentation', en: 'Build' },
			sub: { fr: 'une feature à la fois', en: 'one feature at a time' },
			rule: {
				fr: 'Une feature à la fois. Après chaque tâche déléguée : git status, puis git diff.',
				en: 'One feature at a time. After each delegated task: git status, then git diff.'
			},
			blocks: {
				fr: 'Un lot de changements que personne n’a lu.',
				en: 'A batch of changes nobody has read.'
			},
			proof: { fr: 'revue de diff avant chaque merge', en: 'diff review before every merge' }
		},
		{
			id: 'tests',
			name: { fr: 'Tests', en: 'Tests' },
			sub: { fr: 'tests/**', en: 'tests/**' },
			rule: {
				fr: 'Écrit uniquement dans tests/**.',
				en: 'Writes inside tests/** only.'
			},
			blocks: {
				fr: 'Un test qui devient vert parce qu’on a touché au code de production.',
				en: 'A test turned green by touching production code.'
			},
			proof: { fr: 'tests/**', en: 'tests/**' }
		},
		{
			id: 'security',
			name: { fr: 'Revue sécurité', en: 'Security review' },
			sub: { fr: 'sans shell', en: 'no shell' },
			rule: {
				fr: 'Aucun accès shell. Revue de sécurité sur chaque PR.',
				en: 'No shell access. Security review on every PR.'
			},
			blocks: {
				fr: 'Un reviewer avec un shell sur une PR pas fiable.',
				en: 'A reviewer with shell access on an untrusted PR.'
			},
			proof: { fr: 'revue de sécurité par LLM en CI', en: 'LLM security review in CI' }
		},
		{
			id: 'cross',
			name: { fr: 'Revue croisée', en: 'Cross-review' },
			sub: { fr: 'second modèle', en: 'second model' },
			rule: {
				fr: 'Implémentation dans OpenCode, revue de diff dans Antigravity.',
				en: 'Implementation in OpenCode, diff review in Antigravity.'
			},
			blocks: {
				fr: 'Un audit fait par le modèle qui a écrit le code, seul.',
				en: 'An audit done only by the model that wrote the code.'
			},
			proof: { fr: 'revue de diff par un second modèle', en: 'diff review by a second model' }
		},
		{
			id: 'ci',
			name: { fr: 'CI', en: 'CI' },
			sub: { fr: 'exit 2 / exit 1', en: 'exit 2 / exit 1' },
			rule: {
				fr: 'exit 2 = problème bloquant. exit 1 = l’outil n’a pas tourné.',
				en: 'exit 2 = blocking finding. exit 1 = the tool could not run.'
			},
			blocks: {
				fr: 'Un échec d’outil qui passe pour un succès.',
				en: 'A tool failure dressed up as a pass.'
			},
			proof: { fr: 'docs/ai-log.md', en: 'docs/ai-log.md' }
		}
	] as PipelineNode[]
};

export const owncycle = {
	badge: { fr: 'En production · code public', en: 'Live · public code' },
	name: 'OwnCycle',
	thesis: {
		fr: 'Suivi de cycle privé, partage partenaire révocable, du schéma de données jusqu’au deploy.',
		en: 'Private cycle tracking, revocable partner sharing, from the data schema all the way to deploy.'
	},
	stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Vitest'],
	strip: [{ value: '1 413', label: { fr: 'tests verts', en: 'green tests' } }] as Stat[],
	tabs: [
		{
			id: 'crypto',
			label: 'Chiffrement',
			claim: {
				fr: 'Chiffrement enveloppe : une clé par utilisateur, un IV unique.',
				en: 'Envelope encryption: one key per user, a unique IV.'
			},
			receipt: ['KEK v1 → DEK(user) · AAD(userId, period)', 'rotateKek() → DEK réenveloppées · 0 réécriture'],
			note: {
				fr: 'rotateKek() change la clé maître sans réécrire les données.',
				en: 'rotateKek() changes the master key without rewriting the data.'
			}
		},
		{
			id: 'invariants',
			label: 'Postgres',
			claim: {
				fr: 'C’est Postgres qui empêche le chevauchement, pas le code.',
				en: 'Postgres itself makes overlap impossible, not the app code.'
			},
			receipt: [
				'btree_gist + EXCLUDE USING gist (',
				'  "userId" WITH =, daterange(…) WITH && )'
			],
			note: {
				fr: 'La règle est dans Postgres : aucun chemin dans le code ne peut la contourner.',
				en: 'The rule lives in Postgres: no code path can route around it.'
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
				fr: 'L’acceptation est atomique : impossible d’accepter deux fois.',
				en: 'Acceptance is atomic: you cannot accept twice.'
			}
		},
		{
			id: 'ci',
			label: 'CI',
			claim: {
				fr: 'Postgres 17 éphémère, revue de sécurité par LLM à chaque PR.',
				en: 'Ephemeral Postgres 17, LLM security review on every PR.'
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
	kicker: { fr: 'Projets', en: 'Projects' },
	sub: { fr: 'Autres projets', en: 'Other projects' },
	capacity: {
		badge: { fr: 'Dépôt privé', en: 'Private repo' },
		name: { fr: 'Planificateur de capacité', en: 'Capacity planner' },
		line: {
			fr: 'React + FastAPI. Le SQL reste dans la couche données, et le backend se teste sans base de données. Le rapport d’analyse dit aussi ce qu’il ne faut pas construire.',
			en: 'React + FastAPI. SQL stays in the data layer, and the backend is tested without a database. The analysis report also says what not to build.'
		},
		minis: [
			{ value: '360+', label: { fr: 'tests', en: 'tests' } },
			{ value: '6', label: { fr: 'systèmes', en: 'systems' } }
		] as Mini[],
		gate: {
			fr: 'Chaque assignation exige la bonne compétence, sinon refus',
			en: 'Every assignment requires the right skill, or it is rejected'
		},
		cta: { fr: 'Étude de cas sur demande', en: 'Case study on request' }
	},
	dwella: {
		badge: { fr: 'Capstone · SOEN-491', en: 'Capstone · SOEN-491' },
		name: 'Dwella',
		line: {
			fr: 'J’ai mené une équipe de 11 personnes à Concordia : planification, cadence hebdomadaire, communication avec les stakeholders et normes de PR. On a livré Dwella en production à la fin du projet.',
			en: 'I led a team of 11 at Concordia: planning, weekly cadence, stakeholder communication and PR norms. We shipped Dwella to production at the end of the project.'
		},
		minis: [
			{ value: '11', label: { fr: 'personnes', en: 'people' } },
			{ value: 'E2E', label: { fr: 'Cypress', en: 'Cypress' } }
		] as Mini[]
	}
};

export const infra = {
	kicker: { fr: 'Infra', en: 'Infra' },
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
		homeSub: { fr: 'backups + restauration testée', en: 'backups + tested restore' },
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
	note: { fr: 'Pas de repo public : c’est mon infra, pas une démo.', en: 'No public repo: my machines, not a demo.' }
};

export const stack = {
	kicker: { fr: 'Stack', en: 'Stack' },
	line: { fr: 'Tout ce qui est listé est dans un repo.', en: 'Everything listed lives in a repo.' },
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
			label: { fr: 'Frontend', en: 'Frontend' },
			items: ['React 19', 'Next.js 16', 'SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind', 'Vite', 'Zod']
		},
		{
			label: { fr: 'Backend & Données', en: 'Backend & Data' },
			items: ['Node.js', 'Express', 'FastAPI', 'REST', 'Prisma', 'PostgreSQL']
		},
		{
			label: { fr: 'Tests', en: 'Testing' },
			items: ['Vitest', 'Jest', 'Cypress', 'Playwright']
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
	kicker: { fr: 'Contact', en: 'Contact' },
	title: { fr: 'Prochaine étape', en: 'Next step' },
	line: {
		fr: 'Prêt pour un test technique quand vous voulez.',
		en: 'Happy to do a technical test any time.'
	},
	cv: { fr: 'CV (PDF)', en: 'CV (PDF)' }
};

export const footer = 'SvelteKit · Cloudflare Pages · © 2026 Brandon Dam';
