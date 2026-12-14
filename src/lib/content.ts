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
	proofUrl: string;
}

export interface PipelinePrinciple {
	slug: string;
	body: T;
}

export interface CaseProof {
	label: string;
	url: string;
}

export interface CaseTab {
	id: string;
	label: string;
	claim: T;
	receipt: string[];
	note: T;
	proofs: CaseProof[];
}

export interface Mini {
	value: string;
	label: T;
}

export interface StackGroup {
	label: T;
	items: T[];
}

export interface FlowChip {
	key: 'none' | 'had' | 'light' | 'medium' | 'heavy';
	label: T;
}

export interface ExpEntry {
	org: string;
	role: T;
	dates: T;
	summary: T;
}

export interface ServiceRow {
	label: T;
	items: T[];
}

export const CV_PATHS: Record<Lang, string> = {
	fr: '/Brandon-Dam-CV-FR.pdf',
	en: '/Brandon-Dam-CV-EN.pdf'
};

export const GITHUB_URL = 'https://github.com/MyWaterBottle';
export const EMAIL = 'brandon@brandondam.dev';
export const OWNCYCLE_URL = 'https://owncycle.brandondam.dev';
export const OWNCYCLE_REPO = 'https://github.com/MyWaterBottle/owncycle';
export const SITE_REPO = 'https://github.com/MyWaterBottle/brandondam-portfolio';

/** Verified public proof files on MyWaterBottle/owncycle (all HTTP 200, worker E3). */
export const OWNCYCLE_PROOF = {
	agents: 'https://github.com/MyWaterBottle/owncycle/blob/main/AGENTS.md',
	ci: 'https://github.com/MyWaterBottle/owncycle/blob/main/.github/workflows/ci.yml',
	securityReview:
		'https://github.com/MyWaterBottle/owncycle/blob/main/.github/workflows/security-review.yml',
	securityDoc: 'https://github.com/MyWaterBottle/owncycle/blob/main/docs/security.md',
	aiLog: 'https://github.com/MyWaterBottle/owncycle/blob/main/docs/ai-log.md',
	adr0011:
		'https://github.com/MyWaterBottle/owncycle/blob/main/docs/decisions/0011-envelope-encryption-for-private-notes.md',
	adr0015:
		'https://github.com/MyWaterBottle/owncycle/blob/main/docs/decisions/0015-partner-invites-and-multi-viewer.md',
	adr0016:
		'https://github.com/MyWaterBottle/owncycle/blob/main/docs/decisions/0016-per-viewer-sharing-and-audit-hash-chain.md'
};

export const meta: Record<Lang, { title: string; description: string }> = {
	fr: {
		title: 'Brandon Dam · Développeur full stack · Montréal',
		description:
			'Développeur full stack à Montréal. Je pars de problèmes concrets — données sensibles, processus hérités, infra à maintenir — et je livre des logiciels testés et sécurisés en production.'
	},
	en: {
		title: 'Brandon Dam · Full stack developer · Montréal',
		description:
			'Full stack developer in Montréal. I start from concrete problems — sensitive data, legacy processes, infrastructure to keep running — and I ship tested, secure software in production.'
	}
};

