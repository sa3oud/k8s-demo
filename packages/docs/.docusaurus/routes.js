import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '117'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', 'c26'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '098'),
            routes: [
              {
                path: '/components/avatar',
                component: ComponentCreator('/components/avatar', 'b23'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/components/badge',
                component: ComponentCreator('/components/badge', '51f'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/components/button',
                component: ComponentCreator('/components/button', '92c'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/components/card',
                component: ComponentCreator('/components/card', '4a6'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/components/chip',
                component: ComponentCreator('/components/chip', 'f28'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/components/input',
                component: ComponentCreator('/components/input', '2c7'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/intro',
                component: ComponentCreator('/intro', '32d'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/tokens/colors',
                component: ComponentCreator('/tokens/colors', '9e8'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/tokens/spacing',
                component: ComponentCreator('/tokens/spacing', '30f'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/tokens/typography',
                component: ComponentCreator('/tokens/typography', 'b69'),
                exact: true,
                sidebar: "docs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
