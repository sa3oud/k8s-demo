// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'BonoboLab Design System',
  tagline: 'Sophisticated, elevated components',
  url: 'http://design-system.local',
  baseUrl: '/',
  organizationName: 'northdigital',
  projectName: 'k8s-design-system',
  themeConfig: {
    colorMode: { defaultMode: 'dark', disableSwitch: false },
    navbar: {
      title: '⬢ BonoboLab DS',
      items: [
        { to: '/docs/intro', label: 'Docs', position: 'left' },
        { to: '/docs/components/button', label: 'Components', position: 'left' },
        { to: '/docs/tokens/colors', label: 'Tokens', position: 'left' },
        { href: 'http://localhost:6006', label: 'Storybook', position: 'right' },
      ],
    },
    prism: { theme: themes.dracula },
  },
  presets: [
    ['classic', {
      docs: { sidebarPath: require.resolve('./sidebars.js') },
      theme: { customCss: require.resolve('./src/css/custom.css') },
    }],
  ],
};

module.exports = config;
