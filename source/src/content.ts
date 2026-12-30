// Every fact here comes from Jimmy's own work history (his resume, public/assets/Jimmy_Yoon_Resume.pdf,
// and the fuller history he supplied). Keep it that way: no invented employers, titles, dates or results,
// and keep each number next to the employer it belongs to.

import type { Track } from './music'

const resumeFile = 'assets/Jimmy_Yoon_Resume.pdf'

export const profile = {
  name: 'Jimmy Yoon',
  handle: 'jimmyyoon',
  initials: 'JY',
  email: 'jimmy.yoon21@gmail.com',
  location: 'Fullerton, California',
  role: 'Marketing Technologist & Software Engineer',
  resumeHref: (import.meta.env.VITE_RESUME_URL as string | undefined) ?? resumeFile,
  github: 'https://github.com/McVisual',
  linkedin: 'https://www.linkedin.com/in/jimmy-yoon-52953692',
  site: 'https://mcvisual.github.io/',
}

export type Theme = { bg: string; ink: string; accent: string; soft: string }

export type Metric = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }

export type Card = {
  title: string
  meta?: string
  text: string
  tags?: string[]
  href?: string
  linkLabel?: string
}

export type Ticket = { what: string; name: string; when: string; text?: string }

export type TabId = 'home' | 'work' | 'build' | 'skills' | 'contact'

type Base = {
  id: string
  tab: TabId
  chapter: string
  title: string
  caption: string
  tags: string[]
  sound: string
  music: Track
  theme: Theme
  details?: { heading: string; items: string[] }
}

export type Post =
  | (Base & { kind: 'intro' })
  | (Base & { kind: 'stats'; metrics: Metric[] })
  | (Base & { kind: 'job'; company: string; role: string; dates: string; flow: string[]; results: Metric[] })
  | (Base & { kind: 'carousel'; cards: Card[] })
  | (Base & { kind: 'skills'; groups: { title: string; items: string[]; earlier?: string[] }[] })
  | (Base & { kind: 'tickets'; tickets: Ticket[] })
  | (Base & { kind: 'contact' })

const lime: Theme = { bg: '#d4ff3a', ink: '#111111', accent: '#ff4d3d', soft: 'rgba(17,17,17,.08)' }
const blue: Theme = { bg: '#2a2aff', ink: '#ffffff', accent: '#d4ff3a', soft: 'rgba(255,255,255,.14)' }
const red: Theme = { bg: '#d92d27', ink: '#ffffff', accent: '#ffe14d', soft: 'rgba(255,255,255,.16)' }
const night: Theme = { bg: '#141414', ink: '#ffffff', accent: '#d4ff3a', soft: 'rgba(255,255,255,.1)' }
const orange: Theme = { bg: '#ffb21e', ink: '#111111', accent: '#2a2aff', soft: 'rgba(17,17,17,.08)' }
const purple: Theme = { bg: '#6b2bd9', ink: '#ffffff', accent: '#4fe3c1', soft: 'rgba(255,255,255,.14)' }
const cobalt: Theme = { bg: '#1f4bd8', ink: '#ffffff', accent: '#ffb21e', soft: 'rgba(255,255,255,.14)' }
const mint: Theme = { bg: '#4fe3c1', ink: '#0d211c', accent: '#6b2bd9', soft: 'rgba(13,33,28,.09)' }
const pink: Theme = { bg: '#ff8fd0', ink: '#111111', accent: '#2a2aff', soft: 'rgba(17,17,17,.08)' }
const ink: Theme = { bg: '#141414', ink: '#ffffff', accent: '#ffb21e', soft: 'rgba(255,255,255,.1)' }
const yellow: Theme = { bg: '#ffe14d', ink: '#111111', accent: '#d92d27', soft: 'rgba(17,17,17,.08)' }
const lavender: Theme = { bg: '#c8b6ff', ink: '#14102a', accent: '#d92d27', soft: 'rgba(20,16,42,.09)' }
const outro: Theme = { bg: '#141414', ink: '#ffffff', accent: '#ff8fd0', soft: 'rgba(255,255,255,.1)' }

