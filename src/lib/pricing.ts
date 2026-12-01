/** Plans (USD per month). Single source for /pricing and the home page. */
export interface Plan {
  name: string;
  price: string;
  /** Price in India (₹ per month), set by the founder. Shown only when filled. */
  inr?: string;
  credits: string;
  items: string[];
  highlight?: boolean;
}

export const plans: Plan[] = [
  { name: 'Free', price: '$0', credits: '5 credits a day, up to 30 a month', items: ['Launchpad: showcase, launch, idea review and feedback', 'Free address for published apps', '“Built with Jiniax” badge'] },
  { name: 'Starter', price: '$9', credits: '36 credits a month + 10 bonus', items: ['Ad-free builder', 'Complimentary ad credits'] },
  { name: 'Pro', price: '$19', credits: '76 credits a month + 10 bonus', items: ['Ad-free builder', 'Complimentary ad credits', 'Custom domain'], highlight: true },
  { name: 'Launch', price: '$39', credits: '156 credits a month + 10 bonus', items: ['Everything in Pro', 'Launchpad spotlight, 7 days', 'Android builds'] },
  { name: 'Scale', price: '$59', credits: '236 credits a month + 10 bonus', items: ['Everything in Pro', 'Launchpad spotlight, 14 days', 'Android builds'] },
];