export const nav: { links: NavLink[]; cv: T; langLabel: string } = {
	links: [
		{ label: { fr: 'Projets', en: 'Projects' }, href: '#projets' },
		{ label: { fr: 'Expérience', en: 'Experience' }, href: '#experience' },
		{ label: { fr: 'Homelab', en: 'Homelab' }, href: '#infra' },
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
		fr: 'Développeur full stack',
		en: 'Full stack developer'
	},
	lead: {
		fr: 'Je pars de problèmes concrets — données sensibles, processus hérités, infra à maintenir — et je livre des logiciels testés et sécurisés en production.',
		en: 'I start from concrete problems — sensitive data, legacy processes, infrastructure to keep running — and I ship tested, secure software in production.'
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
	noteBody: { fr: 'Chiffrée au repos · jamais partagée', en: 'Encrypted at rest · never shared' },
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
		fr: 'Des règles nées d’échecs réels',
		en: 'Rules grown from real failures'
	},
	deck: {
		fr: 'L’objectif n’est pas d’écrire plus de code : c’est de livrer du code qui survit à la code review.',
		en: 'The goal isn’t more code: it’s code that survives review.'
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
			proof: { fr: 'AGENTS.md', en: 'AGENTS.md' },
			proofUrl: OWNCYCLE_PROOF.agents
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
			proof: { fr: 'revue de diff avant chaque merge', en: 'diff review before every merge' },
			proofUrl: OWNCYCLE_REPO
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
			proof: { fr: 'tests/**', en: 'tests/**' },
			proofUrl: OWNCYCLE_PROOF.ci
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
			proof: { fr: 'revue de sécurité par LLM en CI', en: 'LLM security review in CI' },
			proofUrl: OWNCYCLE_PROOF.securityReview
		},
		{
			id: 'cross',
			name: { fr: 'Revue croisée', en: 'Cross-review' },
			sub: { fr: 'second modèle', en: 'second model' },
			rule: {
				fr: 'Implémentation dans OpenCode, puis revue de diff dans un second modèle (Google Antigravity) pour challenger le code avant le merge.',
				en: 'Build in OpenCode, then adversarial diff review in a second model (Google Antigravity) before merge.'
			},
			blocks: {
				fr: 'Un audit fait par le modèle qui a écrit le code, seul.',
				en: 'An audit done only by the model that wrote the code.'
			},
			proof: { fr: 'revue de diff par un second modèle', en: 'diff review by a second model' },
			proofUrl: OWNCYCLE_REPO
		},
		{
			id: 'ci',
			name: { fr: 'CI', en: 'CI' },
			sub: { fr: 'exit 2 / exit 1', en: 'exit 2 / exit 1' },
			rule: {
				fr: 'exit 2 = problème bloquant. exit 1 = l’outil n’a pas tourné. Vérifié sur l’artefact réel, jamais sur un simple "ça compile".',
				en: 'exit 2 = blocking finding. exit 1 = tool failed to run. Verified against the real artifact, never just "it compiles".'
			},
			blocks: {
				fr: 'Un échec d’outil qui passe pour un succès.',
				en: 'A tool failure dressed up as a pass.'
			},
			proof: { fr: 'docs/ai-log.md', en: 'docs/ai-log.md' },
			proofUrl: OWNCYCLE_PROOF.aiLog
		}
	] as PipelineNode[],
	principles: {
		label: { fr: 'Principes', en: 'Principles' },
		items: [
			{
				slug: 'rules-from-failures',
				body: {
					fr: 'Les règles ne sont pas écrites d’avance : chaque erreur d’IA trouvée devient une règle datée dans docs/ai-log.md.',
					en: 'Rules aren’t written up front: every AI defect caught becomes a dated rule in docs/ai-log.md.'
				}
			},
			{
				slug: 'verify-real-artifact',
				body: {
					fr: 'Un build vert ne prouve rien : tests sur un vrai PostgreSQL, logs de prod et restores testés en conditions réelles.',
					en: 'A green build proves nothing: tests against real PostgreSQL, production logs, and tested restore drills.'
				}
			},
			{
				slug: 'no-same-model-audit',
				body: {
					fr: 'Le modèle qui écrit le code n’est jamais la seule barrière : chaque diff passe par un second modèle.',
					en: 'The model that writes the code is never the only gate: every diff goes through a second model.'
				}
			},
			{
				slug: 'fail-closed-ci',
				body: {
					fr: 'Un outil de revue en panne (exit 1) ne passe jamais pour un succès — séparé d’un problème bloquant (exit 2).',
					en: 'A crashed review tool (exit 1) never passes as green, kept distinct from a blocking finding (exit 2).'
				}
			},
			{
				slug: 'explain-before-done',
				body: {
					fr: 'Une tâche n’est terminée que lorsque je peux expliquer chaque décision sans notes.',
					en: 'A task is only done when I can explain every decision out loud without notes.'
				}
			}
		] as PipelinePrinciple[]
	},
	ceiling: {
		body: {
			fr: 'Périmètre honnête : ce sont des workflows d’agents avec garde-fous, pas un framework d’agents. Inspiré par des approches publiques axées sur la vérification (comme pstack).',
			en: 'Honest scope: these are agent workflows with guardrails, not an agent framework. Inspired by public verification-first workflows (like pstack).'
		},
		proof: { fr: 'docs/ai-log.md', en: 'docs/ai-log.md' },
		proofUrl: OWNCYCLE_PROOF.aiLog
	}
};

