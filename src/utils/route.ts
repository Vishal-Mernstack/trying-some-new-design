export const aliases: Record<string, string> = {
  '/courses/product-management-launchpad': '/programs/product-management',
  '/courses/backend-engineering-launchpad': '/programs/software-engineering',
  '/courses/generative-ai-launchpad': '/programs/applied-ai',
  '/resume/builder': '/resources/resume-builder',
  '/resume/review': '/resources/resume-review',
  '/linkedin-review': '/resources/linkedin-review',
  '/project-showcase': '/resources/projects',
  '/upskill-for-free': '/resources/free-learning',
  '/jobs': '/resources/jobs',
  '/about-us': '/about',
  '/contact-us': '/contact',
  '/reviews': '/community',
  '/terms-conditions': '/terms',
  '/privacy-policy': '/privacy',
  '/refund-policy': '/refunds',
  '/blog': '/resources/blog',
}

export function resolvePath(path: string) {
  const clean = path.replace(/\/+$/, '') || '/'
  return aliases[clean] ?? clean
}
