---
title: Agent Readiness
sidebar_label: Agent Readiness
description: See how AI agents get on when they try to book you, and check whether your website lets them in, on the Traffic page.
---

:::info Beta
Agent readiness is part of the **Reports** beta, together with the [Report page and caught vs missed](/help/traffic/caught-vs-missed) and [CSV download and share links](/help/traffic/overview#download-a-csv-and-share-the-report). Reports is turned on account by account, all of it at once. Contact [support](/help/support) to have it enabled.
:::

More people now ask an AI assistant, such as ChatGPT or Claude, to find a business and book it for them. The assistant then opens a browser and works through your website on that person's behalf. **Agent readiness** shows two things: how those AI agents got on when they tried to book you, and whether your website is set up so they can get in and read it.

## Find it

1. In Studio, open the **Traffic** page for an app (a single location).
2. Scroll past **AI agents** to **Agent readiness**, just above **Crawlers**.

It has two cards: **AI agents booking** and **Site readiness**. The section is on an app's Traffic page only, not on the organization Traffic page or a shared Traffic link.

## What counts as an AI agent

An AI agent is a browser acting for one person, right now. XAPP counts a visit as an agent when the browser says so in its user agent (for example `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Google-Agent` or `MistralAI-User`), when the request is signed by an AI provider, or when it looks like an automated browser rather than a person's.

Crawlers that read sites to train or index a model, such as GPTBot, ClaudeBot or PerplexityBot, are **not** agents. They are counted under **Crawlers**. An agent that never loads your chat or form widget can't be seen, so it isn't counted.

## AI agents booking

This card follows every AI agent that tried to book you in the date range you chose at the top of the Traffic page. The device filter does not apply to it.

The summary line puts it in one sentence, for example:

> AI agents tried to book you 9 times: 7 got stuck on your contact form, 2 booked through your XAPP page.

When no agent tried, it says **No AI agents tried to book you in this date range.**

### The booking steps

Each agent visit goes through these steps. A visit is counted once, at the furthest point it reached.

| Step | What it means |
|---|---|
| **Tried** | The agent started to book: it opened your XAPP booking page or form, or it used a form or scheduler on your own website. |
| **XAPP page steps reached** | For agents on your XAPP booking page, how many reached each step of the form, shown as `Step visitors → Step visitors`. The numbers fall as agents drop out. |
| **Booked** | The agent finished: it submitted your XAPP booking page, submitted a form on your site, or booked through a scheduler on your site. The summary splits these into **booked through your XAPP page** and **booked on your site**. |
| **Stuck** | The agent tried but never booked. |
| **Errors** | The agent hit an error on your XAPP booking page, such as a field it couldn't fill in. |
| **Stopped at** | Where the stuck agents gave up: **Your contact form** (a form on your own site), or **XAPP page:** and the step they stopped on (**Opened** means they never got past the first step). The number in brackets is how many stopped there. |

The table has one row per agent, named by its user agent (for example **ChatGPT-User** or **Claude-User**). Some rows have a descriptive name instead:

| Name | What it is |
|---|---|
| ChatGPT agent (signed) | ChatGPT's agent, identified by its signed requests |
| Unbranded Chromium (possible agent) | A Chrome-based browser with no brand, typical of agents |
| Automated browser (webdriver) | A browser driven by automation software |
| Fake Chrome (no client hints) | A browser that claims to be Chrome but doesn't behave like it |
| Unnamed | An agent that gave no name |

### Reading it

- **Many stuck on your contact form.** Agents reach your own form but can't finish it. Point them at your XAPP booking page instead, for example with a Book button from the [form widget](/help/channels/form-widget), and check the site readiness below.
- **Stuck at one XAPP page step.** Look at that step of your booking form. A required field with unusual choices, or a question with no clear answer, is the usual cause.
- **Errors.** The agent tried to submit and the form refused. Check required fields on that step.

If an agent visited more often than can be read at once, a note says **More agent visits than are read: the counts cover part of the date range.** Choose a shorter date range to see all of it.

## Site readiness

This card checks your website, live, each time you open the Traffic page. It uses the **website** set for the business in Studio and checks its home page. If no website is set, it says so and checks nothing.

It runs five checks. Each one shows **Pass**, **Fix** or **Unknown**, with a sentence that says what was found. The summary counts the checks that pass, for example **4 of 5 checks pass.** A check marked Unknown, because the site didn't answer in time, is left out of the count.

| Check | What it tests | What a failing result means | What to change |
|---|---|---|---|
| **robots.txt** | Whether your `robots.txt` blocks the whole site to the main AI crawlers and agents: GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, PerplexityBot, Perplexity-User and Google-Extended. No `robots.txt` at all passes. | The named agents are told not to read any of your site, so they won't find or book you. | Remove the `Disallow: /` rule for those user agents, or allow the pages you want them to use. |
| **Firewall (Cloudflare)** | Loads your home page once as a normal browser and once as an AI agent, and compares them. | Your firewall or CDN shows agents a challenge page or an error (such as 403) instead of your site. | In Cloudflare (or your firewall), stop challenging verified AI agents, for example by allowing them in your bot rules. |
| **llms.txt** | Whether your site has an `llms.txt` file at its root (`https://yoursite.com/llms.txt`). | There is no `llms.txt`, it is empty, or your site answers with a normal web page instead. | Add an `llms.txt`: a short plain-text summary of your business, your services and the pages that matter, for AI tools to read. |
| **LocalBusiness schema** | Whether your home page describes the business with schema.org `LocalBusiness` markup (or a type of it, such as `Plumber` or `HVACBusiness`), in JSON-LD or microdata. | Agents can't reliably read your name, address, phone and service area from the page. | Add LocalBusiness structured data to the home page. Most site builders and SEO plugins can add it. |
| **Readable without JavaScript** | Whether the words on your home page are in its HTML, so an agent that doesn't run JavaScript still sees content. The page needs at least 40 words. | Without JavaScript the page is nearly empty, so many agents see nothing. | Turn on server-side rendering or pre-rendering in your site builder, or put the key text in the page itself. |

**Your site could not be checked.** means none of the checks could load the site, for example because it timed out. Try again later, and check that the website set for the business is right.

## The weekly traffic email

When Reports is turned on, the weekly traffic email also has an **AI agents** section for each location, with the same **Tried to book** sentence for the past week and a **Site readiness** line that names what to fix.

## Related

- [AI agent discovery](/docs/ai-agents/ai-agent-discovery): how AI agents find your business and talk to it directly.
- [Filter by device](/help/traffic/filter-by-device) and [Action bar clicks](/help/traffic/action-bar-clicks), also on the Traffic page.