export const owncycle = {
	badge: { fr: 'En production · code public', en: 'Live · public code' },
	name: 'OwnCycle',
	problem: {
		fr: 'Suivre son cycle, c’est des données de santé intimes : elles doivent rester privées, et le partage partenaire doit être révocable.',
		en: 'Cycle tracking is intimate health data: it has to stay private, and partner sharing has to be revocable.'
	},
	decision: {
		fr: 'Les permissions sont appliquées côté serveur, pas seulement dans l’interface : une requête non autorisée reçoit un refus 404, aucune donnée retournée.',
		en: 'Permissions are enforced server-side, not just in the UI: an unauthorized request gets a 404, no data returned.'
	},
	stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Vitest'],
	strip: [{ value: '1 413', label: { fr: 'tests Vitest', en: 'Vitest tests' } }] as Stat[],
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
			},
			proofs: [
				{ label: 'ADR 0011', url: OWNCYCLE_PROOF.adr0011 },
				{ label: 'docs/security.md', url: OWNCYCLE_PROOF.securityDoc }
			]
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
			},
			proofs: [{ label: 'ci.yml', url: OWNCYCLE_PROOF.ci }]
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
			},
			proofs: [{ label: 'ADR 0015', url: OWNCYCLE_PROOF.adr0015 }]
		},
		{
			id: 'sharing',
			label: 'Partage',
			claim: {
				fr: 'Chaque permission est revérifiée côté serveur : requête non autorisée → refus 404, aucune donnée retournée.',
				en: 'Every permission is re-checked server-side: an unauthorized request gets a 404, no data returned.'
			},
			receipt: [
				'partage par visionneuse · révocable',
				'non autorisé → refus 404 · aucune donnée retournée',
				'audit : chaîne de hachage SHA-256'
			],
			note: {
				fr: 'La vérification vit dans le backend : l’interface n’est jamais la garantie.',
				en: 'The check lives in the backend: the UI is never the guarantee.'
			},
			proofs: [
				{ label: 'ADR 0016', url: OWNCYCLE_PROOF.adr0016 },
				{ label: 'docs/security.md', url: OWNCYCLE_PROOF.securityDoc }
			]
		},
		{
			id: 'tests',
			label: 'Tests',
			claim: {
				fr: '1 413 tests Vitest protègent ce qui compte : l’isolation du partage, la concurrence, le chiffrement.',
				en: '1,413 Vitest tests protect what matters: sharing isolation, concurrency, encryption.'
			},
			receipt: [
				'Postgres 17 éphémère en intégration',
				'exit 2 = bloquant · exit 1 = outil en échec',
				'P2022 + regex 387 ms captés en prod, pas en local'
			],
			note: {
				fr: 'Le P2022 et la regex quadratique ont été trouvés en production, pas en local.',
				en: 'The P2022 and the quadratic regex were found in production, not locally.'
			},
			proofs: [
				{ label: 'ci.yml', url: OWNCYCLE_PROOF.ci },
				{ label: 'docs/ai-log.md', url: OWNCYCLE_PROOF.aiLog }
			]
		}
	] as CaseTab[],
	limits: {
		title: { fr: 'Limites connues', en: 'Known limits' },
		body: {
			fr: 'Clés gérées côté serveur (pas de chiffrement de bout en bout) ; chaîne d’audit sans ancrage externe.',
			en: 'Server-managed keys (no end-to-end encryption); audit chain without external anchoring.'
		},
		doc: { fr: 'Documenté dans docs/security.md', en: 'Documented in docs/security.md' }
	},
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
			fr: 'Problème : la capacité d’une équipe planifiée à la main. Décision : un planificateur React + FastAPI — le SQL reste dans la couche données, le backend se teste sans base de données, et l’analyse dit aussi ce qu’il ne faut pas construire.',
			en: 'Problem: team capacity planned by hand. Decision: a React + FastAPI planner — SQL stays in the data layer, the backend is tested without a database, and the analysis also says what not to build.'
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

