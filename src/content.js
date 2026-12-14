// Edit this file to change what the portfolio says.
export const profile = {
  name: 'Mohamed Safeer',
  role: 'Full Stack Developer | AI Integration Engineer',
  intro: 'I build and deploy web applications, backend services and AI-powered systems.',
  // Phrases typed out after "I build" in the hero.
  typed: ['web applications', 'backend services', 'AI-powered systems', 'Android and iOS apps'],
  // Short lines about how I work, shown as big quote bands between the sections.
  // Each line has a tone: plain, accent, teal, blue or outline.
  quotes: [
    {
      label: 'On code',
      lines: [
        { text: 'Clean code', tone: 'plain' },
        { text: 'is a kindness', tone: 'accent' },
        { text: 'to whoever reads it next.', tone: 'outline' },
      ],
    },
    {
      label: 'On work',
      lines: [
        { text: 'Real users.', tone: 'teal' },
        { text: 'Real data.', tone: 'plain' },
        { text: 'Real deadlines.', tone: 'accent' },
      ],
    },
    {
      label: 'On building',
      lines: [
        { text: 'Good software feels simple', tone: 'plain' },
        { text: 'because someone', tone: 'outline' },
        { text: 'did the hard thinking.', tone: 'blue' },
      ],
    },
  ],
  // Shown in the code window at the top of the page.
  coreStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Python'],
  // How I work: three steps, taken from the resume.
  how: [
    { verb: 'Build', text: 'Full-stack apps with Next.js, Node.js and PostgreSQL.' },
    { verb: 'Integrate', text: 'OpenAI APIs and image models with Python, OpenCV and PyTorch.' },
    { verb: 'Ship', text: 'Docker on VPS with CI/CD, and APIs tested and documented in Postman.' },
  ],
  about:
    'With two years of hands-on experience, I build and deploy scalable web applications and AI-powered systems with Next.js, Node.js, PostgreSQL and Python. I have practical experience in machine learning and backend API development, integrate AI models including OpenAI APIs into real applications, and deploy production systems with Docker on VPS environments. I have also worked on Go services and on Android, iOS and React Native apps. I also have working knowledge of Bitcoin. I care about clean architecture, backend engineering and AI-driven products.',
  // Counted from GitHub on 8 Dec 2026. Commits include merge commits (about 1,380 without).
  stats: [
    { value: '2 yrs', label: 'Of experience' },
    { value: '2,400+', label: 'Commits on GitHub' },
    { value: '49', label: 'Repositories' },
  ],
  experience: [
    {
      title: 'Full Stack Developer',
      points: [
        'Developed and deployed full-stack web applications with Next.js, Node.js and PostgreSQL.',
        'Designed REST APIs with Express.js and Python services.',
        'Integrated OpenAI APIs and image-enhancement systems using Python, OpenCV and PyTorch.',
        'Built backend services for real-time processing, automation and CI/CD pipelines.',
        'Tested and documented APIs with Postman, and deployed with Docker on VPS.',
      ],
    },
  ],
  skills: [
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Go', 'Kotlin', 'Swift'] },
    { group: 'Web and mobile', items: ['Next.js', 'React', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'React Native', 'Expo', 'SwiftUI'] },
    { group: 'Backend and data', items: ['Node.js', 'Express.js', 'REST APIs', 'FastAPI', 'PostgreSQL', 'MySQL', 'MongoDB', 'Convex', 'Firebase', 'Temporal'] },
    { group: 'AI and ML', items: ['Machine learning', 'OpenAI API', 'PyTorch', 'OpenCV', 'Image processing'] },
    { group: 'Crypto', items: ['Bitcoin'] },
    { group: 'DevOps and tools', items: ['Docker', 'Git', 'Linux', 'CI/CD', 'VPS deployment', 'Postman', 'Playwright'] },
  ],
  // Featured projects. Each one gets its own page at /projects/<slug>.
  // `group` is 'work' or 'more' and decides which heading it appears under.
  // `challenge` and `result` are optional: fill them in and they appear on the page.
  projects: [
    {
      slug: 'mms-web',
      group: 'work',
      title: 'MMS Web',
      type: 'Business management platform',
      period: 'May – Nov 2026',
      commits: '873',
      summary:
        'A company-wide web platform for a real estate business, covering telecalling, marketing, bookings, post-sales, collections, attendance and reporting.',
      overview:
        'One web application that the sales, marketing, HR and finance teams of a real estate business use for their daily work. Leads come in, telecallers follow them up, site visits and bookings are recorded, and managers track it all through reports.',
      built: [
        'Telecaller dashboards and call reports, including a company-wide report that counts each customer only once.',
        'Booking and post-sales flows with approval steps and access control.',
        'Attendance rules, such as counting approved permission time in late-fine calculations.',
        'Form validation for marketing bookings, including payment date checks.',
        'Automated tests for report calculations.',
      ],
      how: [
        'Next.js and TypeScript front end with a Convex backend.',
        'Changes shipped through pull requests from a development branch to production.',
      ],
      challenge: '',
      result: '',
      stack: ['Next.js', 'TypeScript', 'Convex', 'Tailwind CSS'],
    },
    {
      slug: 'telecalling-backend',
      group: 'work',
      title: 'Telecalling backend service',
      type: 'Backend service',
      period: 'Sep – Dec 2026',
      commits: '230',
      summary:
        'A Go service that handles call tracking, follow-ups and dashboards for a telecalling team, with background jobs on Temporal.',
      overview:
        'A separate backend service that took over the telecalling workload from the main platform. It receives call events from the dialer, keeps track of follow-ups and outcomes, and serves the dashboards that team leads use.',
      built: [
        'Report and dashboard APIs, including a customer journey view by call type.',
        'Query performance work: bounded joins, a dedicated index and paginated results.',
        'Export endpoints protected by role-based access checks.',
        'Lead vendor management and team milestone counts for marketing.',
        'Tests that pin down report results.',
      ],
      how: [
        'Each dialer event is handled in a single PostgreSQL transaction.',
        'Delayed and retryable work, such as retry follow-ups and daily roll-ups, runs on self-hosted Temporal.',
        'Packaged and deployed with Docker.',
      ],
      challenge: '',
      result: '',
      stack: ['Go', 'PostgreSQL', 'Temporal', 'Docker'],
    },
    {
      slug: 'mconnect',
      group: 'work',
      title: 'Mconnect',
      type: 'Android app',
      period: 'Jun – Dec 2026',
      commits: '24',
      summary:
        'The Android companion to MMS for staff: attendance, site visits, client visits, bookings and driver trips from the phone.',
      overview:
        'Field and office staff use Mconnect to do on the phone what the MMS web platform does at a desk, including marking attendance, handling site visits and creating bookings.',
      built: [
        'Site visit and client visit flows: QR scan to mark arrival with GPS, background meeting recording and outcome screens.',
        'Voice typing for remarks in Tamil, Tanglish and English.',
        'Booking from the layout map, and automatic booking source mapping from the visit.',
        'A site visit analysis screen that brings the web report to the phone.',
        'Attendance improvements, including limits on how old a location fix can be.',
        'Driver trip management with new API integrations.',
      ],
      how: [
        'Written in Kotlin with an MVVM architecture and coroutines.',
        'Talks to the platform APIs through Retrofit, with OTP sign-in.',
      ],
      challenge: '',
      result: '',
      stack: ['Kotlin', 'Android', 'Retrofit', 'Coroutines', 'MVVM'],
    },
    {
      slug: 'foundationchat',
      group: 'work',
      title: 'FoundationChat',
      type: 'iOS app',
      period: 'May – Jul 2026',
      commits: '49',
      summary:
        'The iOS staff app for MMS, with chat, attendance, bookings and site visits, built on the open-source FoundationChat project.',
      overview:
        'Started from the open-source SwiftUI chat app FoundationChat by Dimillian, then extended into a staff app that connects to the MMS platform.',
      built: [
        'Chat features: replies, reactions, voice messages, emoji keyboard, group creation and delivery tracking.',
        'Attendance, profile and home screens.',
        'Location tracking with a consent flow and push notification sync.',
        'Booking, site visit tracking, post-sales, land inspection and loan modules.',
        'Task management, project expenses and more reliable file uploads.',
        'Matching the behaviour of the Android app and web module.',
      ],
      how: [
        'Native SwiftUI app connected to the platform backend.',
        'Sign-in state kept in the Keychain, with cleanup on logout and reinstall.',
      ],
      challenge: '',
      result: '',
      stack: ['Swift', 'SwiftUI', 'iOS'],
    },
    {
      slug: 'autoenhance',
      group: 'more',
      title: 'AutoEnhance',
      type: 'AI web application',
      period: 'Feb – Mar 2026',
      commits: '51',
      summary:
        'AI photo enhancement for low-light and real estate images, with HDR merging, window pulling and sky replacement.',
      overview:
        'Property photos are often dark, with blown-out windows and dull skies. AutoEnhance lets a user upload photos and get corrected images back automatically.',
      built: [
        'Upload and results screens with drag and drop, progress tracking and a before/after comparison slider.',
        'HDR merging from multiple exposures, plus single-image enhancement for dark photos.',
        'Window pulling, image relighting and sky replacement with selectable sky types.',
        'White balance, brightness, contrast and noise reduction steps.',
        'An automatic pipeline that chains the steps, served through a FastAPI backend.',
      ],
      how: [
        'Next.js front end using Zustand and TanStack Query.',
        'Python backend organised in a clean-architecture layout.',
        'OpenCV and PyTorch models, packaged with Docker.',
        'Built to plug into web and automation platforms through real-time backend APIs.',
      ],
      challenge: '',
      result: '',
      stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'PyTorch', 'OpenCV', 'Docker'],
    },
    {
      slug: 'gate-guard',
      group: 'more',
      title: 'Gate Guard',
      type: 'Web application',
      period: '',
      commits: '',
      summary:
        'Employee management and gate security system with entry and exit control, attendance logging, reporting dashboards and payroll.',
      overview:
        'A system for a workplace to control who enters and leaves, and to use those records for attendance and payroll.',
      built: [
        'Monitoring and control of employee entry and exit.',
        'Attendance tracking with real-time logging.',
        'Reporting dashboards and a payroll management module.',
        'REST APIs with secure authentication between the front end and backend.',
      ],
      how: [],
      challenge: '',
      result: '',
      stack: ['Next.js', 'Node.js', 'PostgreSQL'],
    },
    {
      slug: 'asset-management',
      group: 'more',
      title: 'Asset Management',
      type: 'Web application',
      period: '',
      commits: '',
      summary:
        'Warehouse asset tracking from acquisition to disposal, with real-time status, location and assignment details and an inventory dashboard.',
      overview:
        'A system for a warehouse to follow every asset through its whole life: when it is acquired, where it is, who has it, what condition it is in, and when it is disposed of.',
      built: [
        'Asset registration for everything that comes into the warehouse.',
        'Real-time status tracking with location, condition and assignment details.',
        'An inventory dashboard for reporting.',
      ],
      how: [
        'PostgreSQL schema designed for efficient queries.',
        'Next.js front end with a Node.js backend.',
      ],
      challenge: '',
      result: '',
      stack: ['Next.js', 'Node.js', 'PostgreSQL'],
    },
  ],
  otherWork: [
    {
      title: 'Tamil astrology and marriage bio-data',
      description:
        'Worked on horoscope matching and bio-data PDF features for the web, and built screens for the mobile app.',
      tags: ['Next.js', 'Convex', 'Expo', 'Playwright'],
      link: '',
    },
    {
      title: 'Clinic management web app',
      description:
        'Contributed appointment booking and assistant workflows, plus responsive layout fixes.',
      tags: ['Next.js', 'React', 'TypeScript'],
      link: '',
    },
  ],
  education: {
    degree: 'Bachelor of Computer Science',
    school: "St. Joseph's College (Autonomous), Tiruchirappalli",
    years: '2021 – 2024',
  },
  certifications: ['Data Analyst, NoviTech R&D Pvt Ltd', 'Presentation with ChatGPT, Udemy'],
  spokenLanguages: ['English', 'Tamil'],
  email: 'mohamedsabeer6142@gmail.com',
  github: 'https://github.com/SafeerMohamed',
  linkedin: 'https://www.linkedin.com/in/mohamed-safeer-k-34709728b/',
}
