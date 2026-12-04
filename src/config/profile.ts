export const siteUrl = new URL(process.env.SITE_URL || 'http://localhost:3000')
siteUrl.pathname = siteUrl.pathname.replace(/\/+$/, '') + '/'

export function siteAddress(path: string) {
  return new URL(path.replace(/^\//, ''), siteUrl).href
}

const resumePath = process.env.RESUME_PATH
const resume = resumePath?.startsWith('/') && !resumePath.startsWith('//')
  ? siteUrl.pathname.slice(0, -1) + resumePath
  : resumePath || undefined

export const profile = {
  name: 'Adil Khan',
  initials: 'AK',
  title: 'Senior Full-Stack Engineer',
  role: 'Senior Software Engineer / SDE-3',
  location: 'Delhi NCR, India',
  email: 'khanadil1195@gmail.com',
  linkedin: 'https://www.linkedin.com/in/khan-adil/',
  github: 'https://github.com/khanadil541',
  availability: 'Open to new opportunities',
  resume,
  description: 'Senior Full-Stack Engineer with 7+ years of experience in product engineering, scalable software systems, frontend architecture, backend services, and applied AI.',
}

export const impact = [
  { value: 7, suffix: '+', label: 'Years of experience', detail: 'Building production software' },
  { value: 2, suffix: '', label: 'Product companies', detail: 'Commerce and customer engagement' },
  { value: 1, suffix: 'M+', label: 'Products supported', detail: 'AI assistant retrieval catalog' },
  { value: 7, prefix: '5–', suffix: ' ms', label: 'Event-processing fast path', detail: 'Zero database queries for complete events' },
]

export const experience = [
  { company: 'Nitro Commerce', role: 'SDE-3', location: 'Gurugram, India', start: 'November 2023', end: 'December 2026', datesReviewed: false,
    detail: 'Full-stack product engineering across e-commerce integrations, marketing automation, applied AI and event-driven systems. Contributed to architecture discussions, performance optimization and mentoring.' },
  { company: 'Wigzo — A Shiprocket Company', role: 'Software Engineer', location: 'New Delhi, India', start: 'September 2019', end: 'November 2023', datesReviewed: false,
    detail: 'Built customer engagement features across visual workflow tooling, notification services and e-commerce integrations. Contributed to the migration from AngularJS to React and developed reusable components.' },
]

export const education = { degree: 'Bachelor of Computer Applications', school: 'Jamia Millia Islamia', years: '2014–2017' }
