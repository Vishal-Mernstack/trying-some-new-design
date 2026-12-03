export type Program = {
  slug: string; title: string; tagline: string; description: string; duration: string;
  level: string; accent: string; icon: string; outcomes: string[]; modules: string[]; project: string;
}

export const programs: Program[] = [
  { slug: 'product-management', title: 'Product Management', tagline: 'From insight to impact', description: 'Find customer problems, validate opportunities and shape AI-assisted products through practical discovery, strategy and execution.', duration: '12 weeks', level: 'Career switchers & PMs', accent: 'mint', icon: 'PM', outcomes: ['Conduct user research and validate opportunities', 'Define product metrics and prioritise a roadmap', 'Prototype and communicate a product strategy'], modules: ['Discovery & customer research', 'Market positioning & strategy', 'AI-assisted prototyping', 'Product analytics & experimentation', 'Roadmap and stakeholder alignment'], project: 'Design and validate a product concept, including a prototype, measurement plan and launch narrative.' },
  { slug: 'software-engineering', title: 'Software Engineering', tagline: 'Build systems that last', description: 'Practice modern full-stack engineering, system design, testing and AI-powered developer workflows in real project scenarios.', duration: '16 weeks', level: 'Aspiring & junior developers', accent: 'peach', icon: 'SE', outcomes: ['Build reliable full-stack applications', 'Design and document service interfaces', 'Test, secure and deploy an application'], modules: ['Programming and problem solving', 'Frontend applications', 'APIs & databases', 'System design and testing', 'AI-assisted development & deployment'], project: 'Ship a full-stack application with authentication, an API, automated tests and deployment documentation.' },
  { slug: 'applied-ai', title: 'Applied Generative AI', tagline: 'Make AI useful', description: 'Design effective AI workflows, explore retrieval and agents, and create an AI-enabled product with measurable outcomes.', duration: '8 weeks', level: 'Builders & operators', accent: 'lavender', icon: 'AI', outcomes: ['Evaluate AI models and prompt workflows', 'Build retrieval-augmented applications', 'Measure quality, safety and product value'], modules: ['LLM foundations and evaluation', 'Prompt design and structured outputs', 'Retrieval and knowledge systems', 'Agent workflows & guardrails', 'AI product delivery'], project: 'Build a working AI assistant around a clearly defined problem and evaluate its performance.' },
]

export const events = [
  { slug: 'build-lab', day: '01', type: 'Workshop', title: 'From idea to prototype', description: 'A practical session on framing and testing a product idea.', format: 'Online · 90 min', icon: '↗' },
  { slug: 'system-design', day: '02', type: 'Tech session', title: 'System design in practice', description: 'Explore trade-offs in architecture, data and reliability.', format: 'Online · 60 min', icon: '⌘' },
  { slug: 'ai-workflows', day: '03', type: 'Build sprint', title: 'Useful AI workflows', description: 'Design a repeatable AI workflow and evaluate your results.', format: 'Online · 120 min', icon: '✳' },
]

export const resources = [
  { slug: 'jobs', title: 'Career opportunities', description: 'Plan a focused job search with curated role categories and preparation steps.', label: 'Career' },
  { slug: 'resume-builder', title: 'Resume builder', description: 'Prepare a clean, downloadable plain-text resume draft.', label: 'Tool' },
  { slug: 'resume-review', title: 'Resume checklist', description: 'Review the fundamentals of a clear, role-specific resume.', label: 'Tool' },
  { slug: 'linkedin-review', title: 'Profile checklist', description: 'Strengthen your professional headline, experience and portfolio.', label: 'Tool' },
  { slug: 'projects', title: 'Project studio', description: 'Explore practical project briefs and build a portfolio.', label: 'Practice' },
  { slug: 'events', title: 'Community events', description: 'Discover sample workshops and guided build sessions.', label: 'Community' },
  { slug: 'free-learning', title: 'Free learning', description: 'Explore a starter learning path for each discipline.', label: 'Learning' },
  { slug: 'blog', title: 'Field notes', description: 'Practical ideas for learning, building and growing in tech.', label: 'Reading' },
]

export const articles = [
  { title: 'Start with the problem, not the tool', category: 'Product thinking', time: '4 min read', text: 'Write a clear problem statement. Talk to the people experiencing it. Define what a useful outcome would look like before choosing technology. Then test the smallest possible solution.' },
  { title: 'A simple blueprint for better AI workflows', category: 'Applied AI', time: '5 min read', text: 'Start with a repeatable task, identify inputs and expected outputs, create examples, and evaluate the results against a small test set. Add guardrails and keep human review where needed.' },
  { title: 'Build a portfolio that explains your decisions', category: 'Engineering', time: '3 min read', text: 'Describe your project goal, the constraints you faced, and the trade-offs you made. Include a working demo, test evidence and what you would improve next.' },
]
export const faqs = [
  ['Who are the programs designed for?', 'The sample learning paths are designed for career switchers, early-career professionals and builders looking for structured project practice.'],
  ['Do I need prior experience?', 'The product and AI tracks are approachable for beginners. The engineering track benefits from basic programming knowledge.'],
  ['How is learning structured?', 'Each track combines guided lessons, applied exercises, feedback and a substantial portfolio project.'],
  ['Can I study alongside work?', 'The suggested cohort format is designed around flexible preparation and scheduled practice. Actual schedules would be confirmed before enrollment.'],
  ['Can I apply through this website?', 'Yes, you can try the application form. This demo saves your submission on your device only; no application is sent to a server.'],
]
