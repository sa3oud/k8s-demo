/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Components',
      items: ['components/button', 'components/badge', 'components/card', 'components/avatar', 'components/chip', 'components/input'],
    },
    {
      type: 'category',
      label: 'Tokens',
      items: ['tokens/colors', 'tokens/typography', 'tokens/spacing'],
    },
  ],
};
module.exports = sidebars;
