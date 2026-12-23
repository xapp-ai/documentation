---
title: Traffic Analytics
sidebar_label: Traffic Analytics
slug: /traffic
description: See who visits your website, people, AI agents and crawlers, where they came from, and what they did, on the Traffic page.
---

The **Traffic** page shows who visits your website: the people, the AI agents browsing for a person, and the crawlers. For each it shows where they came from, the pages they loaded, the devices they used, and how many of them sent a form or a chat.

The counts come from your XAPP widget: every page that loads the widget reports its visit, so Traffic covers only the pages where your widget is installed.

## Open the Traffic page

- **One location:** in Studio, open the app and choose **Traffic** in its menu.
- **Your organization:** choose **Traffic** in the organization menu to see every location together, with a **By business** table that has a row per location. Click a location's name to open its own Traffic page. An organization with a single location has no organization Traffic page: use the location's page.

Where the consolidated report is turned on (beta), the organization's Traffic page is the **Traffic** tab of **Report**.

Pick the dates with the date filter at the top. The page opens on the last 30 days. A range can be up to a year long; for a longer range the page shows its most recent year and says so.

The page's address keeps the dates and any filters, so a link you copy or bookmark opens the same view.

The filter bar under the title narrows the whole page by source, visitor type, widget, page, UTM campaign, new or returning visitors, ad click and device. See [Filter Traffic](/help/traffic/filter-by-device).

## People, AI agents and crawlers

Each visit is placed in one of three groups:

| Group | Who it is |
|---|---|
| **People** | People browsing your site. Every bot, agent and crawler is left out. |
| **AI agents** | AI assistants browsing your site for a person right now, such as Google-Agent, ChatGPT agent, ChatGPT-User or Meta Muse. Each one is a potential customer who never shows up as a person's visit. |
| **Crawlers** | Search and AI crawlers, Google's booking crawler, headless browsers, and the XAPP Crawler that reads your site to keep your assistant up to date. |

A visit is placed from what its browser sends: its user agent, the browser hints it does or does not send, a signature some AI agents add to prove who they are, and signs of an automated browser that the widget checks on the page. A visit that matches none of these counts as a person.

Crawlers are counted only when they load the widget, so only crawlers that run JavaScript appear. Most search and AI indexers read your page without running it, so they are not counted here.

## The cards and the chart

The four cards at the top count the date range:

| Card | What it counts |
|---|---|
| **People** | Distinct people. Someone who loads ten pages, or comes back next week, counts once. |
| **Visits** | Visits by people. A visit ends after 30 minutes without a page view, so one person can make several. |
| **AI agents** | Distinct AI agents browsing for a person. |
| **Crawlers** | Every crawler, the XAPP Crawler included. |

Under each number, the change from the period before shows how this range compares with the range of the same length just before it. For the last 30 days, that is the 30 days before them.

**Visitors per day** charts people, AI agents and crawlers for each day of the range, stacked. The XAPP Crawler has its own color in the chart so you can tell it apart; everywhere else it counts as a crawler.

## People

The **People** section breaks down your human visitors. Each table shows its first ten rows; open it to see the rest.

