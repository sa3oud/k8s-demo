import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';

const config: Config = {
  title: 'BonoboLab Design System',
  tagline: 'Sophisticated, elevated component library',
  url: 'http://design-system.local',
  baseUrl: '/',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      {
        docs: { sidebarPath: './sidebars.ts', routeBasePath: '/' },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],

  themeConfig: {
    colorMode: { defaultMode: 'dark', disableSwitch: false },
    navbar: {
      title: '◈ BonoboLab DS',
      items: [
        { type: 'docSidebar', sidebarId: 'docs', label: 'Components', position: 'left' },
        { href: 'http://localhost:6006', label: 'Storybook', position: 'right' },
      ],
    },
    prism: { theme: prismThemes.dracula },
  },
};

export default config;
