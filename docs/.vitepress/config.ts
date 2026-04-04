import { defineConfig } from 'vitepress';

export default defineConfig({
  title: '@job-search/tracker',
  description: 'A TypeScript library for tracking job applications',
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'API', link: '/api/' },
      { text: 'Advanced', link: '/advanced/id-strategies' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Introduction', link: '/guide/introduction' },
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Configuration', link: '/guide/configuration' },
        ],
      },
      {
        text: 'API Reference',
        items: [
          { text: 'JobTracker', link: '/api/' },
          { text: 'ApplicationService', link: '/api/applications' },
          { text: 'CompanyService', link: '/api/companies' },
          { text: 'AgencyService', link: '/api/agencies' },
          { text: 'ContactService', link: '/api/contacts' },
          { text: 'NoteService', link: '/api/notes' },
          { text: 'JobSourceService', link: '/api/job-sources' },
        ],
      },
      {
        text: 'Advanced',
        items: [
          { text: 'ID Strategies', link: '/advanced/id-strategies' },
          { text: 'Database Backends', link: '/advanced/database-backends' },
          { text: 'vCard Export', link: '/advanced/vcard' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-org/job-search' },
    ],
    footer: {
      message: 'Released under the MIT License.',
    },
  },
});
