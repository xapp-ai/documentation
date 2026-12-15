---
title: Lead Origin
sidebar_label: Lead Origin
description: The fields that say where each lead came from (chat, form, AI agent, partner or phone), who submitted it (a person, an AI agent or a bot), which AI assistant sent the visitor, the device the visitor was on, where they show in Studio (the Source card on a lead), how to filter by them, and where they appear in emails and webhooks.
---

Every lead records where it came from: the channel it arrived on, how the person got in touch, whether an AI or a person handled it, and which system captured it. Together these fields are the lead's **origin**. You see them in Studio, you can filter the leads dashboard by them, and they are sent with lead emails and webhooks.

## The fields

| Field | Name in Studio | What it says | Values |
|---|---|---|---|
| `source` | **Channel** | The channel the lead arrived on | `chat-widget`, `form-widget`, `mcp`, `webmcp`, `partner`, `email`, `phone`, and older values such as `widget` |
| `contactMethod` | **Contact method** | How the person got in touch | `chat`, `form`, `phone`, `email`, `sms`, `other` |
| `agentType` | **Handled by** (formerly Agent type) | Who handled (answered) the conversation. Not who submitted the lead: see [Submitted by](#submitted-by) | `ai` (an AI assistant), `human` (a person), `self_serve` (the person filled in a form on their own), `unknown` |
| `sourceSystem` | **Source system** | The system that captured the lead | `xapp-ai` (our widgets and AI agent endpoints), `partner` (a partner platform), or the system an emailed lead came from, such as `servicetitan` |
| `captureSurface` | **Capture surface** | The exact place it was captured | `chat-widget`, `form-widget`, `widget`, `mcp`, `webmcp`, `partner-api` |
| `capturePlatform` | **Capture platform** | The platform it was captured on | `xapp-ai`, or for a partner lead the partner's platform name (lowercase, with dashes) |
| `utmSource`, `utmMedium`, `utmCampaign` | **UTM source**, **UTM medium**, **UTM campaign** | The marketing campaign that brought the visitor | Whatever the page's UTM tags said |
| `aiReferral`, `aiReferralMethod` | **AI assistant** (beta) | The AI assistant that sent the visitor to the website, and how XAPP knows | See [AI assistant referrals](#ai-assistant-referrals) |
| `submittedBy` | **Submitted by** (beta) | Who submitted the lead, by which route, and whether their identity checked out | See [Submitted by](#submitted-by) |
| `deviceType` | **Device** (beta) | The kind of device the visitor was on when they sent the lead | `desktop`, `mobile`, `tablet`. See [Filter leads by device](#filter-leads-by-device) |

A field is left empty when it isn't known. Values the lead arrives with always win; XAPP fills in only the ones that are missing.

### What each kind of lead gets

| The lead came from | Channel | Contact method | Handled by | Source system | Capture surface | Capture platform |
|---|---|---|---|---|---|---|
| Your [form widget](/help/channels/form-widget) | `form-widget` | `form` | `self_serve` | `xapp-ai` | `form-widget` | `xapp-ai` |
| Your [chat widget](/help/channels/chat-widget) | `chat-widget` | `chat` | `ai` | `xapp-ai` | `chat-widget` | `xapp-ai` |
| An outside AI agent through your MCP endpoint (see [AI agent discovery](/docs/ai-agents/ai-agent-discovery)) | `mcp` | `chat` | `ai` | `xapp-ai` | `mcp` | `xapp-ai` |
| An AI agent using the tools the chat widget adds to your web page (WebMCP) | `webmcp` | `chat` | `ai` | `xapp-ai` | `webmcp` | `xapp-ai` |
| A partner's platform, through the [Partner API](/docs/partners/partner-integration) | `partner` | as the partner sent it, else `form` | as the partner sent it, else `unknown` | `partner` | `partner-api` | the partner's platform |
| A phone call from a partner's phone agent, when it produces a lead | `partner` | `phone` | `ai` or `human`, as the partner sent it (default `ai`) | `partner` | `partner-api` | the partner's platform |

Leads from older chat widgets (`widget`) get contact method `chat` and agent type `unknown`. Leads captured from email get their origin from the email they came in, for example `servicetitan`, `jobber-booking` or `direct-email` as the source system.

## AI assistant referrals

:::info Beta
The AI assistant field is in beta. It is filled in on every account for leads captured after it shipped; leads from before then have no value.
:::

When someone asks an AI assistant such as ChatGPT for a pro, follows its link to the business's website and then leaves a lead there, the lead records which assistant sent them. This is different from a lead an AI agent created itself through your MCP endpoint (Channel `mcp`): that lead is the agent's own and has no AI assistant value.

| `aiReferral` | Shown as |
|---|---|
| `chatgpt` | ChatGPT |
| `gemini` | Gemini |
| `claude` | Claude |
| `perplexity` | Perplexity |
| `copilot` | Copilot |
| `meta-ai` | Meta AI |
| `grok` | Grok |
| `deepseek` | DeepSeek |
| `you` | You.com |
| `phind` | Phind |
| `google-ai-overview` | Google AI Overview |

`aiReferralMethod` says how the assistant was found. The first of these that names an assistant wins:

1. `utm`: the visitor's link carried the assistant's UTM tag, for example `utm_source=chatgpt.com`, which ChatGPT adds to many of its links.
2. `referrer`: the browser reported the assistant's site (for example `chatgpt.com`) as the page the visitor came from.
3. `visit`: the widget recorded the assistant on an earlier page of the same visit, before the lead was left.

It applies to chat, form, booking page and Reserve with Google leads alike.

**What it can't see.** Assistant apps, such as ChatGPT's phone app, often open links without a referrer or a UTM tag, so those visits look like someone typed the address and are not attributed. A homeowner who calls the phone number shown on an assistant's business listing never reaches the website, so that call is not attributed either. Treat the count as a floor, not a total.

## Submitted by

:::info Beta
Submitted by is in beta. It is filled in on every account for leads captured after it shipped; leads from before then have no value.
:::

**Submitted by** says who sent the lead: a person, an AI agent acting for one, or a bot. It is not the same as **Handled by**, which says who answered the conversation. A person can fill in your form on their own (Handled by: self serve, Submitted by: Person), and an AI agent can fill in the same form for them (Handled by: self serve, Submitted by: AI agent).

Each lead records four things:

| Part | What it says | Values |
|---|---|---|
| **Who** | Who submitted the lead | **Person**, **AI agent** (with its name and the company that runs it, for example *ChatGPT-User (OpenAI)*), **Bot** (automated traffic that works for no one in particular), **Unknown** |
| **Route** | How the lead reached you | **Website widget**: through your chat or form widget, judged from the signals of the visit it came from (the browser's user agent and client hints, signatures and the network it came from). **MCP endpoint**: an AI agent called your business's AI agent endpoint directly. **Partner referral**: a partner concierge handed the person over, with the assistant they were using when the partner says, for example *Partner referral via Claude*. **Other**: phone, email and partner API leads |
| **Verification** | Whether the agent's identity checked out | **Verified**: checked against the addresses the agent's operator publishes, or against its signature. **Unverified**: it said who it was, but nothing proved it. **Can't verify**: there is no way to check this agent, for example a name an agent gave itself. **Spoofed**: the check failed, so the request only claimed to be that agent |
| **Confidence** | How sure XAPP is that it was an agent at all | **High**, **Medium**, **Low**. A name that comes from how a browser behaves rather than from what it declares (for example a browser that looks like an assistant's) is medium confidence, and such leads can be spam |

An agent claim that arrives without proof, for example caller details sent to the public lead API by someone other than XAPP's own agent server, is shown as **Unverified** and is not counted as an AI agent.

### Where it shows

- **On a lead:** the **Source** card has a **Submitted by** row (who, with a Verified, Unverified, Can't verify or Spoofed badge and the confidence for agents and bots) and a **Route** row.
- **On the Leads list:** click **Filters** and pick **Person**, **AI agent**, **Bot** or **Unknown** in **Submitted by**. A **Submitted by** chip shows the filter, **Clear All** removes it, and it is kept in the page's address (`submittedByKind=agent`). Turn on **Show Submitted by** to show who submitted each lead on its row.

Leads from before this feature have no value and are left out while the filter is on.

### Why the numbers differ from the Traffic page

The **Traffic** page counts AI agent visits and form submits from the widgets' own events. That count includes partial saves, submits that never became a lead, spam and test traffic. **Submitted by** is set on leads only, after they are stored, so the number of leads marked **AI agent** is lower than the Traffic page's agent form submits for the same dates. Test leads are counted only when the Leads list shows them.

## Where it shows in Studio

### On a lead

Open a lead from **Leads**. The **Source** card shows:

- **Channel**, **Referring source** and **Received** on the first row. Click Channel or Referring source to see every lead with the same value.
- Below them, each origin field that has a value: **Contact method**, **Handled by**, **Source system**, **Capture surface**, **Capture platform**, **UTM source**, **UTM medium** and **UTM campaign**. These show the stored value as it is, for example `self_serve` or `chat-widget`.
- **Submitted by** and **Route**: who submitted the lead and how. See [Submitted by](#submitted-by).
- **AI assistant**, when an assistant sent the visitor: its name and how it was found, for example **ChatGPT (UTM tag)**, **Gemini (referrer)** or **Claude (visit)**.

In the **Leads** list, the icon on each row shows the channel. Leads from AI agents (MCP and WebMCP) have a robot icon.

### On the Leads Dashboard

The **Leads Dashboard** has a chart for each origin field: **Contact Method**, **Handled By** (formerly Agent Type), **Capture Platform**, **Source System** and **Capture Surface**. Next to the UTM charts, the **AI Assistant** chart counts leads by the assistant that sent the visitor, using the names in the table above. Like the UTM charts, it appears only when at least one lead in the date range has a value. Clicking it doesn't filter the dashboard. Here the values are written out: dashes and underscores become spaces and each word is capitalized, so `self_serve` shows as **Self Serve**, `partner-api` as **Partner Api** and `xapp-ai` as **XAPP AI**. A few have their own names: `chat-widget` and `widget` show as **Chat**, `form-widget` as **Form**, `mcp` as **MCP** and `webmcp` as **WebMCP**.

## Filter the dashboard by origin

1. Open the **Leads Dashboard**.
2. Click a slice in the **Contact Method**, **Handled By**, **Capture Platform** or **Source System** chart. For example, click **MCP** to see only leads from AI agents.
3. The whole dashboard now counts only those leads, and the filter shows as a chip at the top, named after the chart you clicked. Remove the chip to clear it.

You can combine an origin filter with the filters in **Add Filter**, such as Channel or Referring Source. The **Capture Surface** chart doesn't filter, and the other origin fields aren't in the **Add Filter** menu (Device is, see [Filter leads by device](#filter-leads-by-device)).

## Filter leads by device

:::info Beta
This filter is in beta and may change.
:::

You can narrow leads to the kind of device the visitor was on when they sent the lead: **Desktop**, **Mobile** or **Tablet**.

**On the Leads list** (an app's **Leads** page, or the organization's):

1. Click **Filters**.
2. Pick a value in **Device**.

The list shows only leads from that device, a **Device** chip shows the filter, and **Clear All** removes it. Like the other filters, it is kept in the page's address (`deviceType=mobile`), so you can bookmark the view. **View Leads Dashboard** carries it to the dashboard.

**On the Leads Dashboard:** click **Add Filter**, then pick **Desktop**, **Mobile** or **Tablet** under **Device**. The whole dashboard then counts only those leads. Remove the chip to clear it.

**How the device is decided.** The chat and form widgets record the visitor's device on each visit, from the browser's user agent, its client hints and the screen size. This is the same classification as the [device filter on the Traffic page](../traffic/filter-by-device.md). A lead takes the device of the visit it was sent from.

**Leads with no device.** Leads from before this feature have no device, and neither do leads that did not come through a widget (phone calls, partner leads, leads that AI agents send through the API, emailed leads). While a device filter is on, these leads are left out.

## In lead emails and webhooks

The AI assistant fields (`aiReferral`, `aiReferralMethod`), Submitted by (`submittedBy`) and the device (`deviceType`) are not sent in lead emails or webhooks yet. They are in Studio and the lead API only.

**Lead notification emails.** Each origin field that has a value is listed with the lead's other details, under these names: Contact method, Agent type (Handled by in Studio), Source system, Capture surface, Capture platform, UTM source, UTM medium and UTM campaign.

**Webhooks.** The lead payload sent by a Webhook integration (set up under **Integrations** in Studio) carries the origin in a `taxonomy` object, with only the fields that have a value. It is left out when the lead has none:

```json
"taxonomy": {
  "contactMethod": "form",
  "agentType": "self_serve",
  "sourceSystem": "xapp-ai",
  "captureSurface": "form-widget",
  "capturePlatform": "xapp-ai",
  "utmSource": "google",
  "utmMedium": "cpc",
  "utmCampaign": "spring-tuneup"
}
```

A webhook set to send a **flat** payload gets the same values as top-level keys instead: `contact_method`, `agent_type`, `source_system`, `capture_surface` and `capture_platform` (each `null` when unknown), plus `utm_source`, `utm_medium` and `utm_campaign`. When you map fields yourself, use `taxonomy.contactMethod`, `taxonomy.agentType` and so on.
