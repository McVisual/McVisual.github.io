// Every fact here comes from Jimmy's resume (public/assets/JimmyYoon_Data_Analyst_Resume_2026.pdf)
// or his previous portfolio. Keep it that way: no invented employers, dates or results.

const resumeFile = 'assets/JimmyYoon_Data_Analyst_Resume_2026.pdf'

export const profile = {
  name: 'Jimmy Yoon',
  handle: 'jimmyyoon',
  initials: 'JY',
  email: 'jimmy.yoon21@gmail.com',
  role: 'Data Analyst · Marketing Analyst',
  summary:
    'Data analyst with a Computer Science background and 7+ years of experience turning marketing, customer, product, and web data into automated reporting, campaign insights, and measurable business outcomes.',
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
  | (Base & { kind: 'job'; company: string; role: string; dates: string; metrics: Metric[] })
  | (Base & { kind: 'project'; org: string; role: string; dates: string; metrics: Metric[] })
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
    caption: 'I turn messy marketing and customer data into decisions teams can use. Swipe up for the full story.',
    tags: ['DataAnalyst', 'MarketingAnalytics', 'ComputerScience'],
    sound: 'original sound · Jimmy Yoon',
    theme: { bg: '#d4ff3a', ink: '#111111', accent: '#ff4d3d', soft: 'rgba(17,17,17,.08)' },
    details: {
      heading: 'About Jimmy',
      items: [
        'Data analyst with a Computer Science background and 7+ years of experience turning marketing, customer, product, and web data into automated reporting, campaign insights, and measurable business outcomes.',
        'Strong in SQL, Google Analytics, Salesforce Marketing Cloud, REST APIs, Excel, HTML/CSS, JavaScript, and Azure.',
        'Known for partnering with Product, Data, Marketing, and Operations stakeholders to define metrics, improve data quality, and translate analysis into execution.',
      ],
    },
  },
  {
    kind: 'stats',
    id: 'highlights',
    tab: 'home',
    chapter: 'Highlights',
    title: 'The highlight reel',
    caption: 'Four numbers from the resume. Each one has a story further down the feed.',
    tags: ['Results', 'Testing', 'Retention'],
    sound: 'greatest hits · Jimmy Yoon',
    theme: { bg: '#2a2aff', ink: '#ffffff', accent: '#d4ff3a', soft: 'rgba(255,255,255,.14)' },
    metrics: [
      { value: 7, suffix: '+ yrs', label: 'analytics and marketing execution' },
      { value: 15, prefix: '+', suffix: '%', label: 'engagement lift through testing' },
      { value: 10, prefix: '−', suffix: '%', label: 'churn from journey optimization' },
      { value: 30, prefix: '+', suffix: '%', label: 'faster campaign reporting' },
    ],
  },
  {
    kind: 'job',
    id: 'nationwide',
    tab: 'work',
    chapter: 'Nationwide',
    title: 'Nationwide Pet Insurance',
    company: 'Nationwide Pet Insurance',
    role: 'Marketing Data Analyst / Email Marketing Manager',
    dates: 'Jun 2019 – Present',
    caption: 'POV: you test every Salesforce Marketing Cloud journey until engagement goes up and churn goes down.',
    tags: ['SalesforceMarketingCloud', 'ABTesting', 'AMPscript', 'GoogleAnalytics'],
    sound: 'now playing · Jun 2019 – Present',
    theme: { bg: '#d92d27', ink: '#ffffff', accent: '#ffe14d', soft: 'rgba(255,255,255,.16)' },
    metrics: [
      { value: 15, prefix: '+', suffix: '%', label: 'engagement' },
      { value: 10, prefix: '−', suffix: '%', label: 'churn' },
    ],
    details: {
      heading: 'What Jimmy does at Nationwide',
      items: [
        'Built and executed lifecycle campaign analysis in Salesforce Marketing Cloud, using segmentation, dynamic content, A/B tests, and multivariate tests to raise engagement 15% and reduce churn 10%.',
        'Defined audience, engagement, churn, and journey-performance metrics with Product, Data, and Marketing teams, translating campaign results into optimization recommendations for customer journeys and product launches.',
        'Developed responsive HTML/CSS and AMPscript email assets with strong QA, accessibility, and deliverability controls, improving reliability across devices while supporting data-driven personalization.',
        'Analyzed campaign performance in Google Analytics and Salesforce Marketing Cloud reporting, identifying opportunities to improve targeting, content, send timing, and retention outcomes.',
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
    role: 'SaaS Developer / Data Automation Analyst',
    dates: 'Oct 2017 – Jan 2019',
    caption: 'Built the internal apps and SQL workflows behind personalized, data-driven email campaigns.',
    tags: ['ReactJS', 'ASPNET', 'SQL', 'Azure', 'RESTAPI'],
    sound: 'throwback · Oct 2017 – Jan 2019',
    theme: { bg: '#ffb21e', ink: '#111111', accent: '#2a2aff', soft: 'rgba(17,17,17,.08)' },
    metrics: [
      { value: 20, prefix: '+', suffix: '%', label: 'targeted reach' },
      { value: 17, prefix: '+', suffix: '%', label: 'user engagement' },
    ],
    details: {
      heading: 'What Jimmy did at JVC Kenwood',
      items: [
        'Developed and maintained internal web applications using ReactJS, ASP.NET, SQL, and Azure to support marketing automation, analytics tools, and stakeholder reporting needs.',
        'Built REST API integrations and SQL-backed workflows that enabled personalized, data-driven email campaigns and increased targeted reach by 20%.',
        'Collaborated with cross-functional product and marketing stakeholders to deliver analytics-enabled features that improved campaign performance and user engagement by 17%.',
        'Maintained application data flows and reporting logic, improving consistency between customer data, campaign systems, and internal dashboards.',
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
    role: 'Web Developer / Reporting Automation Analyst',
    dates: 'Jun 2016 – Oct 2017',
    caption: 'Where it started: automating marketing workflows so teams could see performance trends faster.',
    tags: ['NETCore', 'JavaScript', 'SQLServer', 'Automation'],
    sound: 'where it started · Jun 2016 – Oct 2017',
    theme: { bg: '#6b2bd9', ink: '#ffffff', accent: '#4fe3c1', soft: 'rgba(255,255,255,.14)' },
    metrics: [{ value: 30, prefix: '+', suffix: '%', label: 'faster campaign reporting' }],
    details: {
      heading: 'What Jimmy did at Virtual Graffiti',
      items: [
        'Automated marketing workflows and integrated analytics tooling, improving campaign reporting speed by 30% and giving teams faster visibility into performance trends.',
        'Designed and deployed responsive web assets, landing pages, and email templates using .NET Core, JavaScript, and SQL Server while maintaining accessibility and brand consistency.',
        'Partnered with designers, marketers, and business stakeholders to launch conversion-focused pages and support product-led growth initiatives.',
      ],
    },
  },
  {
    kind: 'project',
    id: 'smart-petbrush',
    tab: 'projects',
    chapter: 'Smart PetBrush',
    title: 'Smart PetBrush',
    org: 'Smart PetBrush',
    role: 'Lead Project Associate · E-commerce Analytics',
    dates: 'Apr 2019 – Jun 2019',
    caption: 'Launched and tuned Shopify stores, then let the campaign data steer merchandising and lifecycle strategy.',
    tags: ['Shopify', 'Segmentation', 'Ecommerce', 'Lifecycle'],
    sound: 'side quest · Apr – Jun 2019',
    theme: { bg: '#4fe3c1', ink: '#0d211c', accent: '#6b2bd9', soft: 'rgba(13,33,28,.09)' },
    metrics: [
      { value: 35, prefix: '+', suffix: '%', label: 'customer engagement' },
      { value: 12, prefix: '+', suffix: '%', label: 'repeat purchases' },
    ],
    details: {
      heading: 'Smart PetBrush project',
      items: [
        'Launched and optimized Shopify e-commerce stores, using segmentation and personalized messaging to drive a 35% increase in customer engagement.',
        'Integrated analytics and reporting solutions to measure campaign effectiveness, inform merchandising and lifecycle strategy, and increase repeat purchases by 12%.',
      ],
    },
  },
  {
    kind: 'carousel',
    id: 'case-study',
    tab: 'projects',
    chapter: 'Case study',
    title: 'Case study: lifecycle analytics',
    caption: 'Swipe sideways through how journey data turned into retention decisions.',
    tags: ['CaseStudy', 'Lifecycle', 'KPIs'],
    sound: 'case study · lifecycle campaigns',
    theme: { bg: '#141414', ink: '#ffffff', accent: '#d4ff3a', soft: 'rgba(255,255,255,.1)' },
    cards: [
      {
        title: 'The question',
        text: 'How can lifecycle journeys improve engagement and reduce churn without adding noise for customers?',
      },
      {
        title: 'The data',
        text: 'Salesforce Marketing Cloud engagement and journey reporting, audience segments, A/B and multivariate test results, and Google Analytics behavior signals.',
      },
      {
        title: 'The approach',
        text: 'Defined journey KPIs, segmented audiences, analyzed test performance, and diagnosed content and timing patterns.',
      },
      {
        title: 'The insight',
        text: 'Personalized journeys plus tested content and timing changes created measurable gains when paired with disciplined QA.',
      },
      {
        title: 'The result',
        text: 'Engagement up 15% and churn down 10%, with a clear metric set kept for ongoing optimization.',
      },
    ],
  },
  {
    kind: 'carousel',
    id: 'builds',
    tab: 'projects',
    chapter: 'Code builds',
    title: 'Things I built for fun',
    caption: 'Small front-end builds from the Computer Science side of my brain. Tap one to open the repo.',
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
    caption: 'Languages, analytics, data engineering, and the business side that makes numbers useful.',
    tags: ['SQL', 'SFMC', 'GoogleAnalytics'],
    sound: 'toolkit mix · Jimmy Yoon',
    theme: { bg: '#ff8fd0', ink: '#111111', accent: '#2a2aff', soft: 'rgba(17,17,17,.08)' },
    groups: [
      { title: 'Languages', items: ['SQL', 'JavaScript', 'HTML/CSS', 'AMPscript'] },
      {
        title: 'Analytics & reporting',
        items: ['Google Analytics', 'SFMC reporting', 'A/B testing', 'Multivariate testing', 'Funnel analysis', 'Lifecycle analysis'],
      },
      {
        title: 'Data & engineering',
        items: ['REST APIs', 'SQL Server', 'Azure', 'ASP.NET', '.NET Core', 'ReactJS', 'Reporting automation'],
      },
      {
        title: 'Business analysis',
        items: ['Stakeholder requirements', 'KPI definition', 'Segmentation', 'Retention analysis', 'Reporting QA', 'Deliverability'],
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
      { name: 'California State University, Fullerton', what: 'B.S. Computer Science', when: 'Class of 2017' },
      { name: 'Product School', what: 'Product Management Certification', when: '2019' },
    ],
  },
  {
    kind: 'contact',
    id: 'contact',
    tab: 'contact',
    chapter: 'Contact',
    title: "You're all caught up",
    caption: "That's the whole resume. If you'd like to talk data, marketing, or a role, say hi.",
    tags: ['LetsTalk', 'DataAnalytics'],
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
