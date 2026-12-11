<a href="https://renderlint.yitec.net"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg"><img src="assets/header-light.svg" alt="Hi, I'm Anh. I build tools that check what your users actually see. Creator of renderlint." width="100%"></picture></a>

<p align="center">
  <a href="https://renderlint.yitec.net"><img src="https://img.shields.io/badge/renderlint.yitec.net-0d1117?style=for-the-badge&logo=googlechrome&logoColor=white" alt="renderlint.yitec.net"></a>
  <a href="https://github.com/ngocanhnckh/renderlint"><img src="https://img.shields.io/github/stars/ngocanhnckh/renderlint?style=for-the-badge&logo=github&label=renderlint&color=0d1117&labelColor=0d1117" alt="renderlint stars"></a>
  <a href="https://www.npmjs.com/package/@yitec/renderlint"><img src="https://img.shields.io/npm/v/@yitec/renderlint?style=for-the-badge&logo=npm&color=cb3837&labelColor=0d1117" alt="@yitec/renderlint on npm"></a>
  <a href="https://github.com/ngocanhnckh?tab=followers"><img src="https://img.shields.io/github/followers/ngocanhnckh?style=for-the-badge&logo=github&color=0d1117&labelColor=0d1117" alt="Followers"></a>
</p>

### Building: [renderlint](https://github.com/ngocanhnckh/renderlint)

**A linter for the rendered UI.** It opens your app in a real browser at phone, tablet and desktop widths, finds the visual defects coding agents ship (text spilling out of cards, invisible text in dark mode, pages that scroll sideways, buttons hidden under other elements) and fails the build until they're fixed. Each finding names the element, the source file, an annotated screenshot and a concrete fix, in plain text an agent can act on. Works with any web framework.

<a href="https://github.com/ngocanhnckh/renderlint"><img src="assets/renderlint-terminal.svg" width="100%" alt="renderlint run on a landing page: 22 errors and 7 warnings, each with the element and a fix"></a>

```bash
npx -y @yitec/renderlint http://localhost:3000
```

