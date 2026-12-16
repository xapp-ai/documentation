---
title: Your AI Readiness Score on The Right Pro
sidebar_label: AI Readiness Score
description: What the AI readiness score on The Right Pro checks, how it is worked out, what "Not checked yet" means, and how the check of whether assistants mention you works and where it falls short.
---

:::info Beta
The AI readiness score is in beta and is being turned on gradually, together with [claiming a page](/help/the-right-pro/claim-your-page). Contact [support](/help/support) with any question in the meantime.
:::

Once you have [claimed your page](/help/the-right-pro/claim-your-page) on [The Right Pro](https://theright.pro), you can see whether AI assistants can find, understand, act with and trust your business, and what would change each answer.

:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::

The same score is in Studio, for each [location](/help/traffic/agentic-readiness) and for a whole [organization](/help/organization/agentic-readiness).

## Find it

Open `theright.pro/pro` and sign in with the address you claimed with. Each business has an **AI readiness** line. Follow it for the full page.

## What the score is, and is not

- **It is private.** Only you and our own staff can see it. It is not shown on your page.
- **It does not affect ranking.** It is not used to decide where your business appears on The Right Pro.
- **It cannot be bought.**
- **It is not Pro Rank.** [Pro Rank](/help/the-right-pro/pro-rank) is a separate number, and the readiness score does not feed it.

The score adds up what an assistant can read about your business today: on your own website, on your listings and in public files such as `robots.txt`.

## How it is worked out

One number out of 100, made of four parts, each also out of 100. The parts count toward the overall score as follows:

| Part | The question it answers | Counts for |
| --- | --- | --- |
| **Find** | Can an assistant find your business and read your website? | 25 |
| **Understand** | Can it tell what you do, where you work and how to reach you? | 20 |
| **Act** | Can it do something with you for the person asking: book a visit, start a request? | 35 |
| **Trust** | Does your website give it reasons to recommend you? | 20 |

**Act** counts most. Assistants are starting to do things for people, not only answer them: check a time, ask for a quote, book a visit. A business an assistant can act with can be booked in the conversation. A business it can only read about gets its phone number passed along, and the person has to do the rest.

## What is checked

| Part | Check |
| --- | --- |
| **Find** | Your website loads over https |
| | AI crawlers (GPTBot, ClaudeBot, PerplexityBot and others) are allowed to read your website by its `robots.txt` file |
| | Your website has a sitemap |
| | Your website has an `llms.txt` file. This counts for little: it is a new convention, and few assistants are known to read it |
| | Your website offers a search endpoint for AI agents at `/.well-known/search`. This also counts for little, for the same reason |
| | Your business has a Google Business Profile |
| | You have claimed your Google Business Profile |
| | You have claimed your business profile on ChatGPT |
| | You have claimed your Bing Places listing |
| | You have claimed your place on Apple Maps (Apple Business) |
| **Understand** | Your home page describes your business in LocalBusiness structured data (JSON-LD) |
| | Your website names the services you do |
| | Your website says where you work |
| | The phone number on your website matches your listings |
| **Act** | Customers can book you online |
| | Your website has a chat or an AI agent |
| | Assistants can reach your business through an MCP server |
| | Your website has a contact form |
| **Trust** | Your website is secure (https with a valid certificate) |
| | Your website states your licence |
| | Your website says you are insured |
| | Your website states a warranty or guarantee |
| | Your home page publishes your reviews in structured data |
| | Your website shows it is kept up to date |

### How Find is split

Find counts for 25 of the 100. Being on the listings that assistants draw on counts as much as your website being reachable and open to AI crawlers:

| Find check | Points |
| --- | --- |
| Your website loads over https | 5 |
| AI crawlers are allowed to read your website | 5 |
| Your website has a sitemap | 3 |
| Your website has an `llms.txt` file | 1 |
| Your website offers a search endpoint for AI agents | 1 |
| Your business has a Google Business Profile | 2 |
| You have claimed your Google Business Profile | 2 |
| You have claimed your business profile on ChatGPT | 2 |
| You have claimed your Bing Places listing | 2 |
| You have claimed your place on Apple Maps (Apple Business) | 2 |
| **Total** | **25** |

## Your listings

AI assistants also draw on business listings. How each claim is known:

| Listing | How we know |
| --- | --- |
| Google Business Profile | Checked, from listing data |
| ChatGPT business profile | A public verification record we can read, or what you tell us |
| Bing Places | Only what you tell us: there is no public way for us to check it |
| Apple Business (Apple Maps) | Only what you tell us: there is no public way for us to check it |

**ChatGPT verification records.** When you claim your business in ChatGPT's Business Hub and verify it through your website, Business Hub asks you to add one of these:

- a DNS TXT record at `openai-business-claim.` followed by your domain
- a `business-profile-verification` meta tag on your home page

If we find either one, the ChatGPT line passes. A record shows that you have started or completed a claim. It does not mean OpenAI has verified your business. If you verified by phone or email instead, nothing is public for us to find, so tell us yourself.

**Telling us.** On each listing line, choose **I have claimed it** or **I have not claimed it**. Choose **Forget what I told you** to take your answer back.

| You told us | The line shows | Score |
| --- | --- | --- |
| I have claimed it | **Passing**, marked "You told us on *date*. We have not checked this." | Counts |
| I have not claimed it | **Not passing**, with how to fix it | Counts as not passing |
| Nothing | **Not checked yet** | Left out of the score |

What you tell us is kept with your claim. If someone else claims the page later, they start with no answers.

**How to claim each listing.** Each listing line links to the provider's own instructions:

- ChatGPT: [Setting up your business on ChatGPT](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt) (OpenAI)
- Bing Places: [Bing Places for Business](https://www.bing.com/forbusiness) (Microsoft)
- Apple Business: [Add a single location](https://support.apple.com/guide/business/add-a-single-location-abcb98816a34/web) (Apple)
- Google: [Google Business Profile](https://business.google.com/)

None of these charge for claiming a listing.

## Agent search endpoint

Some websites offer AI agents a search of their own content at `/.well-known/search`, announced by `agent:` meta tags on the home page. Cloudflare can switch this on as **Search for Agents** for a site it serves. When your home page announces one and it answers with search results, this line passes. It counts for 1 point because it is a new convention.

## Reading each line

Each check shows:

- its state: **Passing**, **Not passing** or **Not checked yet**
- what we saw
- the date it was checked
- a link to the file or page we read, so you can check it yourself
- when it is not passing, one sentence on how to fix it
- for a listing you told us about, "You told us" and the date instead of a checked date and a link

Every fix is something you do on your own website or your own listings. None requires buying anything from us. For a chat or AI agent and for an MCP server, the fix names XAPP AI as one option among several: XAPP AI built The Right Pro and sells an AI agent. Whose agent you use, or whether you use one at all, makes no difference to your score or to where your business is shown.

## "Not checked yet"

**Not checked yet** means we could not read that item yet. The reason is shown on the line. It is not a failed check:

- It is left out of the score and never counts against you.
- A part with nothing checked is left out of the overall score, and the other parts keep their weights among themselves.
- With nothing checked at all, there is no score.

If the page says **The readiness checks are not available for this business yet**, we have no readings for your business at all. Nothing is wrong with your page; come back to it later.

## Check again

**Check again** reads your website again. A website is read at most once an hour, so the dates may not change if you press it twice in a row.

## Informational sections below the score

Below the score, the page can show two more sections. The result of the [free AI readiness check](https://theright.pro/ai-readiness) shows them as well. They are informational: **they do not change the score**, carry no points, and have no fix. Each item is shown as **Yes**, **No** or **Not checked yet**, with what we saw, the date it was checked and a link to what we read.

The sections appear only when we have these readings for your business. Without them, the page is the same as before.

### What Google's Lighthouse checks for AI agents

Lighthouse, Google's website audit, which also powers PageSpeed Insights, has an [Agentic Browsing category](https://developer.chrome.com/docs/lighthouse/agentic-browsing/). Google labels the category experimental and says it is based on proposed standards. This section shows the three of its checks that can be read from your website's files as served:

| Item | What is read |
| --- | --- |
| `llms.txt` follows Lighthouse's recommendations | `/llms.txt`: a text file, not a web page, with an H1 heading, at least one Markdown link and 50 characters or more |
| A valid ARD (Agentic Resource Discovery) manifest | The manifest your site advertises, or `/.well-known/ard.json`: JSON with an `entries` array whose entries have the required members |
| WebMCP tools | Forms with a `toolname` attribute, and inline scripts that register a tool, on the home page as served |

Each item is marked **Emerging**: a new convention, and we have not seen evidence that assistants use it yet. Each item links to the page that defines what is checked. Where Lighthouse's own verdict can be worked out, it is shown:

- **passes**
- **fails**
- **not applicable**: Lighthouse does not count the check for a site without the file

Lighthouse checks WebMCP in a browser with WebMCP switched on. We read the page as served, so the WebMCP item is not Lighthouse's verdict. Tools registered by external scripts, after the page loads, or on other pages are not seen.

The section also notes what is known about real use, and how common each item is among the home-service websites we measured. Nothing we have found shows that these items change whether an assistant finds or recommends a business.

### For home-service businesses

What an assistant may need to know about a home-service business, read from your home page as served:

| Item | What is read |
| --- | --- |
| A home-service type | The structured data (JSON-LD) names HomeAndConstructionBusiness or a subtype such as Plumber, HVACBusiness or Electrician |
| Opening hours | The structured data states `openingHours` or `openingHoursSpecification` |
| Area served | The structured data states `areaServed` |
| Emergency service | The page's text mentions emergency, 24/7, after-hours or same-day service |
| Click-to-call | The page has a `tel:` link |

Beside each item is how common it is among the home-service websites we measured. Where we measured your trade, the figure is for your trade; otherwise it covers all trades. The section gives the number of sites measured and the month.

Schema.org has no type of its own for some trades, such as pest control, landscaping, pool service and cleaning. For those trades, a missing home-service type is shown as **No type for this trade**, with a note. It is not a shortfall.

## Do assistants mention you?

This section shows whether an AI assistant named your business when asked a question a homeowner might ask.

### What is asked

We ask an assistant that searches the web two questions:

- "Who are good *trade* companies in *town, state*?", for your trade and your town
- "Who does *job* in *town, state*?", for the first job listed for your business, when one is known

The questions name your trade and your town, never your business. We then look for your business's name or your website's address in the answer and in its sources.

### Which assistants

Gemini, with Google Search. ChatGPT, Claude and Perplexity are listed as not checked: we do not ask them yet.

### How often

- Once every 7 days for each business. The page says the date you can ask again from.
- There is also a daily limit across all businesses. When it is reached, the page says to try again tomorrow.
- While the check is off, the page says **The live check is not switched on yet**.

### What is shown

For each question: the question, the date, the assistant, and whether it named you (by your name, your website, or both). Also any links to your own website among its sources, the directories and social sites it drew on, and how many other sources there were.

The assistant's answer itself, and other businesses named in it, are not shown.

### How to read it

The result is an observation on one date, not a measurement:

- It is one assistant, asked once, on one day, through its developer interface rather than its app.
- Assistants answer differently from one asking to the next and from one person to the next.
- It is not a ranking and not a promise of what anyone will be told.
- Matching is by words, so a business with the same name as yours can be taken for yours, and the result may be wrong.
