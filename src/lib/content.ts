export type Lang = 'fr' | 'en';

export interface NavLink {
	label: string;
	href: string;
}

export interface Pill {
	label: string;
	href: string;
}

export interface AiCard {
	tag: string;
	title: string;
	body: string;
}

export interface ProjectLink {
	label: string;
	href: string;
}

export interface Project {
	id: string;
	badge: string;
	name: string;
	subtitle: string;
	summary: string;
	stack: string[];
	highlights: string[];
	links: ProjectLink[];
}

export interface InfraPoint {
	title: string;
	body: string;
}

export interface StackGroup {
	label: string;
	items: string[];
}

export interface Copy {
	meta: { title: string; description: string };
	nav: { links: NavLink[]; cv: string };
	hero: {
		location: string;
		name: string;
		role: string;
		positioning: string;
		pills: Pill[];
	};
	ai: {
		kicker: string;
		title: string;
		intro: string;
		cards: AiCard[];
	};
	projects: {
		kicker: string;
		title: string;
		intro: string;
		items: Project[];
	};
	infra: {
		kicker: string;
		title: string;
		intro: string;
		quote: string;
		points: InfraPoint[];
		note: string;
	};
	stack: {
		kicker: string;
		title: string;
		intro: string;
		groups: StackGroup[];
	};
	contact: {
		kicker: string;
		title: string;
		body: string;
		email: string;
		github: string;
		cv: string;
	};
	footer: { note: string; meta: string };
}

export const CV_PATH = '/Thirdbridge-Developpeur-Fullstack-Brandon-Dam.pdf';
export const GITHUB_URL = 'https://github.com/MyWaterBottle';
export const EMAIL = 'brandon.dam@hotmail.com';