export const posts: Post[] = [
  {
    kind: 'intro',
    id: 'hello',
    tab: 'home',
    chapter: 'Intro',
    title: "Hi, I'm Jimmy.",
    caption: 'I build the technology behind marketing: personalized emails, automated customer journeys, and the software that holds it together.',
    tags: ['SalesforceMarketingCloud', 'MarketingAutomation', 'SoftwareEngineer'],
    sound: 'original sound · Jimmy Yoon',
    music: { bpm: 92, root: 60, mode: 'major', chords: [0, 4, 5, 3], arp: [0, 1, 2, 3, 2, 1, 0, -1], lead: 'triangle', drums: 'soft' },
    theme: lime,
    details: {
      heading: 'About me',
      items: [
        "I've spent 10+ years across technology, software engineering, digital marketing and business operations, including 7+ years in Salesforce Marketing Cloud and digital marketing.",
        'I started out in IT consulting at Cal State Fullerton and as an Apple campus rep, then moved into software engineering: enterprise apps, customer dashboards, APIs and e-commerce sites.',
        'Today at Nationwide Pet Insurance I build personalized email campaigns, automated customer journeys, landing pages and audience segments in Salesforce Marketing Cloud.',
        "Having written the software myself, I can look at a marketing problem from the data and code side as well as the business side.",
        'Outside work I build my own products and spend a lot of time on AI and workflow automation. I live in Fullerton, California.',
      ],
    },
  },
  {
    kind: 'stats',
    id: 'highlights',
    tab: 'home',
    chapter: 'Highlights',
    title: 'The quick version',
    caption: 'From a campus IT help desk and Apple, to software engineering, my own store, and enterprise marketing tech.',
    tags: ['MarketingTechnologist', 'EmailDeveloper', 'FullStack'],
    sound: 'greatest hits · Jimmy Yoon',
    music: { bpm: 112, root: 57, mode: 'minor', chords: [0, 5, 2, 6], arp: [0, 2, 1, 3, 0, 2, 3, 1], lead: 'square', drums: 'beat' },
    theme: blue,
    metrics: [
      { value: 10, suffix: '+ yrs', label: 'across technology and marketing' },
      { value: 7, suffix: '+ yrs', label: 'in Salesforce Marketing Cloud and digital marketing' },
      { value: 1, suffix: 'M+', label: 'customer base for my Nationwide landing pages' },
      { value: 100, suffix: '+', label: 'e-commerce sites maintained at Virtual Graffiti' },
    ],
  },
  {
    kind: 'job',
    id: 'nationwide',
    tab: 'work',
    chapter: 'Nationwide',
    title: 'Nationwide Pet Insurance',
    company: 'Nationwide Pet Insurance',
    role: 'Digital Specialist, Marketing Management',
    dates: 'Jun 2019 – Present',
    caption: 'I turn approved designs into personalized emails, automated journeys and landing pages in Salesforce Marketing Cloud.',
    tags: ['JourneyBuilder', 'AMPscript', 'CloudPages', 'SQL'],
    sound: 'now playing · Jun 2019 – Present',
    music: { bpm: 100, root: 62, mode: 'major', chords: [0, 5, 3, 4], arp: [0, 1, 2, 4, 2, 1, 2, 1], lead: 'triangle', drums: 'beat' },
    theme: red,
    flow: ['Segment', 'Build', 'Personalize', 'Journey', 'QA', 'Deploy'],
    results: [
      { value: 1, suffix: 'M+', label: 'customer base' },
      { value: 15, prefix: '+', suffix: '%', label: 'engagement, from testing' },
      { value: 10, prefix: '−', suffix: '%', label: 'customer churn' },
    ],
    details: {
      heading: 'What I do at Nationwide',
      items: [
        'Build responsive HTML and CSS emails from approved designs, with AMPscript personalization, conditional logic and dynamic content.',
        'Build and maintain automated, multi-step customer journeys in Journey Builder, with behavioral and data-driven triggers.',
        'Write SQL for segmentation and targeting, and maintain the Data Extensions, subscriber lists and audience data behind every send.',
        'Run recurring workflows in Automation Studio, manage assets in Content Builder, and schedule, test and deploy campaigns in Email Studio.',
        'Develop personalized CloudPages landing pages with HTML, CSS, JavaScript, jQuery and AMPscript, working with product owners for a customer base of over one million.',
        'QA everything before it ships: desktop and mobile rendering, links, personalization, targeting and dynamic content, plus accessibility, compliance and deliverability.',
        'Run A/B and multivariate tests on subject lines, content and send times. That testing supported initiatives tied to 15% higher engagement and 10% lower churn.',
        'Look for ways to speed up campaign production and automate repetitive steps.',
      ],
    },
  },
  {
    kind: 'carousel',
    id: 'marketing-cloud-work',
    tab: 'work',
    chapter: 'Marketing Cloud work',
    title: 'My Marketing Cloud work',
    caption: 'Three kinds of projects I ship at Nationwide. Swipe sideways through them.',
    tags: ['SFMC', 'EmailDevelopment', 'LifecycleMarketing'],
    sound: 'behind the scenes · Nationwide',
    music: { bpm: 86, root: 55, mode: 'dorian', chords: [0, 3, 0, 4], arp: [0, -1, 2, 1, -1, 3, 2, -1], lead: 'sine', drums: 'soft' },
    theme: night,
    cards: [
      {
        title: 'Customer journeys',
        meta: 'Nationwide Pet Insurance',
        text: 'Automated, multi-step journeys in Journey Builder that react to customer behavior and data, fed by SQL segments in Data Extensions and personalized with AMPscript.',
        tags: ['Journey Builder', 'SQL', 'Automation Studio'],
      },
      {
        title: 'Personalized email',
        meta: 'Nationwide Pet Insurance',
        text: 'Responsive HTML emails with conditional content and live customer data, checked across devices and email clients before every deployment.',
        tags: ['HTML/CSS', 'AMPscript', 'Email QA'],
      },
      {
        title: 'Landing pages',
        meta: 'Nationwide Pet Insurance',
        text: 'Customer-facing CloudPages built with HTML, CSS, JavaScript, jQuery and AMPscript, developed with product owners for a customer base of over one million.',
        tags: ['CloudPages', 'JavaScript', 'jQuery'],
      },
    ],
  },
  {
    kind: 'job',
    id: 'jvc-kenwood',
    tab: 'work',
    chapter: 'JVC Kenwood',
    title: 'JVC Kenwood USA Corp.',
    company: 'JVC Kenwood USA Corp.',
    role: 'Full Stack Developer / SaaS Developer',
    dates: 'Oct 2017 – Jan 2019',
    caption: 'Enterprise apps in React, C# and ASP.NET on Azure, from an internal HR tool to data-driven marketing integrations.',
    tags: ['React', 'CSharp', 'ASPNET', 'Azure', 'RESTAPI'],
    sound: 'throwback · Oct 2017 – Jan 2019',
    music: { bpm: 118, root: 59, mode: 'minor', chords: [0, 3, 4, 4], arp: [0, 1, 2, 1, 3, 2, 1, 2], lead: 'sawtooth', drums: 'beat' },
    theme: orange,
    flow: ['Requirements', 'Front end', 'Back end', 'APIs', 'Training'],
    results: [
      { value: 53, prefix: '−', suffix: '%', label: 'support calls' },
      { value: 20, prefix: '+', suffix: '%', label: 'targeted campaign reach' },
      { value: 17, prefix: '+', suffix: '%', label: 'user engagement' },
    ],
    details: {
      heading: 'What I did at JVC Kenwood',
      items: [
        'Built and maintained enterprise web applications with React.js, C#, ASP.NET, SQL and Microsoft Azure, on both the front end and the back end.',
        'Built an internal HR application for HR teams and department managers that streamlined new-hire applications and other internal processes.',
        'Built REST APIs and third-party integrations for personalized, data-driven marketing, increasing targeted campaign reach by 20%.',
        'Developed marketing automation and analytics applications, and contributed to features tied to a 17% improvement in user engagement.',
        'Collected user experience feedback across internal B2B sites and created UI training and technical resources for customer service agents, helping cut support calls by 53%.',
        'Turned business requirements from several departments into working software.',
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
    role: 'Software Engineer / Web Developer',
    dates: 'Jun 2016 – Oct 2017',
    caption: 'Over 100 e-commerce microsites, a promotions engine for distributors, and the ad campaigns that brought people in.',
    tags: ['ASPNET', 'SQLServer', 'jQuery', 'GoogleAds'],
    sound: 'where the code started · 2016 – 2017',
    music: { bpm: 104, root: 64, mode: 'dorian', chords: [0, 1, 0, 4], arp: [0, 2, 3, 2, 1, 2, 0, -1], lead: 'square', drums: 'beat' },
    theme: purple,
    flow: ['Sites', 'Promotions', 'Dashboards', 'Emails', 'Ads'],
    results: [
      { value: 100, suffix: '+', label: 'client websites' },
      { value: 30, suffix: '%', label: 'faster campaign reporting' },
      { value: 24.5, prefix: '~', suffix: 'K', decimals: 1, label: 'social followers' },
    ],
    details: {
      heading: 'What I did at Virtual Graffiti',
      items: [
        'Developed and maintained over 100 e-commerce microsites for clients and business partners using HTML, CSS, JavaScript and jQuery.',
        'Led development of a data-driven promotions and discount system for distributors and vendors in ASP.NET and SQL.',
        'Built a customer-facing dashboard on a client API so customers could track their purchases.',
        'Built responsive websites, landing pages and HTML email templates, and applications on .NET Core and SQL Server.',
        'Automated repetitive marketing workflows and integrated analytics and reporting, making campaign reporting 30% faster.',
        'Ran Google AdWords campaigns, supported profitable weekly advertising, and helped build a social media audience of about 24,500 followers.',
      ],
    },
  },
  {
    kind: 'carousel',
    id: 'engineering',
    tab: 'work',
    chapter: 'Engineering projects',
    title: "Things I've engineered",
    caption: 'Software I built before marketing tech. Swipe sideways through them.',
    tags: ['FullStack', 'SoftwareEngineering', 'APIs'],
    sound: 'build log · 2016 – 2019',
    music: { bpm: 124, root: 57, mode: 'minor', chords: [0, 6, 5, 4], arp: [0, 3, 2, 3, 1, 3, 2, 3], lead: 'square', drums: 'beat' },
    theme: cobalt,
    cards: [
      {
        title: 'HR management app',
        meta: 'JVC Kenwood USA',
        text: 'A React.js and C# application that streamlined hiring workflows and internal processes for HR teams and department managers.',
        tags: ['React.js', 'C#'],
      },
      {
        title: 'Support optimization',
        meta: 'JVC Kenwood USA',
        text: 'UI training and technical resources for customer service agents, built from user feedback across internal B2B sites. Support calls dropped 53%.',
        tags: ['UX research', 'Training'],
      },
      {
        title: 'Promotions and discount system',
        meta: 'Virtual Graffiti',
        text: 'I led development of a database-driven promotions engine for distributors and vendors.',
        tags: ['ASP.NET', 'SQL'],
      },
      {
        title: 'Purchase tracking dashboard',
        meta: 'Virtual Graffiti',
        text: 'A customer-facing dashboard built on a client API so customers could follow their purchases.',
        tags: ['REST APIs', 'Dashboards'],
      },
      {
        title: '100+ e-commerce microsites',
        meta: 'Virtual Graffiti',
        text: 'Kept over 100 client storefronts running and up to date.',
        tags: ['HTML/CSS', 'JavaScript', 'jQuery'],
      },
    ],
  },
  {
    kind: 'tickets',
    id: 'where-it-started',
    tab: 'work',
    chapter: 'Where it started',
    title: 'Where it started',
    caption: 'Before I wrote software for a living, I was troubleshooting tech and teaching people how to use it.',
    tags: ['Apple', 'CSUF', 'TechSupport'],
    sound: 'flashback · 2014 – 2016',
    music: { bpm: 80, root: 65, mode: 'major', chords: [0, 2, 3, 4], arp: [0, -1, 1, -1, 2, -1, 1, -1], lead: 'sine', drums: 'none' },
    theme: mint,
    tickets: [
      {
        what: 'Campus Representative',
        name: 'Apple',
        when: 'Feb 2015 – Dec 2015',
        text: 'Taught macOS and iOS, ran product demos, and helped faculty, staff and students find the right tech.',
      },
      {
        what: 'Information Technology Consultant',
        name: 'Cal State Fullerton, Central IT',
        when: 'Aug 2014 – Dec 2016',
        text: 'Diagnosed and fixed tech issues for university users and taught them to use campus computing resources.',
      },
    ],
  },
  {
    kind: 'job',
    id: 'smart-petbrush',
    tab: 'build',
    chapter: 'Smart PetBrush',
    title: 'Smart PetBrush',
    company: 'Smart PetBrush',
    role: 'Founder & E-Commerce Project Lead',
    dates: 'Apr 2019 – Jun 2019',
    caption: 'I started a one-product Shopify store for pet owners and ran all of it: storefront, ads, segmentation and suppliers.',
    tags: ['Shopify', 'FacebookAds', 'GoogleAds', 'Ecommerce'],
    sound: 'side hustle · Apr – Jun 2019',
    music: { bpm: 96, root: 62, mode: 'major', chords: [0, 3, 5, 4], arp: [0, 2, 1, 2, 3, 2, 1, 2], lead: 'triangle', drums: 'soft' },
    theme: pink,
    flow: ['Source', 'Store', 'Ads', 'Segment', 'Measure'],
    results: [
      { value: 568, prefix: '~$', label: 'monthly revenue' },
      { value: 35, prefix: '+', suffix: '%', label: 'customer engagement' },
      { value: 12, prefix: '+', suffix: '%', label: 'repeat purchases' },
    ],
    details: {
      heading: 'Running Smart PetBrush',
      items: [
        'Founded and launched a single-product Shopify business for pet owners.',
        'Ran the storefront, product positioning, customer acquisition and digital marketing strategy.',
        'Created and optimized Facebook Ads and Google AdWords campaigns, and rewrote ad copy, site messaging and product descriptions.',
        'Set up customer segmentation, personalized messaging, analytics and reporting, which lifted customer engagement 35% and repeat purchases 12%.',
        'Set up a supplier partnership for direct-to-consumer fulfillment and coordinated sourcing and shipping.',
        'Brought in about $568 a month in revenue.',
      ],
    },
  },
  {
    kind: 'carousel',
    id: 'building-now',
    tab: 'build',
    chapter: 'Building now',
    title: "What I'm building now",
    caption: 'My own products and channels, built with a lot of help from AI and automation.',
    tags: ['AIAutomation', 'ProductDevelopment', 'ClaudeCode'],
    sound: 'work in progress · 2026',
    music: { bpm: 108, root: 60, mode: 'dorian', chords: [0, 4, 3, 1], arp: [0, 3, 1, 3, 2, 3, 1, 3], lead: 'sawtooth', drums: 'beat' },
    theme: ink,
    cards: [
      {
        title: 'VaultMKT',
        meta: 'Founder & Product Developer · In development',
        text: 'Inventory and marketplace software for trading card vendors: AI card identification, binder scanning, one-tap sales tracking and QR-code storefronts.',
        tags: ['Product', 'AI', 'Marketplace'],
        href: 'https://vaultmkt.com',
        linkLabel: 'Visit VaultMKT',
      },
      {
        title: 'WhoIs Originals',
        meta: 'Creator & Automation Developer',
        text: 'A YouTube channel about characters, historical figures and entrepreneurs, made with an automated research, scripting and whiteboard animation workflow.',
        tags: ['AI content', 'Automation'],
        href: 'https://www.youtube.com/@WhoIsOriginals',
        linkLabel: 'Watch on YouTube',
      },
      {
        title: 'ImagineThis Originals',
        meta: 'Creator & Automation Developer',
        text: 'Experimental cinematic storytelling, using AI-assisted writing and programmatic animation for short and long videos.',
        tags: ['Storytelling', 'Animation'],
        href: 'https://www.youtube.com/@ImagineThisOriginals',
        linkLabel: 'Watch on YouTube',
      },
      {
        title: 'Journaling app',
        meta: 'Product concept · Design and planning',
        text: 'A mobile app idea that combines voice journaling, photo memories, faith, and a personal forest that grows as you do.',
        tags: ['UX design', 'Mobile'],
      },
    ],
  },
  {
    kind: 'skills',
    id: 'skills',
    tab: 'skills',
    chapter: 'Skills',
    title: 'The toolkit',
    caption: 'What I use every day, plus the tools from earlier in my career.',
    tags: ['SFMC', 'AMPscript', 'SQL', 'JavaScript'],
    sound: 'toolkit mix · Jimmy Yoon',
    music: { bpm: 98, root: 57, mode: 'major', chords: [0, 5, 3, 4], arp: [2, 1, 0, 1, 2, 3, 2, 1], lead: 'triangle', drums: 'soft' },
    theme: yellow,
    groups: [
      {
        title: 'Marketing Cloud',
        items: ['Journey Builder', 'Automation Studio', 'Email Studio', 'Content Builder', 'CloudPages', 'AMPscript', 'Data Extensions', 'SQL Query Activities', 'Trigger-based journeys'],
      },
      {
        title: 'Email',
        items: ['Responsive HTML email', 'CSS for email', 'Dynamic content', 'Cross-client testing', 'Rendering and link QA', 'Accessibility', 'Deliverability', 'Compliance'],
      },
      {
        title: 'Code',
        items: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'SQL', 'AMPscript'],
        earlier: ['React.js', 'C#', 'ASP.NET', '.NET Core', 'SQL Server', 'Azure', 'REST APIs', 'Python', 'C++', 'Java'],
      },
      {
        title: 'Data',
        items: ['SQL querying', 'Segmentation', 'Data validation', 'Audience prep', 'Google Analytics', 'Campaign reporting', 'A/B testing', 'Multivariate testing'],
      },
      {
        title: 'Marketing',
        items: ['Lifecycle marketing', 'Lead nurturing', 'Retention', 'Journey mapping', 'Personalization', 'Google Ads', 'Facebook Ads', 'Shopify', 'Copywriting'],
      },
      {
        title: 'Product & AI',
        items: ['Product management', 'MVP planning', 'UX research', 'Requirements gathering', 'Claude Code', 'ChatGPT', 'Microsoft Copilot', 'Prompt engineering', 'AI workflow automation'],
      },
    ],
  },
  {
    kind: 'tickets',
    id: 'education',
    tab: 'skills',
    chapter: 'Education',
    title: 'Where I learned it',
    caption: 'Computer Science first, then product management on top.',
    tags: ['CSUF', 'ProductSchool', 'ComputerScience'],
    sound: 'class of 2017 · CSUF',
    music: { bpm: 88, root: 64, mode: 'major', chords: [0, 4, 5, 3], arp: [0, 1, 2, 1, 0, 1, 2, -1], lead: 'sine', drums: 'soft' },
    theme: lavender,
    tickets: [
      {
        what: 'B.S. in Computer Science',
        name: 'California State University, Fullerton',
        when: 'May 2017',
        text: "Dean's List, Fall 2012 and Fall 2015.",
      },
      { what: 'Software Product Management Certification', name: 'Product School', when: '2019' },
      {
        what: 'Applied CS with Android',
        name: 'Google',
        when: 'Workshop',
        text: 'Selected for a five-day technical workshop on algorithms, data structures and Android.',
      },
    ],
    details: {
      heading: 'Education details',
      items: [
        'B.S. in Computer Science, California State University, Fullerton, May 2017. Relevant coursework: Software Engineering, Programming Concepts, Data Structures and Technical Writing.',
        "Dean's List in Fall 2012 and Fall 2015.",
        'Software Product Management Certification, Product School, 2019.',
        "Applied CS with Android: I was selected for Google's five-day technical workshop on algorithms, data structures, applied computer science and Android development.",
        'Earlier training: Google Analytics and Google AdWords credentials, plus Effective Listening and Solving Urban Problems courses.',
      ],
    },
  },
  {
    kind: 'contact',
    id: 'contact',
    tab: 'contact',
    chapter: 'Contact',
    title: "You're all caught up",
    caption: "If you're hiring for Marketing Cloud, marketing automation, email development or web development, I'd love to talk.",
    tags: ['LetsTalk', 'MarketingTechnology'],
    sound: 'outro · Jimmy Yoon',
    music: { bpm: 90, root: 60, mode: 'major', chords: [3, 4, 0, 0], arp: [0, 2, 3, 2, 1, -1, 0, -1], lead: 'triangle', drums: 'soft' },
    theme: outro,
  },
]

export const tabs: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'build', label: 'Build' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
