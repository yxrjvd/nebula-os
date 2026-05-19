/**
 * NEBULA OS - CONTENT CONFIG
 *
 * Edit this file to customize all copy, links, and data across the site.
 * Everything from navigation, hero text, features, testimonials lives here.
 */

export const SITE = {
  name: 'Nebula OS',
  tagline: 'AI agents that finish the job',
  url: 'https://nebula-os.com',
  email: 'hello@nebula-os.com',
};

export const NAV_LINKS = [
  { label: 'Product', href: '/product' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Changelog', href: '/changelog' },
];

export const HERO = {
  eyebrow: 'Now in private beta',
  headline: 'AI agents that\nactually finish\nthe job.',
  subhead: 'Nebula gives your team autonomous AI workers that plan, execute, and ship. No prompts. No babysitting.',
  primaryCta: { label: 'Start free trial', href: '#' },
  secondaryCta: { label: 'Watch 90s demo', href: '#' },
};

export const STATS = [
  { value: '2.3M', label: 'Tasks completed' },
  { value: '47%', label: 'Time saved per workflow' },
  { value: '99.97%', label: 'Uptime' },
  { value: '14K+', label: 'Teams onboard' },
];

export const FEATURES = [
  {
    title: 'Multi-agent orchestration',
    description: 'Spin up swarms of specialized agents that hand work to each other. Plan, execute, verify, ship.',
    size: 'large',
    icon: 'network',
  },
  {
    title: 'Built on Claude, GPT, and Llama',
    description: 'Switch models per task. Pay for what you use.',
    size: 'wide',
    icon: 'cpu',
  },
  {
    title: 'Memory that learns',
    description: 'Persistent context across sessions.',
    size: 'square',
    icon: 'brain',
  },
  {
    title: '100+ integrations',
    description: 'Connect to every tool you already use.',
    size: 'square',
    icon: 'plug',
  },
  {
    title: 'Enterprise security',
    description: 'SOC 2 Type II, HIPAA, GDPR. Built for regulated industries from day one.',
    size: 'wide',
    icon: 'shield',
  },
  {
    title: 'Real-time observability',
    description: 'Watch every agent step in production.',
    size: 'square',
    icon: 'eye',
  },
];

export const USE_CASES = [
  { title: 'Sales automation', description: 'Agents that qualify leads and book meetings while you sleep.', category: 'Revenue' },
  { title: 'Customer support', description: 'Resolve 80% of tickets without a human in the loop.', category: 'Support' },
  { title: 'Data research', description: 'Deep dives, briefings, and reports on demand.', category: 'Research' },
  { title: 'Code review', description: 'Catch bugs, suggest improvements, draft PRs.', category: 'Engineering' },
  { title: 'Content operations', description: 'Write, edit, publish, distribute. End to end.', category: 'Marketing' },
  { title: 'Recruiting', description: 'Source candidates, screen resumes, draft outreach.', category: 'People' },
];

export const TESTIMONIALS = [
  {
    quote: 'We replaced an entire ops team with three Nebula agents. I keep waiting for it to break. It doesn\'t.',
    name: 'Anya Petrov',
    role: 'Head of Operations',
    company: 'Linear',
    avatar: '/images/testimonials/anya.jpg',
  },
  {
    quote: 'Nebula does in 4 minutes what used to take my analyst 4 hours. The ROI hit positive in week one.',
    name: 'Marcus Chen',
    role: 'VP Engineering',
    company: 'Ramp',
    avatar: '/images/testimonials/marcus.jpg',
  },
  {
    quote: 'This is the first AI tool that actually feels like a teammate, not a toy.',
    name: 'Priya Shankar',
    role: 'CTO',
    company: 'Vercel',
    avatar: '/images/testimonials/priya.jpg',
  },
  {
    quote: 'We deployed 12 agents in 3 weeks. Our support backlog dropped 73%.',
    name: 'David Okonkwo',
    role: 'Head of Support',
    company: 'Notion',
    avatar: '/images/testimonials/david.jpg',
  },
  {
    quote: 'The observability is what sold us. We can see exactly what every agent is doing.',
    name: 'Sara Lindqvist',
    role: 'Director of AI',
    company: 'Stripe',
    avatar: '/images/testimonials/sara.jpg',
  },
];

export const COMPANIES = [
  'Linear', 'Vercel', 'Stripe', 'Notion', 'Ramp', 'Anthropic', 'Figma', 'Loom',
];

export const PRICING = [
  {
    name: 'Starter',
    price: 49,
    description: 'For solo builders and small teams testing the waters.',
    features: [
      '3 active agents',
      '10K agent runs per month',
      'Email support',
      'Basic integrations',
      'Standard memory',
    ],
    cta: 'Start free trial',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 149,
    description: 'For growing teams shipping real workflows.',
    features: [
      'Unlimited agents',
      '100K agent runs per month',
      'Priority support',
      'All integrations',
      'Advanced memory and RAG',
      'Custom model routing',
      'Team workspaces',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: null,
    description: 'For organizations running mission-critical AI ops.',
    features: [
      'Unlimited everything',
      'Dedicated support engineer',
      'SOC 2 and HIPAA compliance',
      'Custom integrations',
      'On-prem deployment option',
      'SLA guarantees',
      'Volume pricing',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export const FAQ = [
  {
    question: 'What is an AI agent and how is it different from a chatbot?',
    answer: 'A chatbot answers questions. An agent completes multi-step tasks autonomously. Nebula agents plan, take actions across your tools, verify results, and report back. You give the goal, the agent figures out the steps.',
  },
  {
    question: 'Which AI models does Nebula support?',
    answer: 'Claude, GPT-4 family, Llama, Gemini, and any model with an OpenAI-compatible API. You can route different tasks to different models based on cost, speed, or capability.',
  },
  {
    question: 'How does pricing work?',
    answer: 'Plans are billed monthly with a generous run quota. You only pay for completed agent runs, not failed attempts. No surprises, no usage cliffs.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes. SOC 2 Type II certified. HIPAA-eligible on enterprise plans. Your data never trains foundation models. Full audit logs of every agent action.',
  },
  {
    question: 'Can I self-host Nebula?',
    answer: 'Yes, on the Enterprise plan. We support on-prem and air-gapped deployments for regulated industries.',
  },
  {
    question: 'How long until I can ship my first agent?',
    answer: 'Most teams ship their first production agent within 48 hours of signup. Our quickstart templates cover the 12 most common workflows.',
  },
];

export const FOOTER_LINKS = {
  product: [
    { label: 'Features', href: '/product' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Integrations', href: '#' },
    { label: 'API docs', href: '#' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Documentation', href: '#' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Community', href: '#' },
    { label: 'Status', href: '#' },
  ],
  legal: [
    { label: 'Terms', href: '/terms' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Security', href: '#' },
  ],
};

export const SOCIAL_LINKS = [
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
];

export const BLOG_POSTS = [
  {
    slug: 'shipping-agents-in-production',
    title: 'How we ship AI agents to production every day',
    excerpt: 'Inside the engineering playbook that turned a research prototype into a platform powering 14,000 teams.',
    category: 'Engineering',
    date: 'Mar 12, 2026',
    readTime: '8 min read',
    cover: '/images/blog/post-1.jpg',
    author: { name: 'Anya Petrov', avatar: '/images/team/anya.jpg' },
  },
  {
    slug: 'multi-agent-orchestration',
    title: 'Multi-agent orchestration is the next frontier',
    excerpt: 'Single agents are interesting. Swarms of specialized agents are transformative. Here is why.',
    category: 'Research',
    date: 'Mar 4, 2026',
    readTime: '12 min read',
    cover: '/images/blog/post-2.jpg',
    author: { name: 'Marcus Chen', avatar: '/images/team/marcus.jpg' },
  },
  {
    slug: 'memory-architecture',
    title: 'The memory architecture behind Nebula agents',
    excerpt: 'A deep dive into how we built persistent context that scales across millions of agent runs.',
    category: 'Engineering',
    date: 'Feb 21, 2026',
    readTime: '15 min read',
    cover: '/images/blog/post-3.jpg',
    author: { name: 'Priya Shankar', avatar: '/images/team/priya.jpg' },
  },
];

export const CHANGELOG = [
  {
    version: 'v2.4.0',
    date: 'Mar 18, 2026',
    title: 'Custom memory schemas',
    items: [
      'Define your own memory schemas per workspace',
      'New RAG sources: Notion, Confluence, Linear',
      'Improved agent recovery on tool failures',
    ],
    type: 'major',
  },
  {
    version: 'v2.3.2',
    date: 'Mar 8, 2026',
    title: 'Performance and reliability',
    items: [
      '40% faster cold start on agent runs',
      'Fixed race condition in parallel tool calls',
      'New retry policies for flaky APIs',
    ],
    type: 'patch',
  },
  {
    version: 'v2.3.0',
    date: 'Feb 24, 2026',
    title: 'Team workspaces',
    items: [
      'Multi-user workspaces with role-based access',
      'Shared agent templates',
      'Workspace-level audit logs',
    ],
    type: 'major',
  },
];
