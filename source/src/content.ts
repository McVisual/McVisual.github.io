// Every fact here comes from Jimmy's current resume (public/assets/Jimmy_Yoon_Resume.pdf),
// plus his public GitHub repos. Keep it that way: no invented employers, titles, dates or results.

const resumeFile = 'assets/Jimmy_Yoon_Resume.pdf'

export const profile = {
  name: 'Jimmy Yoon',
  handle: 'jimmyyoon',
  initials: 'JY',
  email: 'jimmy.yoon21@gmail.com',
  role: 'Lifecycle email production, QA and marketing automation',
  shortRole: 'Lifecycle email & marketing automation',
  summary:
    '7+ years in Salesforce Marketing Cloud with a background in software engineering. Builds lifecycle campaigns from audience selection through deployment, with hands-on experience in SQL segmentation, AMPscript personalization and cross-client testing.',
  resumeHref: (import.meta.env.VITE_RESUME_URL as string | undefined) ?? resumeFile,
  github: 'https://github.com/McVisual',
  linkedin: 'https://www.linkedin.com/in/jimmy-yoon-52953692',
  site: 'https://mcvisual.github.io/',
}

export type Theme = { bg: string; ink: string; accent: string; soft: string }

export type Metric = { value: number; prefix?: string; suffix?: string; label: string }

export type Card = { title: string; text: string; tags?: string[]; href?: string }

export type TabId = 'home' | 'work' | 'projects' | 'skills' | 'contact'

type Base = {
  id: string
  tab: TabId
  chapter: string
  title: string
  caption: string
  tags: string[]
  sound: string
  theme: Theme
  details?: { heading: string; items: string[] }
}

export type Post =
  | (Base & { kind: 'intro' })
  | (Base & { kind: 'stats'; metrics: Metric[] })
  | (Base & { kind: 'job'; company: string; role: string; dates: string; flow: string[]; tools: string[] })
  | (Base & { kind: 'carousel'; cards: Card[] })
  | (Base & { kind: 'skills'; groups: { title: string; items: string[] }[] })
  | (Base & { kind: 'education'; schools: { name: string; what: string; when: string }[] })
  | (Base & { kind: 'contact' })

