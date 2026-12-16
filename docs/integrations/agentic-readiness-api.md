---
title: Agentic Readiness API
sidebar_label: Agentic Readiness API
description: Read a home-service business's Agentic Readiness score, its checks with why each matters and how to fix it, and what to fix next, by Google place id or business id.
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::

**Agentic Readiness for Home Services** scores how ready a home-service business is for AI assistants: whether an assistant can find it, understand what it does, act with it (book a visit, start a request) and trust it. The score is out of 100, made of fact-based checks in the style of a Lighthouse report. Each check says whether it passes, why it matters, how to fix it and the sources behind it.

The API returns the same score that Studio shows on a location's [Agentic Readiness page](/help/traffic/agentic-readiness) and that [The Right Pro](/help/the-right-pro/ai-readiness-score) shows to a business that has claimed its page.

## Basics

| | |
|---|---|
| Endpoint | `GET https://theright.pro/api/beta/agentic-readiness` |
| Authentication | `Authorization: Bearer <key>` on every request |
| Format | JSON responses; every parameter is a query string parameter |
| Rate limit | 120 requests an hour per key |

## Keys

Keys are issued by XAPP AI, one per caller. Contact [support@xapp.ai](mailto:support@xapp.ai) to get one. Keep the key on your servers: it is not meant for a browser or an app.

A request without a valid key gets `401`:

```json
{ "status": "error", "error": "unauthorized", "message": "Send Authorization: Bearer <key>." }
```

## The query

Give **exactly one** of `placeId` or `businessId`. Every parameter is at most 300 characters. Giving both, neither, or a longer value gets `400` with `"error": "invalid"`.

| Parameter | What it is |
|---|---|
| `placeId` | The business's Google place id. |
| `businessId` | The business's id in XAPP AI's directory, as returned in `business.businessId`. |
| `name`, `website`, `phone`, `address`, `city`, `state`, `zip` | Optional hints, with `placeId` only. They help match and read a place the directory does not hold yet. |

A place the directory does not hold yet is added only when `name` is sent. Without `name`, an unknown place answers `404`.

```bash
curl "https://theright.pro/api/beta/agentic-readiness?placeId=$PLACE_ID&name=Example%20Plumbing&website=https%3A%2F%2Fexample.com" \
  -H "Authorization: Bearer $READINESS_KEY"
```

## Answers

Every answer is JSON with a `status`.

| HTTP | `status` | When | What to do |
|---|---|---|---|
| `200` | `ready` | The business has been read. The body has the score, the checks and what to fix next. | Show it. |
| `202` | `pending` | The business's website is being read now. | Ask again after `Retry-After` (300 seconds). |
| `404` | `not_found` | The business is unknown or hidden, or a place the directory does not hold was sent without `name`. | Check the id; for a new place, send `name`. |
| `422` | `unavailable` | The business could not be analysed. `reason` says why. | Nothing to retry. |
| `429` | `limited` | The key has made 120 requests in the hour. `Retry-After: 3600`. | Wait an hour. |
| `429` | `deferred` | The daily limit of on-demand analyses is reached. `reason` says so. `Retry-After` is the number of seconds to the next UTC day. | Ask again the next UTC day. |
| `503` | `error` | The analysis could not be asked for just now. | Try again in a minute. |

A `ready` answer is kept for a day for each business, and any other answer for five minutes, so asking again within those times returns the same answer. Polling a `pending` business more often than every five minutes does not speed it up.

### `pending`

```http
HTTP/1.1 202 Accepted
Retry-After: 300
```

```json
{
  "status": "pending",
  "business": { "businessId": "b_0123456789", "name": "Example Plumbing", "city": "Springfield", "state": "IL" },
  "retryAfterSeconds": 300
}
```

`business` is included when the business is already known. `unavailable` and `deferred` answers can include it as well.

### `ready`

