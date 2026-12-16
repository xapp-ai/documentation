---
title: Agentic Readiness
sidebar_label: Agentic Readiness
description: See how ready a location is for AI assistants, out of 100, what to fix first, and why each check matters, how to fix it and the sources behind it.
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::

More people ask an AI assistant, such as ChatGPT, Gemini or Claude, to find a home-service business and book it for them. **Agentic Readiness for Home Services** scores how ready a location is for that: whether an assistant can find the business, understand what it does, act with it (book a visit, start a request) and trust it. Every check says what was found, why it matters, how to fix it and the sources behind it.

Agentic Readiness is part of the **Reports** beta, together with [Agent readiness](/help/traffic/agent-readiness) on the Traffic page.

## Find it

In Studio, open a location and choose **Agentic Readiness** in its menu. The page's address is `/<organization>/<location>/agentic-readiness`.

To see every location in an organization at once, use the organization's [Agentic Readiness page](/help/organization/agentic-readiness).

## The score

A ring shows the score out of 100 and its band:

| Score | Band | Colour |
|---|---|---|
| 90–100 | **Good** | Green |
| 50–89 | **Needs work** | Orange |
| 0–49 | **Poor** | Red |

The score adds up what an assistant can read about the business today: on its own website, on its listings and in public files such as `robots.txt`.

Scores refresh at most once an hour, so opening the page again soon after shows the same result.

## Do these next

**Do these next** lists the three changes worth most to the score, the biggest first. Each says why it matters and the steps to make it.

## Parts of the score

The **Parts of the score** table shows the four parts, each with its own score out of 100 and its share of the overall score:

| Part | The question it answers | Share |
|---|---|---|
| **Find** | Can an assistant find the business and read its website? | 25 |
| **Understand** | Can it tell what the business does, where it works and how to reach it? | 20 |
| **Act** | Can it do something with the business for the person asking: book a visit, start a request? | 35 |
| **Trust** | Does the website give it reasons to recommend the business? | 20 |

**Act** counts most. A business an assistant can act with can be booked in the conversation. A business it can only read about gets its phone number passed along, and the person has to do the rest.

## The checks

Below the parts, every check is listed in three groups:

| Group | What it means |
|---|---|
| **Not passing** | The check was read and failed. It counts for none of its points. |
| **Not confirmed** | The check could not be read, for example because the website did not answer in time. It is left out of the score until it is confirmed: it neither adds nor takes away points. A part with nothing confirmed is left out of the overall score. |
| **Passing** | The check was read and passed. It counts for all its points. |

Open a check to see:

- what was checked and what was found, with a link to the page or file that was read
- **why it matters** to an assistant
- **how to fix it**, step by step, sometimes with an example to copy
- the **sources** behind the check

Every fix is something done on the business's own website or listings. For the checks of what each one covers, see [What is checked](/help/the-right-pro/ai-readiness-score#what-is-checked): The Right Pro uses the same score.

## While the website is being read

The first time a location is opened, its website may not have been read yet. The page says **We are reading this location's website** and to check back in a few minutes. You don't need to reload: the page asks again by itself and shows the score when it is ready.

## Other messages

| Message | What it means |
|---|---|
| **Connect your Google Business Profile to see this** | The location has no Google place. The score is found by the location's Google place: connect its Google Business Profile under **Settings > Locations**, which the message links to. |
| Could not find the business | No business was found for the location's Google place. |
| Could not be analysed | The business's website could not be analysed. |
| Too many locations being checked right now | The daily limit of new checks is reached. Try again the next day. |
| Not available here yet | Agentic Readiness is not available for this location yet. |

## Ask the assistant

The [Studio assistant](/help/studio/assistant#agentic-readiness) can give a location's score and what to fix first. Ask it "What is my agentic readiness score?".

## Related

- [Agentic Readiness across an organization](/help/organization/agentic-readiness)
- [Agent readiness](/help/traffic/agent-readiness): how AI agents got on when they tried to book you.
- [Agentic Readiness API](/docs/integrations/agentic-readiness-api): the same score for developers.
