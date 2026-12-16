import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Guardian Connector Documentation",
  tagline: "",
  favicon: "img/favicon.ico",

  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        type: "image/svg+xml",
        href: "/img/guardian-symbol.svg",
      },
    },
    // Preload the Latin brand fonts (see src/css/fonts.css) to reduce font flash.
    ...[
      "/fonts/montserrat-latin-wght-normal.woff2",
      "/fonts/roboto-condensed-latin-wght-normal.woff2",
    ].map((href) => ({
      tagName: "link",
      attributes: {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        crossorigin: "anonymous",
        href,
      },
    })),
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://docs.guardianconnector.net/",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "ConservationMetrics", // Usually your GitHub org/user name.
  projectName: "gc-docs", // Usually your repo name.

  onBrokenLinks: "throw",

  plugins: [
    require.resolve("docusaurus-lunr-search"),
    "docusaurus-plugin-goatcounter",
  ],

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
    // future.v4 turns these off. The docs still use {#heading-ids} and <!-- truncate -->.
    mdx1Compat: {
      comments: true,
      admonitions: true,
      headingIds: true,
    },
  },
  themes: ["@docusaurus/theme-mermaid"],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/", // Serve the docs at the site's root
          sidebarPath: "./sidebars.ts",

          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/ConservationMetrics/gc-docs/tree/main",
          tags: "tags.yaml",
        },
        blog: {
          path: "whats-new",
          routeBasePath: "whats-new", // Removed the leading slash (best practice)
          blogTitle: "What's New",
          blogDescription: "Guardian Connector updates and news.",
          blogSidebarCount: "ALL",
          blogSidebarTitle: "All Updates",
          postsPerPage: 10,
        },
        theme: {
          customCss: ["./src/css/fonts.css", "./src/css/custom.css"],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    goatcounter: {
      code: "guardianconnector",
    },
    image: "img/cmi-social-card.jpg",
    navbar: {
      title: "Documentation",
      logo: {
        alt: "Guardian Connector",
        src: "img/guardian-logo.svg",
        srcDark: "img/guardian-logo-red-symbol-white-text.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "overviewSidebar",
          position: "left",
          label: "Overview",
        },
        {
          type: "docSidebar",
          sidebarId: "referenceSidebar",
          position: "left",
          label: "Reference",
        },
        {
          type: "docSidebar",
          sidebarId: "guidesSidebar",
          position: "left",
          label: "Guides & Tutorials",
        },
        {
          to: "/whats-new/",
          label: "What's New",
          position: "left", // You can change this to 'right' if you prefer
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ConservationMetrics/gc-docs",
          className: "footer-github-link",
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Conservation Metrics, Inc. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