export const posts: Post[] = [
  {
    kind: 'intro',
    id: 'hello',
    tab: 'home',
    chapter: 'Intro',
    title: "Hi, I'm Jimmy.",
    caption: 'I build lifecycle emails in Salesforce Marketing Cloud, from the audience to the inbox. Swipe up for the full story.',
    tags: ['EmailMarketing', 'MarketingAutomation', 'SFMC'],
    sound: 'original sound · Jimmy Yoon',
    theme: { bg: '#d4ff3a', ink: '#111111', accent: '#ff4d3d', soft: 'rgba(17,17,17,.08)' },
    details: {
      heading: 'About Jimmy',
      items: [
        '7+ years in Salesforce Marketing Cloud with a background in software engineering.',
        'Builds lifecycle campaigns from audience selection through deployment.',
        'Hands-on experience in SQL segmentation, AMPscript personalization and cross-client testing.',
        'Based in Fullerton, CA.',
      ],
    },
  },
  {
    kind: 'stats',
    id: 'highlights',
    tab: 'home',
    chapter: 'Highlights',
    title: 'The quick version',
    caption: 'Marketing Cloud specialist who started as a software engineer. Each of these has a post further down.',
    tags: ['SalesforceMarketingCloud', 'EmailQA', 'SoftwareEngineering'],
    sound: 'greatest hits · Jimmy Yoon',
    theme: { bg: '#2a2aff', ink: '#ffffff', accent: '#d4ff3a', soft: 'rgba(255,255,255,.14)' },
    metrics: [
      { value: 7, suffix: '+ yrs', label: 'in Salesforce Marketing Cloud' },
      { value: 8, label: 'Marketing Cloud tools in daily use' },
      { value: 3, label: 'companies, from web dev to lifecycle email' },
      { value: 10, suffix: '+ yrs', label: 'building for the web, since 2016' },
    ],
  },
  {
    kind: 'job',
    id: 'nationwide',
    tab: 'work',
    chapter: 'Nationwide',
    title: 'Nationwide Pet Insurance',
    company: 'Nationwide Pet Insurance',
    role: 'Digital Marketing Specialist',
    dates: 'Jun 2019 – Present',
    caption: 'POV: an approved design becomes a personalized, tested, journey-ready email that renders on every client.',
    tags: ['JourneyBuilder', 'AMPscript', 'AutomationStudio', 'EmailQA'],
    sound: 'now playing · Jun 2019 – Present',
    theme: { bg: '#d92d27', ink: '#ffffff', accent: '#ffe14d', soft: 'rgba(255,255,255,.16)' },
    flow: ['Build', 'QA', 'Journey', 'Segment', 'Measure', 'Test'],
    tools: ['Content Builder', 'Journey Builder', 'Automation Studio', 'SQL', 'Google Analytics'],
    details: {
      heading: 'What Jimmy does at Nationwide',
      items: [
        'Implements approved creative and copy as responsive HTML and CSS email templates in Content Builder, using AMPscript to personalize content for different audiences.',
        'Handles QA and testing before deployment: checks rendering, links and dynamic content across desktop and mobile email clients, applies accessibility and deliverability checks, and resolves issues with creative, marketing, product and data teams.',
        'Builds and schedules lifecycle and retention campaigns in Journey Builder, using customer behavior, subscriber data, triggered sends and Contact Builder to drive multi-step email journeys.',
        'Builds and maintains audience segments by writing SQL queries in Automation Studio that populate Data Extensions for recurring campaigns.',
        'Tracks and reports campaign performance in Google Analytics and Salesforce Marketing Cloud reporting, and defines audience, engagement, churn and journey-performance metrics with product, data and marketing teams.',
        'Runs A/B and multivariate tests on lifecycle campaigns, analyzes the results and recommends optimization opportunities in targeting, content, send timing and retention.',
      ],
    },
  },
  {
    kind: 'job',
    id: 'jvc-kenwood',
    tab: 'work',
    chapter: 'JVC Kenwood',
    title: 'JVC Kenwood USA Corp.',
    company: 'JVC Kenwood USA Corp.',
    role: 'SaaS Developer',
    dates: 'Oct 2017 – Jan 2019',
    caption: 'Built the APIs and apps behind personalized email campaigns, and kept the data flowing between them.',
    tags: ['React', 'ASPNET', 'SQL', 'Azure', 'RESTAPI'],
    sound: 'throwback · Oct 2017 – Jan 2019',
    theme: { bg: '#ffb21e', ink: '#111111', accent: '#2a2aff', soft: 'rgba(17,17,17,.08)' },
    flow: ['APIs', 'Integrations', 'Apps', 'Data flows'],
    tools: ['React', 'ASP.NET', 'SQL', 'Azure', 'REST APIs'],
    details: {
      heading: 'What Jimmy did at JVC Kenwood',
      items: [
        'Built REST APIs and integrated third-party services to support personalized email campaigns.',
        'Developed marketing and analytics applications using React, ASP.NET, SQL and Azure.',
        'Maintained internal web applications, data flows and reporting logic, keeping customer data, campaign systems and internal dashboards consistent.',
      ],
    },
  },
  {
    kind: 'job',
    id: 'virtual-graffiti',
    tab: 'work',
    chapter: 'Virtual Graffiti',
    title: 'Virtual Graffiti',
    company: 'Virtual Graffiti',
    role: 'Web Developer',
    dates: 'Jun 2016 – Oct 2017',
    caption: 'Where it started: web pages, landing pages and the first email templates, plus automating the boring parts.',
    tags: ['NETCore', 'JavaScript', 'SQLServer', 'LandingPages'],
    sound: 'where it started · Jun 2016 – Oct 2017',
    theme: { bg: '#6b2bd9', ink: '#ffffff', accent: '#4fe3c1', soft: 'rgba(255,255,255,.14)' },
    flow: ['Pages', 'Landing pages', 'Emails', 'Automation'],
    tools: ['.NET Core', 'JavaScript', 'SQL Server'],
    details: {
      heading: 'What Jimmy did at Virtual Graffiti',
      items: [
        'Designed and deployed responsive web pages, landing pages and email templates with .NET Core, JavaScript and SQL Server, working with designers, marketers and business stakeholders.',
        'Automated marketing workflows and integrated analytics tools for campaign reporting.',
      ],
    },
  },
  {
    kind: 'carousel',
    id: 'how-an-email-ships',
    tab: 'projects',
    chapter: 'How it ships',
    title: 'How a lifecycle email ships',
    caption: 'Swipe sideways through the path from approved creative to a tested journey.',
    tags: ['LifecycleEmail', 'EmailQA', 'JourneyBuilder'],
    sound: 'behind the scenes · lifecycle email',
    theme: { bg: '#141414', ink: '#ffffff', accent: '#d4ff3a', soft: 'rgba(255,255,255,.1)' },
    cards: [
      {
        title: 'Build',
        text: 'Approved creative and copy become responsive HTML and CSS templates in Content Builder, with AMPscript personalizing content for each audience.',
        tags: ['HTML/CSS', 'AMPscript'],
      },
      {
        title: 'QA',
        text: 'Rendering, links and dynamic content get checked across desktop and mobile clients, along with accessibility and deliverability.',
        tags: ['Cross-client testing', 'Accessibility'],
      },
      {
        title: 'Segment',
        text: 'SQL queries in Automation Studio fill the Data Extensions that recurring campaigns send to.',
        tags: ['SQL', 'Data Extensions'],
      },
      {
        title: 'Journey',
        text: 'Journey Builder, triggered sends and Contact Builder turn customer behavior into multi-step lifecycle and retention journeys.',
        tags: ['Journey Builder', 'Triggered sends'],
      },
      {
        title: 'Measure and test',
        text: 'Google Analytics and Marketing Cloud reporting track each journey, and A/B and multivariate tests point to better targeting, content and timing.',
        tags: ['A/B testing', 'Google Analytics'],
      },
    ],
  },
  {
    kind: 'carousel',
    id: 'builds',
    tab: 'projects',
    chapter: 'Code builds',
    title: 'Things I built for fun',
    caption: 'Small front-end builds from the software engineering side of my brain. Tap one to open the repo.',
    tags: ['React', 'JavaScript', 'APIs'],
    sound: 'side projects · GitHub',
    theme: { bg: '#1f4bd8', ink: '#ffffff', accent: '#ffb21e', soft: 'rgba(255,255,255,.14)' },
    cards: [
      {
        title: 'Ravenous',
        text: 'A React search interface over restaurant data from an external API, with controlled inputs, result mapping, and sorting.',
        tags: ['React', 'REST API'],
        href: 'https://github.com/McVisual/Ravenous',
      },
      {
        title: 'Weather Card',
        text: 'Location-based weather in a compact card, using browser geolocation and Fahrenheit/Celsius switching.',
        tags: ['JavaScript', 'Geolocation'],
        href: 'https://github.com/McVisual/weather-card',
      },
      {
        title: 'Image Gallery',
        text: 'An interactive gallery with thumbnail state, a main-image view, and a responsive grid.',
        tags: ['HTML/CSS', 'JavaScript'],
        href: 'https://github.com/McVisual/image-gallery',
      },
    ],
  },
  {
    kind: 'skills',
    id: 'skills',
    tab: 'skills',
    chapter: 'Skills',
    title: 'The toolkit',
    caption: 'Building and testing emails, running Marketing Cloud, and reading the numbers after send.',
    tags: ['SFMC', 'AMPscript', 'SQL'],
    sound: 'toolkit mix · Jimmy Yoon',
    theme: { bg: '#ff8fd0', ink: '#111111', accent: '#2a2aff', soft: 'rgba(17,17,17,.08)' },
    groups: [
      {
        title: 'Build and testing',
        items: ['Responsive HTML', 'CSS', 'AMPscript', 'JavaScript', 'Cross-client testing', 'Email QA', 'Deliverability', 'Email accessibility'],
      },
      {
        title: 'Marketing Cloud',
        items: ['Journey Builder', 'Automation Studio', 'Content Builder', 'Email Studio', 'Data Extensions', 'CloudPages', 'Contact Builder', 'Triggered sends'],
      },
      {
        title: 'Data and performance',
        items: ['SQL', 'Audience segmentation', 'A/B testing', 'Multivariate testing', 'Google Analytics', 'KPI definition'],
      },
    ],
  },
  {
    kind: 'education',
    id: 'education',
    tab: 'skills',
    chapter: 'Education',
    title: 'Where I learned it',
    caption: 'Computer Science first, then product management on top.',
    tags: ['CSUF', 'ProductSchool'],
    sound: 'class of 2017 · CSUF',
    theme: { bg: '#ffe14d', ink: '#111111', accent: '#d92d27', soft: 'rgba(17,17,17,.08)' },
    schools: [
      { name: 'California State University, Fullerton', what: 'B.S. in Computer Science', when: '2017' },
      { name: 'Product School', what: 'Product Management Certification', when: '2019' },
    ],
  },
  {
    kind: 'contact',
    id: 'contact',
    tab: 'contact',
    chapter: 'Contact',
    title: "You're all caught up",
    caption: "That's the whole resume. If you'd like to talk lifecycle email, Marketing Cloud, or a role, say hi.",
    tags: ['LetsTalk', 'EmailMarketing'],
    sound: 'outro · Jimmy Yoon',
    theme: { bg: '#141414', ink: '#ffffff', accent: '#ff8fd0', soft: 'rgba(255,255,255,.1)' },
  },
]

export const tabs: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
