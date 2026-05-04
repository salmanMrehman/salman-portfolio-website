import projectBerain from './assets/projects/berain.png'
import projectElixirCloud from './assets/projects/elixir-cloud.png'
import projectSmallhaul from './assets/projects/smallhaul.png'
import projectVehicleWallet from './assets/projects/vehiclewallet.png'

export const personal = {
  name: 'Salman Masood',
  title: 'Software Engineer',
  tagline: 'Front-end engineer with Node.js experience — React, TypeScript, and shipping products users rely on.',
  location: 'Islamabad, Pakistan',
  email: 'salmanmasood42@gmail.com',
  phone: '+92 324 5741846',
  linkedIn: 'https://www.linkedin.com/in/salman-masood-2197b0150/',
} as const

export const summary =
  'Experienced Software Engineer skilled in front-end development (React, Redux, SASS) and Node.js. Proficient in JavaScript, PHP, TypeScript, and HTML/CSS. Led delivery for Elixir Technologies and Innovo Technologies across e-commerce, logistics, healthcare, and enterprise CCM on Elixir Cloud. Recognized for a 30% improvement in Elixir Cloud interface responsiveness and a 25% reduction in loading times. Bachelor of Computer Science from COMSATS University Islamabad.'

export const skillGroups = [
  {
    label: 'Languages',
    items: ['JavaScript', 'TypeScript', 'PHP', 'HTML', 'CSS'],
  },
  {
    label: 'Front-end',
    items: ['React', 'Redux', 'Next.js', 'Vue.js', 'SASS', 'jQuery', 'Bootstrap', 'Material UI', 'Elastic UI', 'Ant Design'],
  },
  {
    label: 'Back-end & APIs',
    items: ['Node.js', 'Laravel', 'REST APIs', 'JSON'],
  },
  {
    label: 'Quality & delivery',
    items: ['Jest', 'Git', 'Bitbucket', 'Jira', 'Confluence', 'Yarn', 'npm'],
  },
] as const

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Elixir Technologies',
    location: 'Islamabad, Pakistan',
    start: '2022-11',
    end: null,
    highlights: [
      'Improved Elixir Cloud front-end: ~30% faster interface responsiveness and ~25% quicker loading.',
      'Maintained front-end interfaces, components, and UI systems at scale.',
      'Integrated third-party plugins and libraries using React, Node.js, TypeScript, and Next.js.',
      'Aligned data models with UI for consistent, efficient feature delivery.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Innovo Technologies',
    location: 'Islamabad, Pakistan',
    start: '2018-10',
    end: '2022-11',
    highlights: [
      'Built a logistics platform that improved departmental communication and reduced paperwork by ~75%.',
      'Delivered an e-commerce application that contributed to ~20% sales growth and stronger user satisfaction.',
      'Implemented customer flows including distance calculations and estimates.',
      'Owned backend features: customer wallet, promocode validation, promotions, Google Maps, and ERP integrations.',
    ],
  },
] as const

export const projects = [
  {
    name: 'Elixir Cloud',
    company: 'Elixir Technologies',
    url: 'https://elixir.com/product/elixir-cloud',
    image: projectElixirCloud,
    imageAlt: 'Screenshot of the Elixir Cloud product page on elixir.com',
    description:
      'Cloud-native customer communications management (CCM) for regulated industries — unified data through delivery. I contribute to the Elixir Cloud web experience, performance, and UI engineering.',
    tech: ['React', 'TypeScript', 'Node.js', 'Next.js', 'Redux', 'SASS'],
  },
  {
    name: 'Vehicle Wallet',
    company: 'Innovo Technologies',
    url: 'https://vehiclewallet.sa/',
    image: projectVehicleWallet,
    imageAlt: 'Screenshot of the Vehicle Wallet web application homepage',
    description:
      'Digital platform to manage and govern refuelling transactions for the logistics sector, with end-to-end transparency for refuelling operations.',
    tech: ['React', 'Node.js', 'JavaScript', 'React Bootstrap', 'Google Maps'],
  },
  {
    name: 'Small Haul',
    company: 'Innovo Technologies',
    url: 'https://www.smallhaul.com/',
    image: projectSmallhaul,
    imageAlt: 'Screenshot of the Small Haul logistics website',
    description:
      'Logistics web portal for managing customer move requests: processing requests, calculating distance, sending estimates, and crew dashboard UIs.',
    tech: ['Vue.js', 'Laravel', 'Typeform', 'Vue Bootstrap'],
  },
  {
    name: 'Berain Water',
    company: 'Innovo Technologies',
    url: 'https://berain.com.sa/',
    image: projectBerain,
    imageAlt: 'Screenshot of the Berain Water e-commerce storefront',
    description:
      'E-commerce features including customer wallet management, promocode validation, promotions, Google Maps, and ERP integrations.',
    tech: ['Vue.js', 'Laravel', 'PHP'],
  },
] as const

export const education = {
  school: 'COMSATS University Islamabad',
  degree: 'Bachelor of Computer Science',
  start: '2014-09',
  end: '2018-01',
  focus: ['Computer Programming', 'Databases', 'Software Engineering', 'Artificial Intelligence', 'Web Engineering'],
} as const

export const honors = [
  'Star Performer for Elixir Cloud release (Elixir Technologies)',
  'Employee of the Month (Innovo Technologies)',
  'POF merit-based scholarship — top 10% SGPA, 7th semester (COMSATS)',
] as const

export function formatRange(start: string, end: string | null) {
  const s = new Date(start + '-01')
  const formatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
  const startLabel = formatter.format(s)
  if (!end) return `${startLabel} — Present`
  const e = new Date(end + '-01')
  return `${startLabel} — ${formatter.format(e)}`
}
