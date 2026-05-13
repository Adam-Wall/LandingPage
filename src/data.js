export const profile = {
  name: 'Adam Wall',
  role: 'Senior Developer - MES',
  location: 'Chicago, Illinois',
  email: 'adam.wall.dev@gmail.com',
  phone: '319-538-3558',
  linkedin: 'https://www.linkedin.com/in/adam-wall123/',
  github: 'https://github.com/Adam-Wall/',
  website: 'https://adamwall.dev',
  summary:
    'I build practical manufacturing software: MES applications, REST APIs, real-time dashboards, database-backed workflows, and integrations between business systems and factory-floor devices.',
};

export const highlights = [
  { value: '500+', label: 'business users supported' },
  { value: '99.99%', label: 'application uptime focus' },
  { value: '$400M+', label: 'product-line revenue supported' },
  { value: '1,000+', label: 'quality checks digitized' },
];

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'TypeScript', 'C#', 'SQL', 'JavaScript', 'PHP'],
  },
  {
    title: 'Frameworks',
    items: ['Django', 'React', '.NET', 'Ignition SCADA'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Agile', 'CI/CD', 'Azure', 'Bitbucket', 'Azure DevOps'],
  },
  {
    title: 'Domains',
    items: ['MES', 'ERP', 'WMS', 'LIMS'],
  },
  {
    title: 'Protocols',
    items: ['HTTP/HTTPS', 'MQTT', 'OPC-UA', 'Modbus', 'BLE'],
  },
  {
    title: 'Systems',
    items: ['Windows', 'Oracle Linux 8', 'SQL databases', 'time-series data'],
  },
];

export const experience = [
  {
    company: 'G&W Electric',
    role: 'Senior Developer - MES',
    period: 'August 2023 - Present',
    points: [
      'Designed and implemented greenfield React and Django applications for manufacturing execution workflows.',
      'Built REST APIs and standardized integration methods for scheduling, work-order transactions, material picks, and dispatches.',
      'Designed highly available SQL and time-series data stores supporting throughput up to 30 messages per second.',
      'Created real-time desktop, mobile, and dashboard applications with caching and secure Active Directory/Azure authentication.',
      'Digitized more than 1,000 quality checks with version control and dynamic routing, reducing quality issues by 15%.',
    ],
  },
  {
    company: 'CommScope Inc.',
    role: 'Test Engineer',
    period: 'May 2020 - July 2023',
    points: [
      'Completed a legacy LIMS modernization and migration to a modern JavaScript codebase supporting seven labs globally.',
      'Designed a greenfield laboratory test data management system in C# for real-time reporting from custom equipment.',
      'Built TypeScript and React analysis tools that improved utilization tracking and increased lab efficiency by 7%.',
      'Improved Azure DevOps and bug-tracking workflows, raising response speed to failure modes by 200%.',
    ],
  },
];

export const projects = [
  {
    title: 'adamwall.dev',
    meta: 'React, AWS, CloudFront, S3',
    description:
      'A personal portfolio and writing home built as a static React site for CDN-backed delivery through CloudFront.',
  },
  {
    title: 'Manufacturing Quality Workflows',
    meta: 'Django, React, SQL, Ignition SCADA',
    description:
      'Digital quality-control workflows with versioned checks, dynamic routing, real-time dashboards, and traceable production context.',
  },
  {
    title: 'Laboratory Data Platform',
    meta: 'C#, TypeScript, React, Azure DevOps',
    description:
      'Modernized lab systems for data capture, utilization reporting, and failure tracking across a global test organization.',
  },
];

export const blogPosts = [
  {
    slug: 'mes-software-that-operators-trust',
    title: 'MES Software Operators Can Trust',
    date: 'Draft',
    category: 'Manufacturing Software',
    readTime: '4 min read',
    excerpt:
      'Reliable factory software starts with predictable workflows, clear recovery paths, and screens that respect the pace of production.',
    body:
      'The best MES applications fade into the rhythm of the floor. They make the next action obvious, preserve context when something goes wrong, and give support teams enough evidence to fix issues without slowing production down.',
  },
  {
    slug: 'integrations-as-product-surface',
    title: 'Treating Integrations Like Product Surface',
    date: 'Draft',
    category: 'Systems Design',
    readTime: '5 min read',
    excerpt:
      'Scheduling, material movement, dispatching, and quality data are not background plumbing when people rely on them every shift.',
    body:
      'An integration is still a user experience. When an ERP transaction fails, someone has to understand why, recover safely, and keep the business moving. That means integration design needs observability, consistent contracts, and plain-language failure modes.',
  },
  {
    slug: 'quiet-dashboard-design',
    title: 'Quiet Dashboard Design for Busy Teams',
    date: 'Draft',
    category: 'Frontend',
    readTime: '3 min read',
    excerpt:
      'Operational dashboards work best when they make exceptions stand out and let healthy systems stay quiet.',
    body:
      'A good dashboard does not shout all the time. It creates hierarchy, makes stale data visible, and helps teams separate noise from action. In manufacturing, that usually matters more than decoration.',
  },
];