const fr: Copy = {
	meta: {
		title: 'Brandon Dam — Développeur Full Stack · Montréal',
		description:
			'Développeur full stack à Montréal : TypeScript, React, Next.js, Node.js, PostgreSQL. Développement assisté par IA avec garde-fous vérifiables, et infrastructure Linux/Docker auto-hébergée.'
	},
	nav: {
		links: [
			{ label: 'IA & Agents', href: '#ia' },
			{ label: 'Projets', href: '#projets' },
			{ label: 'Infra', href: '#infra' },
			{ label: 'Contact', href: '#contact' }
		],
		cv: 'CV (PDF)'
	},
	hero: {
		location: 'Montréal, QC · Français / English',
		name: 'Brandon Dam',
		role: 'Développeur Full Stack · Montréal, QC',
		positioning:
			"Je construis des applications web en TypeScript, React, Next.js, Node.js et PostgreSQL — et je travaille chaque jour avec des agents de programmation que j'encadre par des permissions explicites, des tests et une revue automatisée. À côté du code : de l'infrastructure Linux et Docker que je peux reconstruire à partir de ma propre documentation.",
		pills: [
			{ label: 'Télécharger le CV (PDF)', href: CV_PATH },
			{ label: 'GitHub · MyWaterBottle', href: GITHUB_URL },
			{ label: EMAIL, href: `mailto:${EMAIL}` }
		]
	},
	ai: {
		kicker: '01 — Le différenciateur',
		title: 'Comment je travaille avec l’IA',
		intro:
			"Pas de démo, pas de promesse : des garde-fous qui laissent une trace. Tout ce qui suit est dans le dépôt public d'OwnCycle, vérifiable fichier par fichier.",
		cards: [
			{
				tag: 'AGENTS',
				title: 'Sous-agents à permissions explicites',
				body:
					"Quatre agents scopés — lecture, écriture, tests, sécurité — chacun avec un bloc de permissions allow/deny écrit à la main. Déléguer est un contrat, pas une confiance implicite."
			},
			{
				tag: 'CI',
				title: 'Revue de sécurité PR automatisée en CI',
				body:
					"Un reviewer LLM tourne dans GitHub Actions avec deux codes de sortie distincts : 2 = constat bloquant, 1 = l'outil n'a pas pu tourner. Le script du reviewer est extrait de la base de confiance, donc une PR venue d'un fork ne peut pas exécuter le sien avec la clé API."
			},
			{
				tag: 'TRACE',
				title: 'Journal de défauts IA datés',
				body:
					'18 erreurs réelles consignées dans docs/ai-log.md, chacune avec la façon dont elle a été captée et la règle ajoutée ensuite — d’une KEK toute-zéro acceptée depuis .env.example à une regex e-mail quadratique à 387 ms sur 16 Ko.'
			},
			{
				tag: 'ADR',
				title: '21 ADRs & boucles de validation',
				body:
					"21 décisions d'architecture écrites, dont une fonctionnalité livrée puis annulée avec son raisonnement. Règle de clôture : une tâche n'est cochée que si elle passe sur les tests d'intégration PostgreSQL et que je peux l'expliquer sans aide."
			}
		]
	},
	projects: {
		kicker: '02 — Travaux livrés',
		title: 'Trois projets, trois niveaux de preuve',
		intro:
			'Un produit en production avec du code public, une étude de cas outillée, et une livraison d’équipe.',
		items: [
			{
				id: 'owncycle',
				badge: 'En production · code public',
				name: 'OwnCycle',
				subtitle: 'Suivi de cycle axé sur la vie privée, avec partage partenaire optionnel et révocable.',
				summary:
					'Application complète, du schéma de base de données au déploiement : 139 commits, 25 PR fusionnées, 10 migrations Prisma, 70 fichiers de tests, 21 ADRs.',
				stack: [
					'Next.js 16',
					'React 19',
					'TypeScript',
					'Prisma',
					'PostgreSQL',
					'Better Auth',
					'Vitest',
					'PWA / Web Push'
				],
				highlights: [
					'Chiffrement enveloppe AES-256-GCM : KEK versionnée → DEK par utilisateur, IV unique, AAD liant utilisateur et période. rotateKek() réenveloppe les DEK sans réécrire une seule ligne de données.',
					'Le chevauchement de périodes est rendu impossible par le moteur, pas par du code applicatif : btree_gist + EXCLUDE USING gist ("userId" WITH =, daterange(...) WITH &&).',
					'Verrou FOR NO KEY UPDATE par propriétaire : un count() + create() dans une transaction laissait encore dépasser le cap. L’acceptation d’invitation est maintenant atomique et un double-accept est impossible.',
					'Journal d’audit chaîné par SHA-256 (sequence + prevHash) : verifyAuditChain() détecte l’édition interne, l’échange de lignes et la suppression au milieu — limites documentées, dont la troncature de queue.',
					'70 fichiers de tests, CI en 9 étapes sur un PostgreSQL 17 éphémère, et la revue de sécurité IA ci-dessus dans le même pipeline.'
				],
				links: [
					{ label: 'owncycle.brandondam.dev', href: 'https://owncycle.brandondam.dev' },
					{ label: 'github.com/MyWaterBottle/owncycle', href: 'https://github.com/MyWaterBottle/owncycle' }
				]
			},
			{
				id: 'capacity',
				badge: 'Étude de cas · dépôt privé',
				name: 'Planificateur de capacité',
				subtitle:
					'Planification de charge par effort, filtrée par compétences — pour l’analyse de capacité opérationnelle, sans donnée confidentielle d’employeur.',
				summary:
					'React + FastAPI. Une règle d’architecture porte tout le reste : les services sont purs, aucune formule métier dans l’UI ni dans les routeurs, aucun SQL hors de la couche données.',
				stack: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'SQLModel', 'Playwright'],
				highlights: [
					'Les compétences sont une barrière dure : l’outil suggère, un humain assigne. Rien dans l’interface ne peut contourner la règle.',
					'364 tests automatisés — 118 backend, 246 frontend — plus un scénario Playwright de bout en bout sur l’assignation.',
					'Livré avec un rapport de découverte de 444 lignes : cartographie de l’état actuel sur six systèmes, analyse d’options, limites de périmètre explicites, et un test de données en lecture seule sur 20 à 50 commandes.',
					'Le rapport se déclare lui-même brouillon de discussion, non approuvé — et liste les affirmations qu’il refuse de faire.'
				],
				links: [{ label: 'Étude de cas sur demande', href: '#contact' }]
			},
			{
				id: 'dwella',
				badge: 'Projet de fin d’études · SOEN-491',
				name: 'Dwella',
				subtitle: 'Livraison en production avec une équipe de 11 personnes, à Concordia.',
				summary:
					'Coordination d’équipe autant que code : planification, cadence, résolution de conflits et communication aux parties prenantes jusqu’à la remise finale.',
				stack: [
					'React',
					'Redux',
					'Node.js',
					'Express',
					'PostgreSQL',
					'Docker Compose',
					'Cypress'
				],
				highlights: [
					'Standards de taille de PR qui ont supprimé les conflits de fusion sur un dépôt partagé par 11 personnes.',
					'Trois environnements Docker Compose et une suite Cypress de bout en bout.',
					'Travail à l’intérieur d’un pipeline CI en 5 étapes écrit par des coéquipiers : je m’y conformais et je révisais les PR, je ne l’ai pas écrit.'
				],
				links: []
			}
		]
	},
	infra: {
		kicker: '03 — Infra & sysadmin',
		title: 'Des machines que d’autres utilisent',
		intro:
			'Un VPS Oracle Cloud ARM64 sous Ubuntu 26.04 et un serveur maison Fedora. Ce n’est pas un bac à sable : douze personnes s’y connectent.',
		quote: '« Une sauvegarde non restaurée est une hypothèse. »',
		points: [
			{
				title: 'Multi-tenant Docker + Pelican/Wings',
				body:
					'Quatre serveurs de jeu, douze utilisateurs, un panel web. Limites par conteneur via cgroups : quota CPU, mémoire avec surcoût du panel, disque, swap à zéro, OOM killer actif.'
			},
			{
				title: 'Zéro port d’administration public',
				body:
					'Le pare-feu cloud n’ouvre que les ports de jeu. L’administration passe par Tailscale Serve et des certificats TLS émis par tailscale cert, renouvelés par un timer systemd — la commande n’a pas de démon.'
			},
			{
				title: 'systemd écrit à la main',
				body:
					'Units et timers écrits pour ce boîtier : démarrage des serveurs au boot, renouvellement de certificat, sauvegardes planifiées. Un timer, un .service, et le journal comme seule source de vérité.'
			},
			{
				title: 'iptables, DNAT et ce qu’ils cachent',
				body:
					'Comprendre pourquoi un port publié par Docker contourne la chaîne INPUT alors qu’un démon hôte ne le fait pas — puis corriger ça avec une règle persistée en unit systemd, pas une commande tapée dans une session.'
			},
			{
				title: 'Réglage JVM / cgroups, mesuré',
				body:
					'Flags Aikar avec tas dynamique et AlwaysPreTouch retiré : 8,7 Go → 2,12 Go de RSS au repos. C’est ce qui a fait tenir quatre serveurs au lieu de deux. Sous charge réelle : 20,0 TPS à 32 chunks de distance de vue.'
			},
			{
				title: 'Sauvegardes avec restauration testée',
				body:
					'Flush puis tar (save-off → save-all flush → tar → save-on), rétention par serveur, miroir hors machine, et une restauration réellement exécutée. Trois bugs de script trouvés en la testant — dont un tar rc=1 qui supprimait de bonnes archives.'
			},
			{
				title: 'API Wake-on-LAN en HTTPS',
				body:
					'Les magic packets sont de couche 2 et ne traversent pas un tailnet : une requête HTTPS authentifiée (cookie de session ou bearer, limitation de débit, bind tailnet seulement) se traduit par un paquet ether-wake. Réveil depuis S3 en ~3 secondes.'
			}
		],
		note:
			'Pas de dépôt public pour cette partie : ce sont mes machines, pas une démo. Ce que je peux montrer, c’est le raisonnement, les mesures et les post-mortems.'
	},
	stack: {
		kicker: '04 — Stack vérifiée',
		title: 'Ce que j’ai réellement utilisé',
		intro:
			'Rien ici n’est une liste de souhaits. Si une technologie n’est pas dans un dépôt ou sur une machine que je peux montrer, elle n’est pas sur cette page.',
		groups: [
			{ label: 'Langages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML / CSS'] },
			{
				label: 'Frontend',
				items: ['React 19 (hooks)', 'Next.js 16 (App Router)', 'Vite', 'Tailwind CSS', 'Zod']
			},
			{
				label: 'Backend & API',
				items: ['Node.js', 'Express.js', 'FastAPI', 'REST', 'Prisma', 'SQLModel']
			},
			{
				label: 'Données',
				items: [
					'PostgreSQL (contraintes d’exclusion, verrous de ligne, migrations)',
					'SQLite'
				]
			},
			{ label: 'Tests', items: ['Vitest', 'Jest', 'Cypress', 'Playwright', 'Pytest'] },
			{
				label: 'Infra & ops',
				items: [
					'Linux (Ubuntu, Fedora)',
					'Docker & Compose',
					'systemd',
					'iptables',
					'Tailscale',
					'GitHub Actions',
					'Vercel',
					'Cloudflare DNS'
				]
			},
			{
				label: 'IA appliquée',
				items: [
					'OpenCode',
					'Sous-agents à permissions explicites',
					'Revue de code LLM en CI',
					'ADRs'
				]
			},
			{ label: 'Langues parlées', items: ['Français (natif)', 'Anglais (professionnel)'] }
		]
	},
	contact: {
		kicker: '05 — Contact',
		title: 'Prochaine étape',
		body:
			'Le CV en PDF, le code public, et une application live. Si vous voulez me tester sur la partie technique, c’est là que je suis le plus à l’aise.',
		email: EMAIL,
		github: 'GitHub · MyWaterBottle',
		cv: 'Télécharger le CV (PDF)'
	},
	footer: {
		note:
			'Construit avec SvelteKit (rendu statique sur Cloudflare Pages) — pour me salir les mains sur la stack.',
		meta: '© 2026 Brandon Dam · Montréal, QC'
	}
};

