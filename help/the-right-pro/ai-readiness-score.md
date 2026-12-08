---
title: Your AI Readiness Score on The Right Pro
sidebar_label: AI Readiness Score
description: What the AI readiness score on The Right Pro checks, how it is worked out, what "Not checked yet" means, and how the check of whether assistants mention you works and where it falls short.
---

:::info Beta
The AI readiness score is in beta and is being turned on gradually, together with [claiming a page](/help/the-right-pro/claim-your-page). Contact [support](/help/support) with any question in the meantime.
:::

Once you have [claimed your page](/help/the-right-pro/claim-your-page) on [The Right Pro](https://theright.pro), you can see whether AI assistants can find, understand, act with and trust your business, and what would change each answer.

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
| | Your business has a Google Business Profile |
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

## Reading each line

Each check shows:

- its state: **Passing**, **Not passing** or **Not checked yet**
- what we saw
- the date it was checked
- a link to the file or page we read, so you can check it yourself
- when it is not passing, one sentence on how to fix it

Every fix is something you do on your own website or your own listings. None requires buying anything from us. For a chat or AI agent and for an MCP server, the fix names XAPP AI as one option among several: XAPP AI built The Right Pro and sells an AI agent. Whose agent you use, or whether you use one at all, makes no difference to your score or to where your business is shown.

## "Not checked yet"

**Not checked yet** means we could not read that item yet. The reason is shown on the line. It is not a failed check:

- It is left out of the score and never counts against you.
- A part with nothing checked is left out of the overall score, and the other parts keep their weights among themselves.
- With nothing checked at all, there is no score.

If the page says **The readiness checks are not available for this business yet**, we have no readings for your business at all. Nothing is wrong with your page; come back to it later.

## Check again

**Check again** reads your website again. A website is read at most once an hour, so the dates may not change if you press it twice in a row.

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
