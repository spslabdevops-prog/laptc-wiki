import { defineConfig } from 'astro/config';
import mermaid from 'astro-mermaid';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://wiki.laptc.cloud',
	integrations: [
		// Must come BEFORE starlight() so mermaid blocks are transformed before Expressive Code
		mermaid({
			theme: 'dark',
			autoTheme: true,
			enableLog: false,
			mermaidConfig: {
				flowchart: {
					curve: 'basis',
				},
			},
		}),
		starlight({
			title: 'LapTC Wiki',
			logo: {
				src: './src/assets/logo.svg',
				alt: 'LapTC Wiki logo',
				replacesTitle: false,
			},
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Tiếng Việt',
					lang: 'vi',
				},
				en: {
					label: 'English',
					lang: 'en',
				},
			},
			components: {
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				LanguageSelect: './src/components/LanguageSelect.astro',
				Hero: './src/components/Hero.astro',
				Footer: './src/components/Footer.astro',
			},
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/custom.css',
			],
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
			},
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'theme-color',
						content: '#0b1120',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:site_name',
						content: 'LapTC Wiki — wiki.laptc.cloud',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:type',
						content: 'website',
					},
				},
			],
			sidebar: [
				{
					label: '00. Bắt đầu',
					translations: { en: '00. Start Here' },
					items: [
						{
							label: 'Lộ trình SysAdmin / DevOps',
							translations: { en: 'SysAdmin / DevOps Roadmap' },
							slug: 'start-here/roadmap',
						},
						{
							label: 'Chuẩn bị môi trường Lab',
							translations: { en: 'Setting Up a Home Lab' },
							slug: 'start-here/lab-setup',
						},
						{
							label: 'Từ điển thuật ngữ',
							translations: { en: 'Core Glossary' },
							slug: 'start-here/glossary',
							badge: { text: 'Mới', variant: 'success' },
						},
					],
				},
				{
					label: '01. Nền tảng Linux',
					translations: { en: '01. Linux Fundamentals' },
					items: [
						{
							label: 'Cấu trúc thư mục & CLI cốt lõi',
							translations: { en: 'Filesystem (FHS) & Core CLI' },
							slug: 'linux/filesystem-and-cli',
						},
						{
							label: 'User, Group & Phân quyền',
							translations: { en: 'Users, Groups & Permissions' },
							slug: 'linux/users-and-permissions',
						},
						{
							label: 'Tiến trình & systemd',
							translations: { en: 'Processes & systemd' },
							slug: 'linux/processes-and-systemd',
						},
					],
				},
				{
					label: '02. Mạng máy tính',
					translations: { en: '02. Networking' },
					items: [
						{
							label: 'Tổng quan Mạng máy tính',
							translations: { en: 'Networking Overview' },
							slug: 'networking',
						},
						{
							label: 'IP, Subnet (CIDR), Port & DNS',
							translations: { en: 'IP, Subnet (CIDR), Ports & DNS' },
							slug: 'networking/ip-subnet-dns',
						},
						{
							label: 'SSH Key, Config & Tường lửa ufw',
							translations: { en: 'SSH Keys, Config & ufw Firewall' },
							slug: 'networking/ssh-and-firewall',
						},
					],
				},
				{
					label: '03. Web Server & Proxy',
					translations: { en: '03. Web Server & Proxy' },
					collapsed: true,
					items: [
						{
							label: 'Tổng quan Web Server & Proxy',
							translations: { en: 'Web Server & Proxy Overview' },
							slug: 'web-server',
						},
						{
							label: 'Nginx, Caddy & HTTPS/TLS',
							translations: { en: 'Nginx, Caddy & HTTPS/TLS' },
							slug: 'web-server/nginx-reverse-proxy-ssl',
						},
					],
				},
				{
					label: '04. Container & Docker',
					translations: { en: '04. Containers & Docker' },
					collapsed: true,
					items: [
						{
							label: 'Tổng quan Container & Docker',
							translations: { en: 'Containers & Docker Overview' },
							slug: 'docker',
						},
						{
							label: 'Docker cơ bản & Dockerfile',
							translations: { en: 'Docker Basics & Multi-stage Dockerfile' },
							slug: 'docker/docker-basics-and-dockerfile',
						},
						{
							label: 'Docker Compose, Volumes & Network',
							translations: { en: 'Docker Compose, Volumes & Networking' },
							slug: 'docker/docker-compose-and-networking',
						},
					],
				},
				{
					label: '05. Git & CI/CD',
					translations: { en: '05. Git & CI/CD' },
					collapsed: true,
					items: [
						{
							label: 'Tổng quan Git & CI/CD',
							translations: { en: 'Git & CI/CD Overview' },
							slug: 'cicd',
						},
						{
							label: 'Git & Pipeline GitHub Actions',
							translations: { en: 'Git & GitHub Actions CI/CD' },
							slug: 'cicd/git-and-github-actions',
						},
					],
				},
				{
					label: '06. Cloud, IaC & Backup',
					translations: { en: '06. Cloud, IaC & Backup' },
					collapsed: true,
					items: [
						{
							label: 'Tổng quan Cloud, IaC & Backup',
							translations: { en: 'Cloud, IaC & Backup Overview' },
							slug: 'cloud-iac',
						},
						{
							label: 'Cloud VPS, IaC & Backup 3-2-1',
							translations: { en: 'Cloud VPS, IaC & 3-2-1 Backups' },
							slug: 'cloud-iac/vps-backup-and-iac',
						},
					],
				},
				{
					label: '07. Giám sát & Xử lý sự cố',
					translations: { en: '07. Monitoring & Troubleshooting' },
					collapsed: true,
					items: [
						{
							label: 'Tổng quan Giám sát & Sự cố',
							translations: { en: 'Monitoring & Troubleshooting Overview' },
							slug: 'observability',
						},
						{
							label: 'Đọc Log & Tư duy Troubleshooting',
							translations: { en: 'Reading Logs & Troubleshooting' },
							slug: 'observability/logs-and-troubleshooting',
						},
					],
				},
				{
					label: '08. Bảo mật cơ bản',
					translations: { en: '08. Security Hygiene' },
					collapsed: true,
					items: [
						{
							label: 'Tổng quan Bảo mật cơ bản',
							translations: { en: 'Security Hygiene Overview' },
							slug: 'security',
						},
						{
							label: 'Checklist 15 phút Hardening VPS',
							translations: { en: '15-Min VPS Hardening Checklist' },
							slug: 'security/server-hardening-basics',
						},
					],
				},
				{
					label: 'Tra cứu & Thực hành',
					translations: { en: 'Cheatsheets & Labs' },
					items: [
						{
							label: 'Tổng hợp Cheatsheets',
							translations: { en: 'All Cheatsheets' },
							slug: 'cheatsheets',
						},
						{
							label: 'Linux CLI, Systemd & Networking',
							translations: { en: 'Cheatsheet: Linux & Networking' },
							slug: 'cheatsheets/linux-and-networking',
						},
						{
							label: 'Docker, Compose, Nginx & Caddy',
							translations: { en: 'Cheatsheet: Docker & Nginx' },
							slug: 'cheatsheets/docker-and-nginx',
						},
						{
							label: 'Tổng hợp Mini-Labs',
							translations: { en: 'All Mini-Labs' },
							slug: 'labs',
						},
						{
							label: 'Lab 01: Web tĩnh Nginx + Docker',
							translations: { en: 'Lab 01: Static Site with Nginx & Docker' },
							slug: 'labs/deploy-static-site-docker',
						},
						{
							label: 'Lab 02: Kiến trúc wiki.laptc.cloud',
							translations: { en: 'Lab 02: wiki.laptc.cloud Architecture' },
							slug: 'labs/case-study-wiki-laptc-cloud',
							badge: { text: 'Case Study', variant: 'tip' },
						},
						{
							label: 'Lab 03: Triển khai templates.laptc.cloud',
							translations: { en: 'Lab 03: Deploying templates.laptc.cloud' },
							slug: 'labs/case-study-templates-laptc-cloud',
							badge: { text: 'Case Study', variant: 'success' },
						},
						{
							label: 'Lab 04: Xử lý 503 PHP-FPM OOM-Kill',
							translations: { en: 'Lab 04: PHP-FPM 503 OOM-Kill' },
							slug: 'labs/case-study-php-fpm-503-oom-kill',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 05: Cứu hộ WordPress 500 & Theme',
							translations: { en: 'Lab 05: WordPress 500 Recovery' },
							slug: 'labs/case-study-wp-config-500-theme-mismatch',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 06: Pháp chứng Node.js & Vite RCE',
							translations: { en: 'Lab 06: Node.js & Vite RCE Forensics' },
							slug: 'labs/case-study-nodejs-vite-dev-rce-lilith-v3',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 07: PHP 500 PDO & 404 BASE_URL',
							translations: { en: 'Lab 07: PHP 500 PDO & 404 BASE_URL' },
							slug: 'labs/case-study-php-pdo-500-baseurl-404',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 08: Apache Default VHost & OOM',
							translations: { en: 'Lab 08: Apache Default VHost & OOM' },
							slug: 'labs/case-study-apache-default-vhost-404-oom',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 09: Rà soát WP, Lỗi PharData & Hardening',
							translations: { en: 'Lab 09: WP Audit, PharData Bug & Hardening' },
							slug: 'labs/case-study-wp-malware-audit-phardata-hardening',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 10: WP Trắng trang & Webshell alzamir.php',
							translations: { en: 'Lab 10: WP Blank Page & alzamir.php Webshell' },
							slug: 'labs/case-study-wp-zero-byte-index-alzamir-webshell',
							badge: { text: 'Incident', variant: 'note' },
						},
						{
							label: 'Lab 11: Observability Prometheus & Grafana',
							translations: { en: 'Lab 11: Observability Prometheus & Grafana' },
							slug: 'labs/case-study-observability-prometheus-grafana',
							badge: { text: 'Case Study', variant: 'tip' },
						},
					],
				},
			],
		}),
	],
});
