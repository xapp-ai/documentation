# Website

This website is built using [Docusaurus 2](https://v2.docusaurus.io/), a modern static website generator.

## Installation

```console
yarn install
```

`@xapp/chat-widget-components` is not public on npm, so its built `dist` is vendored under
`vendor/chat-widget-components` as a `file:` dependency (CI installs without an npm token, and
Renovate does not update it). To update it, build or install the version you want from
XappMedia/chat-widget, copy its `dist`, `LICENSE` and the runtime fields of its `package.json`
into that folder, and run `yarn install`.

## Local Development

```console
yarn start
```

This command starts a local development server and open up a browser window. Most changes are reflected live without having to restart the server.

## Build

```console
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

A merge to `main` publishes the site. `.github/workflows/deploy.yml` builds it on every pull
request (a broken link or a build error fails the PR) and, on a push to `main`, deploys the build
to GitHub Pages at https://documentation.xapp.ai. **Merged means live** within a few minutes; no
one runs `yarn deploy` any more.

Every build serves a marker saying which commit it was built from:
https://documentation.xapp.ai/version.json (`{ commit, committedAt, builtAt }`), and a
`<meta name="docs-build">` tag on every page (`plugins/build-marker`). To check a change is live,
compare `commit` with the merge commit on `main`.

Repository settings this relies on: Pages source is **GitHub Actions**, and `main` requires the
`build` check before merging.

## Feature documentation

A product feature is not done until it is documented here. The feature's issue carries an
acceptance criterion that checks this site, and the page is written in its own PR in this repo,
merged in the same wave as the feature or after it.

Where pages go:

| What | Where | Sidebar |
|---|---|---|
| How a customer uses a feature in Studio, the widgets or the booking page (help articles) | `help/<section>/<page>.md`, e.g. `help/leads/`, `help/channels/`, `help/integrations/`, `help/ai/` | `sidebars-help.js` |
| Installing the widgets on a site builder or framework | `help/install/` | `sidebars-help.js` (Installation Guides) |
| Technical and developer documentation (APIs, channels, the platform) | `docs/<section>/` | `sidebars-adv.js` |
| Release notes | `docs/release-notes/` | `sidebars-adv.js` |

A new page needs front matter (`title`, and `sidebar_label` when the title is long) and an entry
in the matching sidebar, or it builds but cannot be found.

**Features behind a flag (beta).** Document them when the code merges, not when the flag comes
off. The page opens with this note, and the change that removes the flag also removes the note:

```md
:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::
```

**The All Features page** (`help/features.md`) is generated: do not edit it by hand. It comes from
the feature directory in the dev-workspace repo and lists a feature once its page is in this repo.
Regenerate it from a checkout of dev-workspace with
`node development-dashboard/tools/features-index.js --docs <this checkout>`, and commit the result.

**Writing rules.**

- Technical and neutral: describe what the feature does and how to use it.
- No customer names, and no business names taken from leads or transcripts.
- No internal issue or PR numbers, no test status, no internal project names.
- Describe Studio as a customer sees it: the page, the section, the exact labels on screen.
