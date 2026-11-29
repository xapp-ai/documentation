---
title: Partner Integration
sidebar_label: Integration
---

White-label partners set up and manage XAPP AI for their own businesses through the **partner API**. Your system sends an event to set up a business. XAPP AI builds the assistant, the website widget, Book Online and a booking link. Your system then reads back the business's status, its install snippet, white-label install steps, and its leads and traffic. Further events change a business that is already set up, and send XAPP AI the leads and AI phone calls your own platforms take for it.

* **API reference:** [api.xapp.ai/partner/docs](https://api.xapp.ai/partner/docs) lists every endpoint with request and response shapes.
* **OpenAPI spec:** [api.xapp.ai/partner/openapi.json](https://api.xapp.ai/partner/openapi.json), for generating a client.
* **API keys:** created in Studio on your organization's **Developer Tools** page. See [Partner API Keys](/docs/partners/partner-api-keys).

## Responsibilities

| | XAPP AI | Partner |
|---|---|---|
| Partner API and its infrastructure | ✅ | |
| Assistant runtime, management and QA | ✅ | |
| Templates for your businesses | ✅ | |
| Sending setup events for your businesses | | ✅ |
| Sending install steps to your businesses | | ✅ |
| Reading status and analytics | | ✅ |

## Setup flow

Every call in the life of one business, from the partner's first key to its monthly report. Calls in an **opt** box are optional, and a **loop** box repeats. The numbered sections below describe each call.

```mermaid
sequenceDiagram
    autonumber
    actor Owner as Business owner
    participant P as Partner system
    participant API as XAPP partner API
    participant X as XAPP
    participant G as Google
    actor H as Homeowner
    participant D as Partner lead destination

    Note over P,API: Once: create a partner key in Studio, Developer Tools
    opt Check the key
        P->>API: GET /partner/v1/ping
        API-->>P: 200 ok, partnerOrgId
    end

    Owner->>P: Signs up with the partner
    P->>API: POST /partner/v1/events (business.setup_requested)
    API-->>P: 202 Accepted (200 if this event id was already received)
    API->>X: Queue the setup
    X->>X: Build the assistant, website widget and booking link, and attach the lead integration
    opt The business has a Google Business Profile
        X->>G: Submit Book Online (Reserve with Google)
    end
    opt A webhook is registered
        X->>P: POST webhook: business.setup_completed, business.status_changed (or business.setup_failed)
    end

    loop Without a webhook: about every 30 seconds while status is provisioning
        P->>API: GET /partner/v1/businesses/{businessId}
        API-->>P: status provisioning
    end
    P->>API: GET /partner/v1/businesses/{businessId}?platform=wordpress
    API-->>P: status in_review, widget.snippet, widget.instructions, bookingLink
    opt status is failed
        API-->>P: failureReason
        P->>API: POST /partner/v1/events (fix the cause, send again with a new id)
    end

    P->>Owner: Install steps (widget.instructions.markdown) and the booking link
    Owner->>Owner: Adds the snippet to every page of the website (the widget stays hidden until review passes)
    opt A webhook is registered
        X->>P: POST webhook: business.widget.installed
    end
    X->>X: Quality review passes: the widget turns on; live, or google_pending while Google reviews Book Online
    opt A webhook is registered
        X->>P: POST webhook: business.live or business.status_changed (google_pending), then business.widget.live
    end
    opt Book Online submitted
        Note over X,G: status google_pending until Google sends Book Online its first traffic
        G-->>X: First booking traffic from Reserve with Google
        opt A webhook is registered
            X->>P: POST webhook: business.book_online.live, business.live, business.status_changed
        end
    end

    H->>X: Chat, form or booking on the website, Google or the booking link
    opt An AI agent acting for a homeowner
        H->>X: Reads the site's MCP tags, then asks the business's MCP server and leaves a lead
    end
    X->>D: Lead, tagged with the business's referenceId

    opt Later changes, leads and calls from your own platforms
        P->>API: POST /partner/v1/events (business.update_requested, lead.captured, call.completed)
        API-->>P: 202 Accepted (422 for a business never set up)
    end

    opt Reporting
        P->>API: GET /partner/v1/businesses/{businessId}/analytics?from=&to=
        API-->>P: Leads and traffic
        P->>API: POST /partner/graphql (many businesses in one request)
        API-->>P: The same reads, in one response
    end
    opt Reconcile
        P->>API: GET /partner/v1/businesses?status=live&cursor=
        API-->>P: A page of businesses and nextCursor
    end
```

## Basics

| | |
|---|---|
| Base URL | `https://api.xapp.ai/partner/v1` |
| Authentication | `Authorization: Bearer <partner key>` on every request |
| Format | JSON in and out |
| Business id | Your own id for each business (`businessId`), up to 128 letters, digits, `.`, `_`, `:` or `-` |

A key belongs to one partner organization. It can only see and change that organization's businesses. A business that belongs to someone else answers `404`, exactly like one that does not exist.

Check that a key works with `GET /partner/v1/ping`:

```bash
curl https://api.xapp.ai/partner/v1/ping \
  -H "Authorization: Bearer $PARTNER_KEY"
```

```json
{ "ok": true, "partnerOrgId": "your-org-id" }
```

A missing or wrong key answers `401`.

## Endpoints

| Method and path | What it does |
|---|---|
| `GET /partner/v1/ping` | Confirms the key works and names its organization |
| `POST /partner/v1/events` | Sends an event: set up or update a business, or send it a lead or an AI phone call |
| `GET /partner/v1/businesses` | Lists your businesses, a page at a time |
| `GET /partner/v1/businesses/{businessId}` | One business: status, snippet, install steps, booking link |
| `GET /partner/v1/businesses/{businessId}/analytics` | One business's leads and website traffic over a date range |
| `POST /partner/graphql` | The same reads as one GraphQL endpoint |

## Setting up a business

### 1. Send the setup event

```bash
curl -X POST https://api.xapp.ai/partner/v1/events \
  -H "Authorization: Bearer $PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "01JC8Z6Q4M2V7Y3K9T5R0B1XWE",
    "type": "business.setup_requested",
    "version": "1",
    "occurredAt": "2026-11-01T15:00:00Z",
    "businessId": "biz-48213",
    "data": {
      "businessName": "Green Valley Lawn Care",
      "website": "https://greenvalleylawn.example",
      "googleBusinessProfile": "ChIJN1t_tDeuEmsRUsoyG83frY4",
      "phone": "+15555550123",
      "streetAddress": "1200 Main St",
      "city": "Austin",
      "state": "TX",
      "zip": "78701",
      "integrations": [
        { "type": "partner-crm", "config": { "campaignId": "campaign-991" } }
      ],
      "businessLogo": "https://greenvalleylawn.example/logo.png",
      "businessPrimaryColor": "#1A7F37",
      "formFields": [
        { "type": "FULL_NAME" },
        { "type": "PHONE" },
        { "type": "EMAIL" },
        { "type": "ADDRESS", "required": true }
      ]
    }
  }'
```

* `id` is your id for the event. Events are de-duplicated on it, so after a timeout or a `5xx`, resend with the **same** `id`.
* `businessName` is the only required field. XAPP AI builds everything the rest allows:
  * the website widget (chat and forms) when there is a `website`
  * Book Online (booking through Reserve with Google) when a Google Business Profile is found
  * a booking link in every case
* `integrations` says where the business's leads go. See [Integrations](#integrations) below.
* `businessLogo`, `businessPrimaryColor` and `businessSecondaryColor` brand the business's widget and booking page. See [Branding the business](#branding-the-business).
* `formFields` chooses the booking form's fields. See [Booking form fields](#booking-form-fields).

The [API reference](https://api.xapp.ai/partner/docs) has every field of the event.

| Response | Meaning |
|---|---|
| `202` | Stored, and it will be worked shortly |
| `200` | An event with this `id` was already received. Nothing new happens. |
| `400` | Not valid. Every failing field is listed, and nothing was stored. |
| `429`, `5xx` | Retry with backoff; see below |

#### Integrations

Each entry in `integrations` connects the business to one place its leads go, and each `type` can appear at most once:

* `type`: your own integration, by the name agreed with XAPP AI when your account was set up, or any integration Studio can add, such as `hubspot`, `servicetitan`, `gohighlevel`, `ga4` or `webhook`.
* `config`: that integration's settings. For your own integration, these are values only you know, such as a campaign id in your own system; XAPP AI fills in everything else. For any other integration, they are the fields Studio's form for it asks for. The [API reference](https://api.xapp.ai/partner/docs) lists every `type` and its settings, and which are required.

Your own integration is always connected, so name it only to send its settings. Leave `integrations` out to use your organization's default.

* Settings that are credentials, such as tokens and API keys, are encrypted on arrival. They are never returned by the API or stored in the clear.
* Settings are checked when the event arrives, and a `400` lists every problem. If the integration itself refuses a setting later, for example a credential it rejects, the business becomes `failed` and `failureReason` names the integration and why.
* Paid add-ons, such as Lead Connect, are bought for a business and cannot be set up from an event.

#### Branding the business

| Field | What it changes |
|---|---|
| `businessLogo` | An `http` or `https` URL to the business's logo, at most 5 MB. XAPP AI copies it to its own host and shows it as the widget's avatar and on the booking page. |
| `businessPrimaryColor` | The business's brand color, `#RRGGBB`. Used for the widget and booking page instead of the color read from the website. |
| `businessSecondaryColor` | The color of text on the brand color, `#RRGGBB`. Without it, a readable one is worked out from the brand color. |

A logo that cannot be fetched as an image is skipped. The business is set up without it, and setup does not fail.

#### Booking form fields

`formFields` lists the booking form's fields in the order they are shown. Each entry has a `type` and an optional `required`:

| `type` | Asks for |
|---|---|
| `FULL_NAME`, `FIRST_NAME`, `LAST_NAME` | The person's name |
| `PHONE`, `EMAIL` | How to reach them |
| `ZIP` | Zip code |
| `ADDRESS` | Street address, with address suggestions as the person types |
| `COMPANY`, `ORGANIZATION` | Company or organization name |
| `MESSAGE` | A free-text message box |

* Each type at most once, and at most 10 fields.
* The form must have a name field and a `PHONE` or `EMAIL`.
* `required` defaults to `true` for name fields and `MESSAGE`, `false` for the rest. When `PHONE` and `EMAIL` are both listed and neither is required, the person must give one of the two.
* A free-text message box is added at the end unless `MESSAGE` is listed.
* Labels and wording are fixed per type.

Leave `formFields` out for the default form: a name, a phone number or email address, and a zip code. XAPP AI can also set a default form for your organization; ask your account manager. It is then used whenever `formFields` is left out.

Sending the setup event again for a business that is already set up changes nothing. The exception is a `failed` business, which is worked again (see the statuses below).

To retry, wait longer between each attempt, for example 1, 2, 4 and then 8 seconds, adding a little random jitter. Keep the same `id` throughout. A resent event is never worked twice.

### 2. Follow its status

Read the business with `GET /partner/v1/businesses/{businessId}`. You can read it as soon as the setup event is accepted: until it is built, it has `status: provisioning` and no `widget`, `bookOnline` or `bookingLink`, and `integrations` is empty.

With a [webhook](#webhooks) registered, we tell you every change as it happens. Without one, poll the business, for example every 30 seconds while it is `provisioning`; setup usually takes under a minute. Its `status` moves through:

| Status | Meaning |
|---|---|
| `provisioning` | Being built, or waiting to retry a step that may pass |
| `in_review` | Built, and in XAPP AI's quality review. The booking link already works; the website widget stays hidden until the review passes. |
| `google_pending` | Reviewed; Book Online is waiting on Google. It moves to `live` when Google sends Book Online its first booking traffic. |
| `live` | Ready, and the website widget is on. A business without a Google Business Profile goes straight here from review. |
| `stopped` | Turned off. Version 1 of the API has no event to stop a business; ask your account manager. |
| `failed` | Setup stopped. `failureReason`, a sentence for a person to read, says why: a problem with the request or your setup, or a failure on XAPP AI's side that kept recurring. Fix the cause if there is one, then send the setup event again with a **new** `id`. The business is then worked again. |

A failed business:

```json
{
  "businessId": "biz-48213",
  "businessName": "Green Valley Lawn Care",
  "status": "failed",
  "failureReason": "Setup failed on our side after several tries, and we have been alerted. Send the setup event again with a new id to retry.",
  "createdAt": "2026-11-10T15:00:04.000Z",
  "updatedAt": "2026-11-10T15:36:12.000Z",
  "integrations": []
}
```

`failureReason` is present only when `status` is `failed`.

### 3. Send the install steps to the business

Once the widget is built, the business response carries `widget.snippet`, the script tag for the business's website, and `widget.instructions`. A business in review reads like this (the install steps are shortened):

```json
{
  "businessId": "biz-48213",
  "businessName": "Green Valley Lawn Care",
  "status": "in_review",
  "createdAt": "2026-11-10T15:00:04.000Z",
  "updatedAt": "2026-11-10T15:06:12.000Z",
  "integrations": [
    { "type": "partner-crm", "referenceId": "xapp-3f9c2a71", "campaignId": "campaign-991" }
  ],
  "widget": {
    "widgetId": "wgt_8d21",
    "features": { "chat": true, "form": true },
    "snippet": "<script id=\"xapp-js\" src=\"https://widget.xapp.ai/xapp-chat-widget.js?key=wgt_8d21\" nitro-exclude defer></script>",
    "instructions": {
      "platform": "generic",
      "title": "Any website",
      "placement": "Before </body> on every page",
      "markdown": "# Add the website widget to your site\n\n…",
      "availablePlatforms": ["drupal", "duda", "framer", "generic", "godaddy", "joomla", "shopify", "squarespace", "wix", "wordpress", "zyro"]
    },
    "enabled": false,
    "status": "pending_review",
    "installed": false,
    "live": false
  },
  "bookOnline": { "status": "pending_google", "googlePlaceId": "ChIJN1t_tDeuEmsRUsoyG83frY4" },
  "bookingLink": "https://book.example/?key=frm_19ce",
  "agent": {
    "mcpUrl": "https://agentic.xapp.ai/green-valley-lawn-care/mcp",
    "manifestUrl": "https://agentic.xapp.ai/green-valley-lawn-care/.well-known/mcp/manifest.json",
    "serverCardUrl": "https://agentic.xapp.ai/green-valley-lawn-care/mcp/server-card",
    "tags": "<link rel=\"mcp-server\" href=\"…\">\n…",
    "instructions": { "platform": "generic", "…": "…" }
  }
}
```

#### The widget and review

The website widget is built, and its snippet can be installed, right away. It stays hidden on the business's website until XAPP AI's review passes, and then turns on by itself; nothing needs to be installed again. The booking link works from the start, and Book Online uses it.

So send the install steps as soon as you have them, and tell the business owner: **install the code now; the widget appears on your website once our review is complete.**

| Field | Meaning |
|---|---|
| `widget.enabled` | Whether the widget shows on the business's website. `false` until the review passes, and while the business is stopped. |
| `widget.status` | `pending_review` until the review passes, then `active`; `stopped` while the business is stopped |
| `widget.installed` | Whether the widget has loaded on the business's website, whether or not it was on yet. `installedSince` says when it first did. |
| `widget.live` | Whether the widget has loaded on the business's website since it was turned on. `liveSince` says when it first did. |

`installedSince` and `liveSince` are absent until they happen. A business that is `live` with `widget.live: false` has not installed the snippet yet, or nobody has visited its website since. The instructions are white-label install steps in plain Markdown, with the snippet already in them, written for the business owner or their web person. They name neither XAPP AI nor Studio, so you can paste them into an email as they are.

Ask for the business's website platform with `?platform=`:

```bash
curl "https://api.xapp.ai/partner/v1/businesses/biz-48213?platform=wix" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

Platforms with their own steps (the [API reference](https://api.xapp.ai/partner/docs) lists the current set):

* `wordpress`, `wix`, `squarespace`, `shopify`, `godaddy`, `duda`
* `framer`, `drupal`, `joomla`, `zyro` (Hostinger)
* `generic`, for any other site

Without `platform` you get the generic steps. `widget.instructions.availablePlatforms` lists every platform there are steps for.

The response also has:

* `bookingLink`.
* `bookOnline` when the business has a Google Business Profile. Its `status` is `pending_google` until Google sends Book Online its first booking traffic, then `live`, with `liveSince`.
* `agent`: the business's MCP server for AI agents (`mcpUrl`, `manifestUrl`, `serverCardUrl`), which the snippet advertises on the business's website. `agent.tags` are the three discovery tags, and `agent.instructions` are white-label steps for adding them to the platform's page header, for the same `?platform=` as the widget's. See [AI Agent Discovery](/docs/ai-agents/ai-agent-discovery).

## Updating a business

Send `business.update_requested` to change a business that is already set up:

```bash
curl -X POST https://api.xapp.ai/partner/v1/events \
  -H "Authorization: Bearer $PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "01JD2K7W9Q4XG5M8N3R6T1V0YB",
    "type": "business.update_requested",
    "version": "1",
    "occurredAt": "2026-11-20T09:30:00Z",
    "businessId": "biz-48213",
    "data": {
      "phone": "+15555550199",
      "businessPrimaryColor": "#0B5394",
      "formFields": [
        { "type": "FULL_NAME" },
        { "type": "PHONE", "required": true },
        { "type": "ZIP" }
      ]
    }
  }'
```

* `data` takes every field of `business.setup_requested`, and every one is optional, `businessName` included.
* Only the fields sent with a value change. A field left out, an empty string or an empty list keeps what the business has.
* The change is applied to the business in place. Nothing is built again: the business keeps its status, its booking link and its widget keys, so the snippet already on its website keeps working.
* `businessName` renames the business in the widget, the booking page and its description. `googleBusinessProfile` refreshes the business's place details. A new `website` is shown on the booking page but is not read again.
* `integrations` adds integrations, and an integration sent again gets the new settings. Integrations left out stay connected: an update never removes one.
* An update for a business still being set up waits for the setup to finish. A business whose setup `failed` cannot be updated; send `business.setup_requested` again with a new `id`.

An update for a `businessId` you have never sent in `business.setup_requested` answers `422`, and nothing is stored.

## Leads and AI phone calls

Two events bring the leads a business gets outside XAPP AI onto its dashboard, next to the ones XAPP AI captures:

* `lead.captured`: a lead the business got on another platform, such as an ad platform, a marketplace or another form.
* `call.completed`: a phone call your AI phone agent took for the business. XAPP AI analyzes the transcript: what happened on the call, and the lead captured on it. Every call appears on the dashboard, and a call that captured a lead adds that lead, with the transcript attached.

A lead:

```json
{
  "id": "lead-20261117-0042",
  "type": "lead.captured",
  "version": "1",
  "occurredAt": "2026-11-17T17:30:00Z",
  "businessId": "biz-48213",
  "data": {
    "source": { "platform": "Facebook Lead Ads" },
    "contact": {
      "name": "Jordan Reyes",
      "phone": "+15125550188",
      "email": "jordan@example.com",
      "address": { "street": "12 Elm St", "city": "Austin", "state": "TX", "zip": "78701" }
    },
    "request": "Quote for weekly mowing",
    "contactMethod": "form",
    "fields": { "budget": "$200/mo" }
  }
}
```

A call:

```json
{
  "id": "call-20261117-0031",
  "type": "call.completed",
  "version": "1",
  "occurredAt": "2026-11-17T17:30:00Z",
  "businessId": "biz-48213",
  "data": {
    "source": { "platform": "AI Receptionist" },
    "direction": "inbound",
    "durationSeconds": 184,
    "callerPhone": "+15125550188",
    "agentType": "ai",
    "recordingUrl": "https://recordings.example.com/call-31.mp3",
    "transcript": {
      "turns": [
        { "speaker": "agent", "text": "Thanks for calling Green Valley, how can I help?", "at": "2026-11-17T17:27:00Z" },
        { "speaker": "caller", "text": "My sprinklers are leaking. This is Jordan, jordan@example.com." }
      ]
    },
    "contact": { "name": "Jordan Reyes" }
  }
}
```

| Field | Event | Meaning |
|---|---|---|
| `source.platform` | both | Required. Where the lead or call came from, as you name it, up to 64 characters. Shown on the dashboard as the lead's source. |
| `contact` | both | The person's details: `name` (or `firstName` and `lastName`), `phone` (E.164), `email` and `address` (`street`, `city`, `state`, `zip`). Required on `lead.captured`, with at least one of `name`, `firstName`, `lastName`, `phone` or `email`. |
| `request` | `lead.captured` | What the person asked for, in their words, up to 4,000 characters |
| `contactMethod` | `lead.captured` | How the person reached the business: `form` (default), `phone`, `chat`, `email`, `sms` or `other` |
| `agentType` | both | Who took the lead: `ai`, `human`, `self_serve` or `unknown` (default) on `lead.captured`; `ai` (default) or `human` on `call.completed` |
| `fields` | `lead.captured` | Anything else the platform captured, as up to 30 name/value strings |
| `transcript` | `call.completed` | Required. The conversation, as `turns` (each with `speaker`: `agent`, `caller` or `other`, `text`, and an optional `at` time; up to 2,000 turns) or as plain `text` (up to 200 KB) |
| `direction` | `call.completed` | `inbound` or `outbound` |
| `durationSeconds` | `call.completed` | Length of the call, up to one day |
| `callerPhone` | `call.completed` | The caller's number from your phone system, E.164. Used as the lead's phone unless `contact.phone` is sent. |
| `recordingUrl` | `call.completed` | An `https` link to the recording. Kept on the lead as a link; XAPP AI does not fetch it. |
| `deliver` | both | Also send the lead to the business: its lead emails and texts, and its CRM connection. Default `false`. |

* **Contact details on a call:** what you send in `contact` is used first, and anything missing is taken from the transcript.
* **Delivery:** by default these leads only appear on the dashboard. They are not sent to the business's lead emails, texts or CRM connection, since the business usually has them already. Set `deliver` to `true` to send them on as well. They never count toward a free lead allowance.
* **Order:** a lead or call for a business still being set up waits for the setup to finish.

A lead or call for a `businessId` you have never sent in `business.setup_requested` answers `422`, and nothing is stored:

```json
{
  "message": "Unknown business",
  "errors": [
    { "field": "businessId", "message": "is not a business you have set up; send business.setup_requested first" }
  ]
}
```

## Listing businesses

`GET /partner/v1/businesses` returns your businesses in `businessId` order, 50 at a time by default (`limit` takes 1 to 100). Each one is shaped like the single-business response, without the install steps. Filter by `status`, for example `?status=live`.

Pass `nextCursor` back as `cursor` for the next page. The last page has no `nextCursor`.

```bash
curl "https://api.xapp.ai/partner/v1/businesses?status=live&limit=100" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

## Analytics

`GET /partner/v1/businesses/{businessId}/analytics?from=&to=` returns one business's leads and website traffic over a date range. `from` and `to` are ISO 8601 dates. Without them you get the last 30 days. A range can be at most 366 days.

```json
{
  "businessId": "biz-48213",
  "from": "2026-10-01T00:00:00.000Z",
  "to": "2026-11-01T00:00:00.000Z",
  "leads": { "total": 12, "highValue": 3 },
  "traffic": {
    "visitors": 340,
    "uniqueVisitors": 290,
    "pageViews": 900,
    "chatOpens": 25,
    "sessions": { "website": 300, "bookOnline": 20, "bookingLink": 10 },
    "submissions": { "website": 8, "bookOnline": 2, "bookingLink": 1 },
    "sources": [
      { "channel": "google_search", "sessions": 120 },
      { "channel": "direct", "sessions": 80 }
    ]
  },
  "agents": {
    "visitors": 14,
    "formSubmits": 2,
    "byAgent": [
      { "name": "ChatGPT-User", "visitors": 9, "formSubmits": 2 },
      { "name": "Claude-User", "visitors": 5, "formSubmits": 0 }
    ],
    "aiReferrals": [{ "name": "chatgpt", "visitors": 6 }],
    "crawlers": 40
  }
}
```

| Field | Meaning |
|---|---|
| `leads.total` | Leads received in the range. Test and abandoned leads are left out. |
| `leads.highValue` | Of those, leads classified as high value |
| `traffic.visitors` | Visitors to the business's own website, counted by IP address. Bots and crawlers are left out. |
| `traffic.uniqueVisitors` | Distinct browsers on the business's website |
| `traffic.pageViews` | Page views on the business's website |
| `traffic.chatOpens` | Chat windows opened |
| `traffic.sessions` | Sessions on each channel: the business's `website`, `bookOnline` (Reserve with Google), and the `bookingLink` |
| `traffic.submissions` | Booking form submissions on each channel |
| `traffic.sources` | Arrivals on the business's website by channel, largest first. Channels: `google_search`, `google_maps`, `facebook`, `instagram`, `other_social`, `ai`, `other_search`, `email`, `referral` and `direct`. |
| `agents.visitors` | AI agents browsing for someone (ChatGPT's agent, Claude, …) that loaded the widget on the business's website |
| `agents.formSubmits` | Of those, how many submitted a form |
| `agents.byAgent` | Those agents by name, with their visitors and form submits, most visitors first |
| `agents.aiReferrals` | People an AI assistant (`chatgpt`, `perplexity`, `google-ai-overview`, …) sent to the website, by assistant |
| `agents.crawlers` | Search engines and other crawlers that loaded the widget |

`visitors`, `uniqueVisitors`, `pageViews` and `agents` are `null` when they could not be read, so an outage never shows up as zero visitors. A business that is not set up yet reports zeros.

## GraphQL

`POST https://api.xapp.ai/partner/graphql` offers the same reads in one request, with the same keys. Introspection is on, so GraphQL tools can load the schema from the endpoint.

```graphql
query LiveBusinesses($after: String) {
  partner {
    businesses(status: live, first: 25, after: $after) {
      businesses {
        businessId
        businessName
        bookingLink
        agent { mcpUrl }
        widget {
          snippet
          instructions(platform: "wordpress") { markdown }
        }
        analytics(from: "2026-10-01T00:00:00Z", to: "2026-11-01T00:00:00Z") {
          leads { total highValue }
          traffic { visitors chatOpens submissions { website bookOnline bookingLink } }
          agents { visitors formSubmits aiReferrals { name visitors } }
        }
      }
      nextCursor
    }
  }
}
```

```bash
curl -X POST https://api.xapp.ai/partner/graphql \
  -H "Authorization: Bearer $PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "{ partner { business(businessId: \"biz-48213\") { status analytics { leads { total } } } } }"}'
```

* Enum values such as `status: live` are written without quotes in GraphQL, where REST takes `?status=live`.
* One request can ask for `analytics` on at most **25** businesses. Page with `first: 25` when you want each business's analytics.
* `partner.business(businessId:)` is `null` for a business that does not exist or is another partner's.
* Bad input, such as an unknown platform, an invalid date range or an unknown cursor, returns an error with `extensions.code` set to `BAD_USER_INPUT`.
* GraphQL only reads. A mutation or subscription returns an error with `extensions.code` set to `GRAPHQL_VALIDATION_FAILED`. To make a change, send an event.

## Webhooks

Register a webhook and we send your system an event whenever one of your businesses changes, so you don't have to poll.

### Register it

On your organization's **Developer Tools** page in Studio (owners and admins):

1. Enter an `https` URL on your servers and click **Save**. It must use a public host name, not an IP address or a local name.
2. Copy the **signing secret**. It is shown this once. Studio keeps only its last four characters.
3. Click **Send a test event** to check your endpoint. Studio shows how it answered.

An organization has one webhook. Changing its URL keeps the secret. **Rotate secret** makes a new one and the old one stops signing at once, so switch your system over straight away. **Delete webhook** stops the events. The page also shows how the last delivery went.

### What we send

Each event is a `POST` with a JSON body in the same envelope as the events you send us:

```json
{
  "id": "evt_5f0c2a9e7d1b4c3a8e6f0d2b9a7c1e4f",
  "type": "business.live",
  "version": "1",
  "occurredAt": "2026-11-13T15:20:00.000Z",
  "businessId": "biz-48213",
  "data": { "business": { "businessId": "biz-48213", "status": "live", "…": "…" } }
}
```

| Header | Value |
|---|---|
| `Content-Type` | `application/json` |
| `X-XAPP-Event` | The event `type` |
| `X-XAPP-Event-Id` | The event `id` |
| `X-XAPP-Signature` | `t=<unix seconds>,v1=<hex HMAC-SHA256 of "t.body">`, signed with your secret |

| Event | Sent when | `data` |
|---|---|---|
| `business.setup_completed` | A business is built | `business` |
| `business.setup_failed` | Setup stopped | `failureReason` |
| `business.live` | A business is ready | `business` |
| `business.book_online.live` | Google sent Book Online its first booking traffic | `googlePlaceId`, `liveSince` |
| `business.stopped` | A business is turned off | `business` |
| `business.status_changed` | Every status change, after the events above | `previousStatus`, `status`, `business` |
| `business.widget.installed` | The widget first loads on the business's website, whether or not it is on yet | `installedSince`, `business` |
| `business.widget.live` | The widget first loads on the business's website after it was turned on | `liveSince`, `business` |
| `webhook.test` | You click **Send a test event** | `message` |

`business` is the business as `GET /partner/v1/businesses` returns it, without the install steps; read the business for those. `business.status_changed` is the one event to handle if you only want status: every change sends it. The two widget events usually come with no status change, so `business.status_changed` does not follow them. Each is sent once per business.

### Check the signature

Compute the HMAC-SHA256 of `"<t>.<raw body>"` with your secret, compare it to `v1` in constant time, and reject a `t` more than 5 minutes old:

```js
const crypto = require("crypto");

function verify(rawBody, header, secret) {
  const parts = Object.fromEntries(header.split(",").map((part) => part.split("=")));
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${rawBody}`).digest("hex");
  const fresh = Math.abs(Date.now() / 1000 - Number(parts.t)) < 300;
  return fresh && expected.length === parts.v1.length &&
    crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
}
```

Use the body exactly as received, before any JSON parsing.

### Answering and retries

* Answer `2xx` within **10 seconds**, then do the work. Anything else, a redirect or no answer is a failed delivery.
* A failed delivery is tried again after 1 minute, 5 minutes, 30 minutes and 2 hours, then every 6 hours: about a day in all. After that we are alerted and stop.
* One business's events arrive in order, and a failing event holds back only that business's later ones. Still sort by `occurredAt`, and ignore a status older than one you have.
* An event can arrive more than once. De-duplicate on `id`.

## Errors

Errors other than GraphQL's are JSON with a `message`, for example `{"message": "Business not found"}`.

| Status | Meaning |
|---|---|
| `400` | The request is invalid. The message says why. |
| `401` | No key, or a key that is wrong or revoked |
| `403` | The key cannot use this route, for example an organization API key that is not a partner key. See also the note below. |
| `404` | No such business for your organization |
| `422` | A `business.update_requested`, `lead.captured` or `call.completed` names a business you have never set up. Send `business.setup_requested` first. Nothing was stored. |
| `429` | Throttled. Retry with backoff. |

A firewall in front of the API also answers `403` to a body that looks like an attack, such as a website of `javascript:alert(1)`. The request never reaches the API. Check the event's fields against the [API reference](https://api.xapp.ai/partner/docs): websites must be `http` or `https` URLs.
