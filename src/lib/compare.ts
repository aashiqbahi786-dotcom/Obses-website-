/** Comparison criteria (grouped) and Jiniax's own column. Competitor cells live in src/content/compare.yaml. */
export type CellValue = 'yes' | 'partial' | 'integration' | 'no' | 'coming-soon' | 'unknown';

export const groups = [
  { id: 'build', label: 'What you can build' },
  { id: 'intelligence', label: 'AI editing intelligence' },
  { id: 'publish', label: 'Publish, SEO and backend' },
  { id: 'grow', label: 'Launch and grow' },
  { id: 'ownership', label: 'Ownership and cost' },
] as const;

export type GroupId = (typeof groups)[number]['id'];

/** `what` = what we evaluated (shown under the row label). */
export const criteria = [
  { id: 'websites', group: 'build', label: 'Website building', what: 'Create a website from a plain-language description.' },
  { id: 'web-apps', group: 'build', label: 'Web applications', what: 'Generate an interactive, full web app.' },
  { id: '3d-websites', group: 'build', label: 'Animated websites', what: 'Scroll-driven animation and 3D scenes.' },
  { id: 'android', group: 'build', label: 'Android applications', what: 'Native or supported mobile output for Android.' },
  { id: 'agents', group: 'build', label: 'AI Agent Builder', what: 'Create AI agents (support, automation, assistants).' },
  { id: 'agent-templates', group: 'build', label: 'AI Agent Templates', what: 'Ready-made agent templates to start from.' },
  { id: 'indic-languages', group: 'build', label: 'Hinglish, Hindi and Banglish', what: 'The AI replies in the language and script you write in.' },
  { id: 'smart-editing', group: 'intelligence', label: 'Smart editing', what: 'Context-aware changes that touch only affected files.' },
  { id: 'graph-engine', group: 'intelligence', label: 'Graph Engine', what: 'Relationship-based understanding of files and functions.' },
  { id: 'token-efficiency', group: 'intelligence', label: 'Token efficiency', what: 'Context optimisation so the AI reads only what it needs.' },
  { id: 'cost-estimate', group: 'intelligence', label: 'Cost estimate before every task', what: 'See the Spark cost before the AI starts.' },
  { id: 'live-preview', group: 'publish', label: 'Live preview', what: 'See the product while it is being built.' },
  { id: 'visual-editor', group: 'publish', label: 'Visual editor', what: 'Click on the preview to change text, colours or layout.' },
  { id: 'backend', group: 'publish', label: 'Built-in database and login', what: 'A managed backend without separate setup.' },
  { id: 'custom-domain', group: 'publish', label: 'Custom domain', what: 'Publish on your own domain.' },
  { id: 'seo', group: 'publish', label: 'SEO tools', what: 'Technical SEO and optimisation.' },
  { id: 'search-console', group: 'publish', label: 'Google Search Console', what: 'Integration and workflow inside the builder.' },
  { id: 'security-scan', group: 'publish', label: 'Security scan before publishing', what: 'Checks for leaked keys and phishing-like pages.' },
  { id: 'showcase', group: 'grow', label: 'Product showcase', what: 'Public product discovery.' },
  { id: 'launchpad', group: 'grow', label: 'Product launch', what: 'A launch platform for what you built.' },
  { id: 'idea-review', group: 'grow', label: 'Idea review', what: 'Early idea validation by other creators.' },
  { id: 'mvp-testing', group: 'grow', label: 'MVP testing', what: 'Collect early user feedback.' },
  { id: 'collaboration', group: 'grow', label: 'Collaboration', what: 'Creator, team and founder collaboration.' },
  { id: 'advertising', group: 'grow', label: 'Advertising', what: 'Promote your product to an audience.' },
  { id: 'code-ownership', group: 'ownership', label: 'Code ownership', what: 'Export and portability (zip, GitHub).' },
  { id: 'free-plan', group: 'ownership', label: 'Free plan', what: 'Start without paying.' },
  { id: 'pricing', group: 'ownership', label: 'Pricing', what: 'Public, transparent prices.' },
] as const satisfies readonly { id: string; group: GroupId; label: string; what: string }[];

export type CriterionId = (typeof criteria)[number]['id'];

/** Jiniax column. Founder 2026-11-20: features shown as available (site is pre-launch, noindex). Notes say free vs paid. */
export const jiniaxColumn: Record<CriterionId, { value: CellValue; note?: string }> = {
  websites: { value: 'yes' },
  'web-apps': { value: 'yes', note: 'React web apps' },
  '3d-websites': { value: 'yes', note: 'Cinematic scroll and 3D scenes' },
  android: { value: 'yes', note: 'Phone preview, APK and Google Play; on Pro and Business' },
  agents: { value: 'yes', note: 'Lead capture and Customer support templates' },
  'agent-templates': { value: 'yes', note: 'Support, automation, data, assistant' },
  'indic-languages': { value: 'yes' },
  'smart-editing': { value: 'yes', note: 'Scope Lock, typecheck and build' },
  'graph-engine': { value: 'yes', note: 'Jiniax Graph Engine' },
  'token-efficiency': { value: 'yes', note: 'Graph-based context retrieval and caching' },
  'cost-estimate': { value: 'yes' },
  'live-preview': { value: 'yes' },
  'visual-editor': { value: 'yes' },
  backend: { value: 'yes' },
  'custom-domain': { value: 'yes', note: 'Pro and Business' },
  seo: { value: 'yes', note: 'SEO-friendly generation and analysis' },
  'search-console': { value: 'yes', note: 'One-click connection' },
  'security-scan': { value: 'yes' },
  showcase: { value: 'yes', note: 'Free Launchpad listing' },
  launchpad: { value: 'yes', note: 'Free listing; boost on Pro and Business' },
  'idea-review': { value: 'yes', note: 'On Launchpad' },
  'mvp-testing': { value: 'yes', note: 'Early feedback on Launchpad' },
  collaboration: { value: 'yes', note: 'Creator community on Launchpad' },
  advertising: { value: 'yes', note: 'Spotlight views on Starter, Pro and Business' },
  'code-ownership': { value: 'yes', note: 'Zip and GitHub export; backend transfer' },
  'free-plan': { value: 'yes', note: '5 Sparks a day' },
  pricing: { value: 'yes', note: 'Free; paid plans ₹499–₹4,999 for 30 days' },
};

export const valueLabel: Record<CellValue, string> = {
  yes: 'Available',
  partial: 'Partially supported',
  integration: 'Requires integration',
  no: 'Not supported',
  'coming-soon': 'Planned',
  unknown: 'Not verified',
};

/** Badge style per value (design tokens). */
export const valueTone: Record<CellValue, string> = {
  yes: 'bg-ok-soft text-ok-text',
  partial: 'bg-warn-soft text-warn-text',
  integration: 'bg-warn-soft text-warn-text',
  no: 'bg-surface text-muted',
  'coming-soon': 'bg-surface text-fg-2',
  unknown: 'bg-surface text-muted',
};

/** Date the comparison research was last checked against official pages. */
export const researchChecked = '2026-12-01';
