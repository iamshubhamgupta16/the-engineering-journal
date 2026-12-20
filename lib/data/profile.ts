import type { Certification, Education, Profile, SiteSettings, SocialLink } from '@/lib/types'

// Replace the placeholder email / social URLs with the ones on your resume.
// Drop your photo in /public (e.g. /images/shubham.jpg) and set photoUrl.
// Drop your resume PDF at /public/resume.pdf.
export const profile: Profile = {
  name: 'Shubham Gupta',
  title: 'Senior Software Engineer',
  headline: 'Building Scalable Digital Experiences.',
  tagline: 'Senior Software Engineer | Full Stack Developer',
  summary:
    'I design and develop scalable web and mobile applications, combining modern frontend architecture, robust backend systems and AI-powered development.',
  yearsOfExperience: 7,
  location: 'India',
  email: 'your.email@example.com',
  photoUrl: null,
  resumeUrl: '/resume.pdf',
  availableForOpportunities: true,
  availabilityNote: 'Available for senior engineering roles',
}

export const clients = ['7-Eleven', 'Circle K', 'BP', 'KFC', 'Pizza Hut', 'Amazon', 'Flipkart']

export const focusAreas = [
  'Full Stack Development',
  'Enterprise Application Development',
  'AI-Assisted Development',
  'Web & Mobile Applications',
]

export const education: Education[] = [
  {
    id: 'edu-mba',
    degree: 'MBA / PGDM',
    field: 'Business Analytics',
    institution: 'Jiwaji University',
    location: 'Gwalior',
    year: '2025',
    order: 1,
  },
  {
    id: 'edu-btech',
    degree: 'B.Tech / B.E.',
    field: 'Computer Science and Engineering',
    institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
    location: 'Bhopal',
    year: '2020',
    order: 2,
  },
]

export const certifications: Certification[] = [
  {
    id: 'cert-csi',
    title: 'Research Paper',
    issuer: 'Computer Society of India (CSI)',
    type: 'Research',
    year: null,
    url: null,
  },
]

export const socialLinks: SocialLink[] = [
  {
    id: 'social-linkedin',
    platform: 'LinkedIn',
    label: 'linkedin.com/in/your-handle',
    url: 'https://www.linkedin.com/in/your-handle',
    visible: true,
  },
  {
    id: 'social-github',
    platform: 'GitHub',
    label: 'github.com/your-handle',
    url: 'https://github.com/your-handle',
    visible: true,
  },
]

export const siteSettings: SiteSettings = {
  siteTitle: 'Shubham Gupta — Senior Software Engineer',
  metaDescription:
    'Senior Software Engineer and Full Stack Developer building scalable web and mobile applications.',
  showAvailability: true,
  showContactForm: true,
  showPhone: false,
  accentColor: '#3d6bff',
}