export const experience = {
	kicker: { fr: 'Expérience', en: 'Experience' },
	title: { fr: 'Comprendre avant de construire', en: 'Understand before building' },
	entries: [
		{
			org: 'ADP Canada',
			role: { fr: 'Spécialiste en implantation', en: 'Implementation Specialist' },
			dates: { fr: 'Mars 2025 – présent', en: 'Mar 2025 – Present' },
			summary: {
				fr: 'Cartographié de bout en bout un processus opérationnel qui accumulait des années de correctifs — schéma approuvé, aujourd’hui base de la refonte. Analyse d’options sur 6 systèmes, pilote UAT Next Gen (4 clients intégrés, retours à l’équipe produit), support client bilingue FR/EN.',
				en: 'Mapped end to end an operational process that had accumulated years of patches — diagram approved, now the basis of its redesign. Options analysis across 6 systems, Next Gen UAT pilot (4 clients onboarded, feedback to the product team), bilingual FR/EN client support.'
			}
		},
		{
			org: 'Université Concordia',
			role: { fr: 'B. Ing. génie logiciel', en: 'B.Eng. Software Engineering' },
			dates: { fr: '2020 – 2025', en: '2020 – 2025' },
			summary: {
				fr: 'Projet de fin d’études Dwella : mené une équipe de 11 développeurs jusqu’en production.',
				en: 'Dwella capstone project: led an 11-developer team to production.'
			}
		}
	] as ExpEntry[]
};

export const infra = {
	kicker: { fr: 'Auto-hébergement', en: 'Self-hosting' },
	title: { fr: 'Un homelab avec de vrais utilisateurs', en: 'A homelab with real users' },
	deck: {
		fr: 'Des stacks Docker reproductibles sur un VPS Linux ARM64 et une machine Fedora à la maison : redéploiements et restaurations testés, RAM au repos réduite de 75 % (8,7 → 2,12 Go mesurés), et aucun port d’administration public — l’admin passe par un tunnel chiffré.',
		en: 'Reproducible Docker stacks on an ARM64 Linux VPS and a Fedora machine at home: tested redeploys and restores, idle RAM cut by 75% (8.7 → 2.12 GB measured), and zero public admin ports — management runs through an encrypted tunnel.'
	},
	services: [
		{
			label: { fr: 'En service', en: 'Running' },
			items: [
				{ fr: 'Docker Compose', en: 'Docker Compose' },
				{ fr: 'Pelican + Wings', en: 'Pelican + Wings' },
				{ fr: '4 serveurs Minecraft · 12 joueurs', en: '4 Minecraft servers · 12 players' },
				{ fr: 'Tailscale (tunnel admin)', en: 'Tailscale (admin tunnel)' },
				{ fr: 'timers systemd + backups', en: 'systemd timers + backups' },
				{ fr: 'Cockpit (Fedora)', en: 'Cockpit (Fedora)' }
			]
		},
		{
			label: { fr: 'Déployés & expérimentés', en: 'Deployed & tested' },
			items: [
				{ fr: 'Dokploy', en: 'Dokploy' },
				{ fr: 'Traefik', en: 'Traefik' },
				{ fr: 'Immich', en: 'Immich' },
				{ fr: 'PostgreSQL', en: 'PostgreSQL' },
				{ fr: 'Redis', en: 'Redis' }
			]
		}
	] as ServiceRow[],
	metrics: [
		{ value: '4', label: { fr: 'serveurs', en: 'servers' } },
		{ value: '12', label: { fr: 'utilisateurs', en: 'users' } },
		{ value: '−75 %', label: { fr: 'RAM au repos, mesurée', en: 'idle RAM, measured' } },
		{ value: '0', label: { fr: 'port d’admin public', en: 'public admin port' } }
	] as Mini[],
	note: {
		fr: 'Pas de repo public : c’est mon infra personnelle.',
		en: 'No public repo: this is my own infrastructure.'
	}
};