| Table | What it shows |
|---|---|
| **Traffic sources** | Where people came from: Google search, Google Business Profile / Maps, Google Ads, Facebook, Instagram, other social networks, AI assistants, other search engines, email, other websites, or direct (no referrer). With the visitors from the period before and the form submits from each source. |
| **Pages visited** | Each page people loaded, linked to the live page, with its visitors and its form and chat submits. Organization and location pages only. |
| **Devices** | Mobile, tablet and desktop, with each one's share of visitors and its form and chat submits. To narrow the whole page to one device, add a **Device** filter: see [Filter Traffic](/help/traffic/filter-by-device). |
| **Action bar clicks** | Clicks on each button of your chat widget's action bar. See [Action bar clicks](/help/traffic/action-bar-clicks). |
| **Top cities** | Where people are, from each visitor's IP address, with the period before and the form submits from each city. When your location has an address, a **Service area** column marks each city in or out of your area, and a line above the table says what share of the people who could be placed were within that distance of your business. |
| **UTM campaigns** | Visits tagged with UTM parameters, grouped by source, then medium, then campaign, each with its total. It opens with one row per source; click a row to open what is under it. See [UTM campaigns](/help/traffic/filter-by-device#utm-campaigns). |
| **Ad clicks** | Visits that arrived from an ad click on Google Ads, Meta Ads or Microsoft Ads. |
| **Referred by AI assistants** | People who arrived from an AI assistant such as ChatGPT, Gemini, Perplexity or Copilot, by assistant. |

A city comes from the visitor's IP address, using GeoLite2 data created by MaxMind. Read it as about where a person is, not an address: it is right for most home and office connections and often wrong on a phone, which can show the carrier's city.

A visit gets its source from the website that sent it. Moving between pages on your own site is not a source, and a Google Business Profile link tagged as your profile's website counts as **Google Business Profile / Maps**.

## AI agents

The **AI agents** section lists each agent with its **Operator**, its **Type**, its visitors and its form and chat submits, then the pages AI agents loaded, and their UTM campaigns and ad clicks. Some agents are named from what they did rather than who they said they were, for example **Unbranded Chromium (possible agent)** or **Automated browser (webdriver)**.

## Crawlers

The **Crawlers** section lists each crawler by name with its **Operator**, its **Type** and its visitors, the XAPP Crawler among them (operator **XAPP**, type **Our own crawler**).

## Visits with no web address

Sometimes your widget loads on a page that isn't on a website. When that happens in the date range, a **Visits with no web address** section below **Crawlers** counts those visits by kind of page, with people, AI agents and crawlers in separate columns. The section appears on organization and location pages, and is hidden when there are none.

| Kind of page | What it means |
|---|---|
| **File on a computer** | A copy of a page opened from a disk instead of a website. |
| **Test site (localhost or an IP address)** | A copy of a site running on someone's own computer or server, usually someone building or testing it. These also appear in **Pages visited**. |
| **Blank page** | An empty browser page that a script loaded the widget into, usually an automated browser. |
| **Embedded preview frame** | A frame written into another page, such as a website builder's preview. |
| **Other page with no address** | Any other page without a web address, such as a browser extension's. |
| **Not recorded** | The widget did not say what page it was on, or the visit is from before Studio began recording the kind of page. |

These are usually crawlers or someone testing, and there is nothing to fix.

## Who runs each agent and crawler, and what it is for

The **Operator** column names the company that runs an agent or crawler, such as Google, OpenAI, Anthropic, Microsoft, Meta, Perplexity or Apple. The **Type** column says what it is for:

| Type | What it does | What it means for you |
|---|---|---|
| **Browsing agent** | An AI agent browsing your site for a person right now, such as ChatGPT agent or Google-Agent. | A potential customer, acting through an AI. |
| **AI assistant fetch** | An AI assistant reading a page because a person asked it to, such as ChatGPT-User. | Someone asked an assistant about you. |
| **AI search** | An AI search engine's indexer, such as OAI-SearchBot or PerplexityBot. | Decides whether AI search can find and cite your site. |
| **AI training** | A crawler that collects pages to train AI models, such as GPTBot or ClaudeBot. | No direct benefit to you. |
| **Search engine** | A search engine's crawler, such as Googlebot or Bingbot. | Decides how you show in search results. |
| **SEO tool** | A crawler from an SEO service, such as Ahrefs or Semrush. | Someone, perhaps a competitor, is analysing sites. |
| **Link preview** | A fetch that builds the preview card when your link is shared in an app such as Slack or X. | Someone shared a link to your site. |
| **Platform service** | A fetch by a platform for one of its own services, such as Google checking your booking page for Reserve with Google or verifying your business links. | Usually routine. |
| **Automation** | A general automated browser or script. | Usually routine. |

An agent or crawler that isn't in our list shows a dash (**—**) in both columns. A product variant takes its family's entry, so **Googlebot-Image** shows as Google, Search engine. The list is built from each operator's own published documentation of its crawlers, and the columns describe your traffic for any date range, including visits from before they were added.

## When each kind of data starts

Studio began recording parts of the page on different dates. A range that starts earlier shows these tables from their start date on.

| Data | Recorded from |
|---|---|
| Pages visited | October 29, 2026 |
| Visits (before this, a person counts one visit a day) | October 31, 2026 |
| Devices, UTM campaigns and ad clicks | November 17, 2026 |
| Traffic sources and cities | November 18, 2026 |

On the free traffic-only plan, the Traffic page keeps the last 90 days.

## Download a CSV and share the report

:::info Beta
CSV download and share links are part of the **Reports** beta, together with the [Report page and caught vs missed](/help/traffic/caught-vs-missed) and [agent readiness](/help/traffic/agent-readiness). Reports is turned on account by account, all of it at once. Contact [support](/help/support) to have it enabled.
:::

On a location's Traffic page, two buttons next to the date filter export the report: **Download CSV** and **Share**.

### Download the report as a CSV

1. Open the location's **Traffic** page and choose the dates.
2. Click **Download CSV**.

The file covers the dates on the page. It is one table, a row per number, with these columns:

| Column | What it holds |
|---|---|
| `location` | The location's name. |
| `start_date`, `end_date`, `time_zone` | The range and the time zone its days are cut in. |
| `section` | The part of the report: `summary`, `sources`, `contact_attempts`, `contacts_by_source`, `slipped_away` or `ai_referrals`. |
| `name` | The row within the section, such as a source or an assistant. Empty for totals. |
| `metric`, `value` | The number and its value, such as `people`, `visits`, `ai_agents`, `crawlers` or `visitors`. |

Because the location and dates repeat on every row, files from several locations can be stacked into one spreadsheet, and a pivot table gets back any view. A section the report could not read is left out rather than written as zeros.

### Share a read-only link

A share link opens the location's traffic report for anyone who has it, without signing in. They can change the dates and nothing else.

To make a link:

1. On the location's **Traffic** page, click **Share**.
2. Choose how long the link lasts: **7 days**, **30 days**, **90 days** or **Never expires**.
3. Click **Create link**.
4. Click **Copy** and send the link. Copy it now: the address is shown only once, when it is made.

The same window lists every link made for the location with when it was created, when it expires and whether it is **Active**, **Expired** or **Revoked**. To stop a link working, click **Revoke** next to it. A revoked or expired link opens a page that says the link isn't available.

The report shows everything on the location's Traffic page, including visitors' cities, traffic sources and the pages they visited, so share a link only with people who should see that. A location can have up to 20 active links at once. Only people who can change the location in Studio can make or revoke its links.

## Related

- [Filter Traffic](/help/traffic/filter-by-device)
- [Action bar clicks](/help/traffic/action-bar-clicks)
- [XAPP Analyst](/help/analyst): ask questions about your traffic in plain language.