[Website](https://renderlint.yitec.net) · [Get started](https://renderlint.yitec.net/get-started/) · [Rules](https://renderlint.yitec.net/rules/) · [Blog](https://renderlint.yitec.net/blog/)

### Fixed upstream

Alongside renderlint I fix layout bugs on the websites and docs of open-source projects: pages that scroll sideways on phones, menus that run off the screen, tables that don't fit. **20 fixes have landed so far, in projects with more than 657k GitHub stars between them**, including Meta, GitHub, Cloudflare and Sentry. Each tile links to the pull request.

<p align="center">
<a href="https://github.com/react/react-native-website/pull/5349"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/react-native-dark.svg"><img src="assets/fixed/react-native-light.svg" alt="React Native, 127k stars" width="150" height="150"></picture></a>
<a href="https://github.com/ant-design/ant-design/pull/59920"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/ant-design-dark.svg"><img src="assets/fixed/ant-design-light.svg" alt="Ant Design, 101k stars" width="150" height="150"></picture></a>
<a href="https://github.com/gohugoio/hugoDocs/pull/3860"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/hugo-dark.svg"><img src="assets/fixed/hugo-light.svg" alt="Hugo, 91k stars" width="150" height="150"></picture></a>
<a href="https://github.com/getsentry/sentry-docs/pull/20951"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/sentry-dark.svg"><img src="assets/fixed/sentry-light.svg" alt="Sentry, 46k stars" width="150" height="150"></picture></a>
<a href="https://github.com/preactjs/preact-www/pull/1462"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/preact-dark.svg"><img src="assets/fixed/preact-light.svg" alt="Preact, 39k stars" width="150" height="150"></picture></a>
<br>
<a href="https://github.com/istio/istio.io/pull/17894"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/istio-dark.svg"><img src="assets/fixed/istio-light.svg" alt="Istio, 39k stars" width="150" height="150"></picture></a>
<a href="https://github.com/mantinedev/mantine/pull/9447"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/mantine-dark.svg"><img src="assets/fixed/mantine-light.svg" alt="Mantine, 32k stars" width="150" height="150"></picture></a>
<a href="https://github.com/statelyai/docs/pull/536"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/xstate-dark.svg"><img src="assets/fixed/xstate-light.svg" alt="XState, 31k stars" width="150" height="150"></picture></a>
<a href="https://github.com/ruby/www.ruby-lang.org/pull/4083"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/ruby-dark.svg"><img src="assets/fixed/ruby-light.svg" alt="Ruby, 24k stars" width="150" height="150"></picture></a>
<a href="https://github.com/ember-learn/ember-website/pull/1231"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/ember-dark.svg"><img src="assets/fixed/ember-light.svg" alt="Ember, 23k stars" width="150" height="150"></picture></a>
<br>
<a href="https://github.com/11ty/docs/pull/2411"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/eleventy-dark.svg"><img src="assets/fixed/eleventy-light.svg" alt="Eleventy, 20k stars" width="150" height="150"></picture></a>
<a href="https://github.com/adonisjs/v7-docs/pull/111"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/adonisjs-dark.svg"><img src="assets/fixed/adonisjs-light.svg" alt="AdonisJS, 19k stars" width="150" height="150"></picture></a>
<a href="https://github.com/Effect-TS/website/pull/1700"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/effect-dark.svg"><img src="assets/fixed/effect-light.svg" alt="Effect, 18k stars" width="150" height="150"></picture></a>
<a href="https://github.com/meta/infer/pull/2341"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/infer-dark.svg"><img src="assets/fixed/infer-light.svg" alt="Infer, 16k stars" width="150" height="150"></picture></a>
<a href="https://github.com/nuxt/ui/pull/7445"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/nuxt-ui-dark.svg"><img src="assets/fixed/nuxt-ui-light.svg" alt="Nuxt UI, 7.1k stars" width="150" height="150"></picture></a>
<br>
<a href="https://github.com/chakra-ui/panda/pull/4110"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/panda-css-dark.svg"><img src="assets/fixed/panda-css-light.svg" alt="Panda CSS, 6.3k stars" width="150" height="150"></picture></a>
<a href="https://github.com/react/metro/pull/2315"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/metro-dark.svg"><img src="assets/fixed/metro-light.svg" alt="Metro, 5.7k stars" width="150" height="150"></picture></a>
<a href="https://github.com/cloudflare/cloudflare-docs/pull/35838"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/cloudflare-docs-dark.svg"><img src="assets/fixed/cloudflare-docs-light.svg" alt="Cloudflare Docs, 5.6k stars" width="150" height="150"></picture></a>
<a href="https://github.com/meta/buck2/pull/1682"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/buck2-dark.svg"><img src="assets/fixed/buck2-light.svg" alt="Buck2, 4.6k stars" width="150" height="150"></picture></a>
<a href="https://github.com/github/choosealicense.com/pull/1416"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/fixed/choosealicense-com-dark.svg"><img src="assets/fixed/choosealicense-com-light.svg" alt="choosealicense.com, 4.3k stars" width="150" height="150"></picture></a>
</p>

### Also building

- [**1milliondollarwebsiteskill**](https://github.com/ngocanhnckh/1milliondollarwebsiteskill): an agent skill that researches design trends, gets a moodboard signed off, then builds a premium, scroll-driven website.

### Toolbox

<p align="left">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=ts%2Cjs%2Cpython%2Cnodejs%2Creact%2Cnextjs%2Chtml%2Ccss%2Ctailwind%2Ccs%2Cflutter%2Cdocker%2Cpostgres%2Ccloudflare%2Clinux&theme=dark"><img src="https://skillicons.dev/icons?i=ts,js,python,nodejs,react,nextjs,html,css,tailwind,cs,flutter,docker,postgres,cloudflare,linux&theme=light" alt="TypeScript, JavaScript, Python, Node.js, React, Next.js, HTML, CSS, Tailwind, C#, Flutter, Docker, PostgreSQL, Cloudflare, Linux"></picture>
</p>

### Activity

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="assets/stats/stats-dark.svg"><img src="assets/stats/stats-light.svg" alt="GitHub stats" height="170"></picture>
  <picture><source media="(prefers-color-scheme: dark)" srcset="assets/stats/langs-dark.svg"><img src="assets/stats/langs-light.svg" alt="Top languages" height="170"></picture>
</p>
<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com/?user=ngocanhnckh&theme=github-dark-blue&hide_border=true&border_radius=12&disable_animations=true&hide_current_streak=true"><img src="https://streak-stats.demolab.com/?user=ngocanhnckh&theme=default&hide_border=true&border_radius=12&disable_animations=true&hide_current_streak=true" alt="GitHub streak" height="170"></picture>
</p>
<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ngocanhnckh/ngocanhnckh/output/github-snake-dark.svg"><img src="https://raw.githubusercontent.com/ngocanhnckh/ngocanhnckh/output/github-snake.svg" alt="A snake eating my contribution graph" width="100%"></picture>
</p>