export const stack = {
	kicker: { fr: 'Stack', en: 'Stack' },
	groups: [
		{
			label: { fr: 'IA & Agents', en: 'AI & Agents' },
			items: [
				{
					fr: 'Développement assisté par IA (flux quotidien)',
					en: 'AI-assisted development (daily workflow)'
				},
				{ fr: 'Agents avec garde-fous allow/deny', en: 'Agents with allow/deny guardrails' },
				{ fr: 'Revue croisée de modèles', en: 'Cross-model review' },
				{ fr: 'Revue de sécurité par LLM en CI', en: 'LLM security review in CI' },
				{ fr: 'ADR', en: 'ADRs' }
			]
		},
		{
			label: { fr: 'Frontend', en: 'Frontend' },
			items: [
				{ fr: 'React 19', en: 'React 19' },
				{ fr: 'Next.js 16', en: 'Next.js 16' },
				{
					fr: 'Svelte 5 / SvelteKit 2 (portfolio statique)',
					en: 'Svelte 5 / SvelteKit 2 (static portfolio)'
				},
				{ fr: 'TypeScript', en: 'TypeScript' },
				{ fr: 'Tailwind CSS 4', en: 'Tailwind CSS 4' },
				{ fr: 'Vite', en: 'Vite' }
			]
		},
		{
			label: { fr: 'Backend & Données', en: 'Backend & Data' },
			items: [
				{ fr: 'Node.js', en: 'Node.js' },
				{ fr: 'Python', en: 'Python' },
				{ fr: 'FastAPI', en: 'FastAPI' },
				{ fr: 'REST', en: 'REST' },
				{ fr: 'PostgreSQL', en: 'PostgreSQL' },
				{ fr: 'Prisma', en: 'Prisma' },
				{ fr: 'SQL', en: 'SQL' },
				{ fr: 'NoSQL', en: 'NoSQL' }
			]
		},
		{
			label: { fr: 'Tests & Qualité', en: 'Testing & Quality' },
			items: [
				{ fr: 'Vitest', en: 'Vitest' },
				{ fr: 'Jest', en: 'Jest' },
				{ fr: 'Cypress', en: 'Cypress' },
				{ fr: 'Playwright', en: 'Playwright' },
				{ fr: 'GitHub Actions (CI)', en: 'GitHub Actions (CI)' },
				{ fr: 'revue de code', en: 'code review' }
			]
		},
		{
			label: { fr: 'Système & DevOps', en: 'System & DevOps' },
			items: [
				{ fr: 'Linux (Ubuntu, Fedora)', en: 'Linux (Ubuntu, Fedora)' },
				{ fr: 'Docker', en: 'Docker' },
				{ fr: 'Docker Compose', en: 'Docker Compose' },
				{ fr: 'systemd', en: 'systemd' },
				{ fr: 'Tailscale', en: 'Tailscale' },
				{ fr: 'Cloudflare Pages', en: 'Cloudflare Pages' },
				{ fr: 'Vercel', en: 'Vercel' },
				{ fr: 'Git', en: 'Git' }
			]
		},
		{
			label: { fr: 'Langues', en: 'Languages' },
			items: [
				{ fr: 'Français (natif)', en: 'French (native)' },
				{ fr: 'Anglais (professionnel)', en: 'English (professional)' }
			]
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
