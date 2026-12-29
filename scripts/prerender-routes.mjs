#!/usr/bin/env node
/**
 * Build-time per-route HTML metadata prerenderer for Evostackr.
 *
 * Ensures every valid SPA route in dist/ has its own static index.html
 * with self-referencing <link rel="canonical">, <title>, <meta name="description">,
 * Open Graph, and Twitter tags so crawlers see accurate metadata before JS hydration.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const BASE_URL = 'https://evostackr.in';
const DEFAULT_IMAGE = `${BASE_URL}/evostackr-logo.png`;
const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, nofollow';

const routes = [
  {
    route: '/services',
    title: 'Services — Software Development & Publishing Support | Evostackr',
    description:
      "Explore Evostackr's software development, digital engineering, and Google Play publishing support services.",
    canonical: `${BASE_URL}/services`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/google-play-closed-testing',
    title: 'Google Play Closed Testing Services — 12 Testers Track | Evostackr',
    description:
      'Evostackr provides dedicated Google Play closed testing support with 12 verified opt-in human testers across 14 consecutive days to meet Play Console publishing standards.',
    canonical: `${BASE_URL}/services/google-play-closed-testing`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/google-play-closed-testing/offer-policy',
    title: 'Closed Testing Offer Policy — 15% First App & 20% Bulk Discount | Evostackr',
    description:
      'Permanent discount policy for Evostackr Google Play closed testing: 15% off your first app (₹1,134.75 INR) or 20% off every app on 5+ bulk orders (₹1,068 INR/app) from the ₹1,335 INR base fee.',
    canonical: `${BASE_URL}/services/google-play-closed-testing/offer-policy`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/custom-website-development',
    title: 'Custom Website Development Services | Evostackr',
    description:
      'Custom websites built in React, TypeScript, and Next.js for sub-second loads, Core Web Vitals, technical SEO, and full source code ownership.',
    canonical: `${BASE_URL}/services/custom-website-development`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/web-application-development',
    title: 'Web Application Development Services | Evostackr',
    description:
      'Full-stack web application development in React 19, TypeScript, Node.js, and PostgreSQL with real-time state, auth, and full source code ownership.',
    canonical: `${BASE_URL}/services/web-application-development`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/saas-platform-development',
    title: 'SaaS Platform Development Services | Evostackr',
    description:
      'Multi-tenant SaaS engineering with tenant isolation, RBAC, subscription billing webhooks, admin dashboards, and full source code ownership.',
    canonical: `${BASE_URL}/services/saas-platform-development`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/business-software-automation',
    title: 'Business Software & Workflow Automation | Evostackr',
    description:
      'Custom business software, workflow automation, scheduled data pipelines, and Android utilities built to eliminate repetitive manual work.',
    canonical: `${BASE_URL}/services/business-software-automation`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/services/api-integrations-custom-engineering',
    title: 'API Integrations & Custom Engineering | Evostackr',
    description:
      'Custom REST and WebSocket API development, webhook verification, payment gateway integrations, and reliable data synchronization.',
    canonical: `${BASE_URL}/services/api-integrations-custom-engineering`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/return-policy',
    title: 'Merchant Return & Refund Policy | Evostackr',
    description:
      'Official merchant return and refund policies for digital software downloads, unencrypted source code packages, and custom software services from Evostackr.',
    canonical: `${BASE_URL}/return-policy`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/terms',
    title: 'Terms of Service | Evostackr',
    description:
      'Terms of Service governing Evostackr (https://evostackr.in), custom software and SaaS engineering, Google Play closed testing coordination, and affiliated portals.',
    canonical: `${BASE_URL}/terms`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | Evostackr',
    description:
      'Privacy Policy explaining how Evostackr (https://evostackr.in) collects, uses, and protects inquiry, portal, and telemetry data.',
    canonical: `${BASE_URL}/privacy`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: INDEX_ROBOTS,
  },
  {
    route: '/admin/seo',
    title: 'Optimization Suite & Search Intelligence | Evostackr',
    description:
      'Evostackr Unified Optimization Suite: Technical SEO, AEO, GEO, SXO, and AI Search Intelligence Architecture.',
    canonical: `${BASE_URL}/admin/seo`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: NOINDEX_ROBOTS,
  },
  {
    route: '/system/seo',
    title: 'Optimization Suite & Search Intelligence | Evostackr',
    description:
      'Evostackr Unified Optimization Suite: Technical SEO, AEO, GEO, SXO, and AI Search Intelligence Architecture.',
    canonical: `${BASE_URL}/system/seo`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: NOINDEX_ROBOTS,
  },
  {
    route: '/optimization',
    title: 'Optimization Suite & Search Intelligence | Evostackr',
    description:
      'Evostackr Unified Optimization Suite: Technical SEO, AEO, GEO, SXO, and AI Search Intelligence Architecture.',
    canonical: `${BASE_URL}/optimization`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    robots: NOINDEX_ROBOTS,
  },
];

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByName(html, name, content) {
  const safe = escapeHtmlAttr(content);
  const regex = new RegExp(`(<meta\\s+name=["']${name}["']\\s+content=["'])[^"']*(["']\\s*/?>)`, 'i');
  return html.replace(regex, `$1${safe}$2`);
}

function replaceMetaByProperty(html, prop, content) {
  const safe = escapeHtmlAttr(content);
  const regex = new RegExp(`(<meta\\s+property=["']${prop}["']\\s+content=["'])[^"']*(["']\\s*/?>)`, 'i');
  return html.replace(regex, `$1${safe}$2`);
}

const baseHtmlPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

for (const item of routes) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(item.title)}</title>`);
  html = html.replace(
    /(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["']\s*\/?>)/i,
    `$1${escapeHtmlAttr(item.canonical)}$2`
  );

  html = replaceMetaByName(html, 'description', item.description);
  html = replaceMetaByName(html, 'robots', item.robots);
  html = replaceMetaByName(html, 'googlebot', item.robots);
  html = replaceMetaByName(html, 'bingbot', item.robots);

  html = replaceMetaByProperty(html, 'og:title', item.title);
  html = replaceMetaByProperty(html, 'og:description', item.description);
  html = replaceMetaByProperty(html, 'og:url', item.canonical);
  html = replaceMetaByProperty(html, 'og:type', item.ogType);
  html = replaceMetaByProperty(html, 'og:image', item.ogImage);
  html = replaceMetaByProperty(html, 'og:image:secure_url', item.ogImage);

  html = replaceMetaByName(html, 'twitter:title', item.title);
  html = replaceMetaByName(html, 'twitter:description', item.description);
  html = replaceMetaByName(html, 'twitter:url', item.canonical);
  html = replaceMetaByName(html, 'twitter:image', item.ogImage);

  const outDir = path.join(DIST_DIR, item.route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
}

console.log(`✓ Prerendered route HTML metadata for ${routes.length} routes in dist/`);