const en: Copy = {
	meta: {
		title: 'Brandon Dam — Full Stack Developer · Montréal',
		description:
			'Full stack developer in Montréal: TypeScript, React, Next.js, Node.js, PostgreSQL. AI-assisted development with verifiable guardrails, plus self-hosted Linux/Docker infrastructure.'
	},
	nav: {
		links: [
			{ label: 'AI & Agents', href: '#ia' },
			{ label: 'Work', href: '#projets' },
			{ label: 'Infra', href: '#infra' },
			{ label: 'Contact', href: '#contact' }
		],
		cv: 'CV (PDF)'
	},
	hero: {
		location: 'Montréal, QC · Français / English',
		name: 'Brandon Dam',
		role: 'Full Stack Developer · Montréal, QC',
		positioning:
			'I build web applications in TypeScript, React, Next.js, Node.js and PostgreSQL — and I work daily with programming agents that I constrain with explicit permissions, tests and automated review. Around the code: Linux and Docker infrastructure I can rebuild from my own documentation.',
		pills: [
			{ label: 'Download CV (PDF)', href: CV_PATH },
			{ label: 'GitHub · MyWaterBottle', href: GITHUB_URL },
			{ label: EMAIL, href: `mailto:${EMAIL}` }
		]
	},
	ai: {
		kicker: '01 — The differentiator',
		title: 'How I work with AI',
		intro:
			'No demo, no promises: guardrails that leave a trail. Everything below lives in OwnCycle’s public repository, verifiable file by file.',
		cards: [
			{
				tag: 'AGENTS',
				title: 'Sub-agents with explicit permissions',
				body:
					'Four scoped agents — read, write, tests, security — each with a hand-written allow/deny permission block. Delegation is a contract, not implicit trust.'
			},
			{
				tag: 'CI',
				title: 'Automated PR security review in CI',
				body:
					'An LLM reviewer runs in GitHub Actions with two distinct exit codes: 2 = blocking finding, 1 = the tool could not run. The reviewer script is extracted from the trusted base, so a fork PR cannot run its own copy with the API key.'
			},
			{
				tag: 'TRACE',
				title: 'A dated log of AI defects',
				body:
					'18 real failures recorded in docs/ai-log.md, each with how it was caught and the rule added afterwards — from an all-zero KEK accepted from .env.example to a quadratic email regex at 387 ms on 16 KB.'
			},
			{
				tag: 'ADR',
				title: '21 ADRs and validation loops',
				body:
					'21 written architecture decisions, including a feature shipped and then reverted with its reasoning. Closing rule: a task is only ticked when it passes the PostgreSQL integration tests and I can explain it unaided.'
			}
		]
	},
	projects: {
		kicker: '02 — Shipped work',
		title: 'Three projects, three levels of proof',
		intro: 'A production product with public code, an instrumented case study, and a team delivery.',
		items: [
			{
				id: 'owncycle',
				badge: 'In production · public code',
				name: 'OwnCycle',
				subtitle: 'A privacy-first cycle tracker, with optional and revocable partner sharing.',
				summary:
					'End to end, from database schema to deployment: 139 commits, 25 merged PRs, 10 Prisma migrations, 70 test files, 21 ADRs.',
				stack: [
					'Next.js 16',
					'React 19',
					'TypeScript',
					'Prisma',
					'PostgreSQL',
					'Better Auth',
					'Vitest',
					'PWA / Web Push'
				],
				highlights: [
					'AES-256-GCM envelope encryption: versioned KEK → per-user DEK, unique IV, AAD binding user and period. rotateKek() rewraps DEKs without rewriting a single data row.',
					'Overlapping periods are made impossible by the engine, not by application code: btree_gist + EXCLUDE USING gist ("userId" WITH =, daterange(...) WITH &&).',
					'Per-owner FOR NO KEY UPDATE locking: a count() + create() inside a transaction still let the cap overflow. Invite acceptance is now atomic and a double-accept is impossible.',
					'SHA-256 hash-chained audit log (sequence + prevHash): verifyAuditChain() detects interior edits, row swaps and middle deletions — with documented limits, tail truncation included.',
					'70 test files, a 9-step CI gate on ephemeral PostgreSQL 17, and the AI security review above in the same pipeline.'
				],
				links: [
					{ label: 'owncycle.brandondam.dev', href: 'https://owncycle.brandondam.dev' },
					{ label: 'github.com/MyWaterBottle/owncycle', href: 'https://github.com/MyWaterBottle/owncycle' }
				]
			},
			{
				id: 'capacity',
				badge: 'Case study · private repo',
				name: 'Capacity Planner',
				subtitle:
					'Effort-based, skill-gated workload planning for operational capacity analysis — no confidential employer data.',
				summary:
					'React + FastAPI. One architecture rule carries the rest: services are pure, no business math in the UI or the routers, no SQL outside the data layer.',
				stack: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'SQLModel', 'Playwright'],
				highlights: [
					'Skills are a hard gate: the tool suggests, a human assigns. Nothing in the interface can route around the rule.',
					'364 automated tests — 118 backend, 246 frontend — plus an end-to-end Playwright scenario on assignment.',
					'Shipped alongside a 444-line discovery report: current-state map across six systems, options analysis, explicit scope limits, and a read-only data test on 20–50 orders.',
					'The report calls itself a draft for discussion, not approved — and lists the claims it refuses to make.'
				],
				links: [{ label: 'Case study on request', href: '#contact' }]
			},
			{
				id: 'dwella',
				badge: 'Capstone · SOEN-491',
				name: 'Dwella',
				subtitle: 'Production release with an 11-person team, at Concordia.',
				summary:
					'Team coordination as much as code: planning, cadence, conflict resolution and stakeholder communication through to the final handover.',
				stack: [
					'React',
					'Redux',
					'Node.js',
					'Express',
					'PostgreSQL',
					'Docker Compose',
					'Cypress'
				],
				highlights: [
					'PR sizing standards that removed merge conflicts on a repository shared by 11 people.',
					'Three Docker Compose environments and an end-to-end Cypress suite.',
					'Worked inside a 5-step CI pipeline written by teammates: I conformed to it and reviewed PRs, I did not write it.'
				],
				links: []
			}
		]
	},
	infra: {
		kicker: '03 — Infra & sysadmin',
		title: 'Machines other people rely on',
		intro:
			'An Oracle Cloud ARM64 VPS on Ubuntu 26.04 and a Fedora home server. Not a sandbox: twelve people connect to it.',
		quote: '“A backup that has not been restored is a hypothesis.”',
		points: [
			{
				title: 'Multi-tenant Docker + Pelican/Wings',
				body:
					'Four game servers, twelve users, one web panel. Per-container limits via cgroups: CPU quota, memory plus panel overhead, disk, zero swap, OOM killer active.'
			},
			{
				title: 'Zero public admin ports',
				body:
					'The cloud firewall opens game ports only. Administration goes through Tailscale Serve and TLS certificates issued by tailscale cert, renewed by a systemd timer because the command has no daemon.'
			},
			{
				title: 'Hand-written systemd',
				body:
					'Units and timers written for this box: server start at boot, certificate renewal, scheduled backups. One timer, one .service, and the journal as the only source of truth.'
			},
			{
				title: 'iptables, DNAT, and what they hide',
				body:
					'Understanding why a Docker-published port bypasses the INPUT chain while a host daemon does not — then fixing it with a rule persisted in a systemd unit, not a command typed into a session.'
			},
			{
				title: 'JVM / cgroup tuning, measured',
				body:
					'Aikar flags with a dynamic heap and AlwaysPreTouch dropped: 8.7 GB → 2.12 GB idle RSS. That is what made four servers fit instead of two. Under real load: 20.0 TPS at 32-chunk view distance.'
			},
			{
				title: 'Backups with a tested restore',
				body:
					'Flush then tar (save-off → save-all flush → tar → save-on), per-server retention, off-box mirror, and a restore actually executed. Three script bugs found by testing it — including a tar rc=1 that was deleting good archives.'
			},
			{
				title: 'HTTPS Layer-2 Wake-on-LAN API',
				body:
					'Magic packets are layer 2 and do not cross a tailnet: one authenticated HTTPS request (session cookie or bearer, rate limited, tailnet-only bind) becomes one ether-wake packet. Wake from S3 in ~3 seconds.'
			}
		],
		note:
			'No public repository for this part: these are my machines, not a demo. What I can show is the reasoning, the measurements and the post-mortems.'
	},
	stack: {
		kicker: '04 — Verified stack',
		title: 'What I have actually used',
		intro:
			'Nothing here is a wish list. If a technology is not in a repository or on a machine I can show you, it is not on this page.',
		groups: [
			{ label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML / CSS'] },
			{
				label: 'Frontend',
				items: ['React 19 (hooks)', 'Next.js 16 (App Router)', 'Vite', 'Tailwind CSS', 'Zod']
			},
			{
				label: 'Backend & API',
				items: ['Node.js', 'Express.js', 'FastAPI', 'REST', 'Prisma', 'SQLModel']
			},
			{
				label: 'Data',
				items: ['PostgreSQL (exclusion constraints, row locks, migrations)', 'SQLite']
			},
			{ label: 'Testing', items: ['Vitest', 'Jest', 'Cypress', 'Playwright', 'Pytest'] },
			{
				label: 'Infra & ops',
				items: [
					'Linux (Ubuntu, Fedora)',
					'Docker & Compose',
					'systemd',
					'iptables',
					'Tailscale',
					'GitHub Actions',
					'Vercel',
					'Cloudflare DNS'
				]
			},
			{
				label: 'Applied AI',
				items: [
					'OpenCode',
					'Sub-agents with explicit permissions',
					'LLM code review in CI',
					'ADRs'
				]
			},
			{ label: 'Spoken languages', items: ['French (native)', 'English (professional)'] }
		]
	},
	contact: {
		kicker: '05 — Contact',
		title: 'Next step',
		body:
			'The PDF CV, the public code, and a live application. If you want to test me on the technical side, that is where I am most comfortable.',
		email: EMAIL,
		github: 'GitHub · MyWaterBottle',
		cv: 'Download the CV (PDF)'
	},
	footer: {
		note:
			'Built with SvelteKit (static on Cloudflare Pages) — to get my hands dirty with the stack.',
		meta: '© 2026 Brandon Dam · Montréal, QC'
	}
};

export const content: Record<Lang, Copy> = { fr, en };