| Field | What it is |
|---|---|
| `product` | `"Agentic Readiness for Home Services"` |
| `business` | `businessId`, and where known `googlePlaceId`, `name`, `city`, `state`, `website`. |
| `score`, `band` | The overall score out of 100 and its band. Absent when nothing could be checked yet. |
| `pillars` | The four parts of the score. See [Pillars](#pillars). |
| `checks` | The scored checks: not passing first, then not confirmed, then passing. See [Checks](#checks). |
| `info` | Checks in the same shape that are shown for information and **not scored**, such as the Lighthouse Agentic Browsing checks and home-service details. |
| `next` | What to fix next, the item worth most first. See [Next](#next). |
| `checkedAt` | When the business was last read (ISO 8601). |

**Bands**, for the score, each pillar and each check:

| `band` | Score | On a check |
|---|---|---|
| `pass` | 90–100 | Passing |
| `average` | 50–89 | Not confirmed: it could not be read |
| `fail` | 0–49 | Not passing |

#### Pillars

| `pillar` | The question it answers | `weight` |
|---|---|---|
| `find` | Can an assistant find the business and read its website? | 25 |
| `understand` | Can it tell what the business does, where it works and how to reach it? | 20 |
| `act` | Can it do something with the business for the person asking: book a visit, start a request? | 35 |
| `trust` | Does the website give it reasons to recommend the business? | 20 |

Each pillar has `score` and `band` when something in it was checked.

#### Checks

| Field | What it is |
|---|---|
| `id`, `title` | A stable id and a title in plain words. |
| `state` | `yes`, `no` or `unknown` (could not be read). |
| `band` | `pass`, `fail` or `average`, from `state`. |
| `pillar`, `worth` | The pillar it belongs to and its points out of 100. |
| `result` | The result in one sentence. |
| `checked`, `found` | What was checked, and what was found. |
| `evidenceUrl`, `checkedAt` | The page or file that was read, and when. |
| `why` | Why it matters to an assistant. |
| `fix` | Only on a check that is not passing: `steps`, and an optional `example` with `caption` and `code`. |
| `sources` | The sources behind the check, each with `title`, `publisher` and `url`. |
| `lighthouseAudit` | The Lighthouse Agentic Browsing audit the check corresponds to, where there is one. |
| `emerging` | `true` for a new convention that assistants are not yet known to use. |

#### Next

| Field | What it is |
|---|---|
| `id`, `label` | The check it fixes, and what to do in plain words. |
| `state` | `no` or `unknown`. |
| `points` | The points it is worth. |
| `why`, `steps` | Why it matters, and the steps to fix it. |
| `example` | An optional example, with `caption` and `code`. |
| `found` | What was found, where known. |

#### Example

A shortened `ready` body for a made-up business:

```json
{
  "status": "ready",
  "product": "Agentic Readiness for Home Services",
  "business": {
    "businessId": "b_0123456789",
    "googlePlaceId": "ChIJexample0000000000000",
    "name": "Example Plumbing",
    "city": "Springfield",
    "state": "IL",
    "website": "https://example.com"
  },
  "score": 62,
  "band": "average",
  "pillars": [
    { "pillar": "find", "weight": 25, "score": 80, "band": "average" },
    { "pillar": "understand", "weight": 20, "score": 75, "band": "average" },
    { "pillar": "act", "weight": 35, "score": 43, "band": "fail" },
    { "pillar": "trust", "weight": 20, "score": 60, "band": "average" }
  ],
  "checks": [
    {
      "id": "online_booking",
      "title": "Customers can book you online",
      "band": "fail",
      "state": "no",
      "pillar": "act",
      "worth": 12,
      "result": "No way to book online was found on your website.",
      "checked": "Your website's pages for an online booking form or scheduler",
      "evidenceUrl": "https://example.com/",
      "checkedAt": "2026-12-10T14:02:11.000Z",
      "why": "An assistant asked to book a visit can only do it where booking is online.",
      "fix": {
        "steps": [
          "Add an online booking form or scheduler to your website.",
          "Link to it from your home page with a clear Book button."
        ]
      },
      "sources": [
        { "title": "Example source", "publisher": "Example publisher", "url": "https://example.org/booking" }
      ]
    },
    {
      "id": "site_reachable",
      "title": "Your website loads over https",
      "band": "pass",
      "state": "yes",
      "pillar": "find",
      "worth": 5,
      "result": "Your website answers over https.",
      "checked": "Your home page over https",
      "found": "answers 200 over https",
      "evidenceUrl": "https://example.com/",
      "checkedAt": "2026-12-10T14:02:11.000Z",
      "why": "Assistants read and link to sites that load securely.",
      "sources": [
        { "title": "Example source", "publisher": "Example publisher", "url": "https://example.org/https" }
      ]
    }
  ],
  "info": [],
  "next": [
    {
      "id": "online_booking",
      "label": "Let customers book you online",
      "state": "no",
      "points": 12,
      "why": "An assistant asked to book a visit can only do it where booking is online.",
      "steps": [
        "Add an online booking form or scheduler to your website.",
        "Link to it from your home page with a clear Book button."
      ]
    }
  ],
  "checkedAt": "2026-12-10T14:02:11.000Z"
}
```

The ids, titles, texts and sources above are illustrations. Read them from each answer rather than relying on fixed values: checks are added and reworded as the score evolves.

## Limits

| Limit | Value | Answer |
|---|---|---|
| Requests per key | 120 an hour | `429` `limited`, `Retry-After: 3600` |
| On-demand analyses | A daily limit across all callers | `429` `deferred`, `Retry-After` to the next UTC day |
| A `ready` answer | Kept a day per business | — |
| Any other answer | Kept five minutes | — |
| Parameters | One of `placeId` or `businessId`, each value at most 300 characters | `400` |

## Related

- [Agentic Readiness in Studio](/help/traffic/agentic-readiness): the same score on a location's page.
- [Agentic Readiness across an organization](/help/organization/agentic-readiness): every location's score in one table.
- [AI agent discovery](/docs/ai-agents/ai-agent-discovery): how AI agents find a business and talk to it directly.
