---
title: Studio Assistant Tools in Claude and ChatGPT
sidebar_label: Studio Assistant Tools
description: Use the Studio assistant's tools from Claude or ChatGPT to find pages in Studio, read your Location's settings and change them after you confirm a preview.
---

:::info Beta
This feature is in beta.
:::

The tools of the [Studio assistant](/help/studio/assistant) also work from Claude and ChatGPT, through the same connection as [XAPP Analyst](/help/analyst). Ask in your assistant app what you would ask in Studio: "pause Call Connect for our downtown Location", "change our chat greeting", "where do I change who gets lead emails?".

## Who can use them

Anyone with an XAPP Studio login. **You do not need XAPP Analyst access**: these are Studio's own tools, not XAPP Analyst features.

You sign in with your XAPP Studio login, and the tools see and change only what you can see and change in Studio, with the same roles. Someone who can view a Location but not edit it can use the tools that read and find things; when they ask for a change, they are told their access does not allow it, before anything is previewed. Plan and add-on rules apply as they do in Studio.

To connect, follow [Getting Access](/help/analyst/getting-access). The Studio assistant tools appear beside XAPP Analyst's own tools; nothing else needs to be added.

## Name the Location

In Studio the assistant knows which Location is on your screen. Claude and ChatGPT do not, so name the Location (or the organization) in your request. If it is not clear which one you mean, the assistant asks.

## The tools

**Find things.** These build a link to a page in Studio, which opens in your browser.

| Tool | What it does |
| --- | --- |
| `open_studio_page` | A link to a page or setting in Studio, such as a Location's Availability, Booking or Integrations settings. Only pages your account can open are offered. |
| `open_leads_dashboard` | A link to the leads dashboard or the leads list, with a date range and filters. |
| `open_lead` | A link to a single lead. |

**Read.** These change nothing.

| Tool | What it does |
| --- | --- |
| `get_lead_stats` | A period's leads counted one way: by channel, referring source, urgency, contact type, service type, job type or day of the week. |
| `get_integrations` | The integrations a Location has connected, with their status, and the ones it can add. |
| `get_recent_changes` | What the assistant changed recently on a Location. |
| `get_call_connect` | Whether a Location has Call Connect, and each of its settings. |
| `get_bulk_run` | The progress and per-business results of a [bulk run](/help/studio/assistant#bulk-runs). |

**Change.** Each of these shows you the change first and makes it only after your yes. See [How a change works](#how-a-change-works).

| Tool | What it changes |
| --- | --- |
| `update_business_hours` | The days and hours the Location is open. |
| `update_chat_greeting` | The chat's first message to a new visitor. |
| `update_theme_color` | The main colour of the chat on your website. |
| `update_booking_settings` | The on/off choices of the Booking settings page. |
| `update_notification_recipients` | Who receives lead emails. |
| `set_widget` | Turns the chat or a form on your website on or off. |
| `update_business_description` | The business description. |
| `update_faq` | The Location's FAQs. |
| `change_lead_stage` | A lead's stage. |
| `add_lead_note` | Adds a note to a lead. |
| `create_traffic_share_link` | Makes a read-only link to a Location's traffic report. |
| `update_call_connect_settings` | Call Connect's settings: pause, numbers to call, which leads, calling hours and the rest. |
| `add_call_connect` | Adds Call Connect to a Location and sets it up. It always shows the price, when any free period ends and what happens then, and asks first. |
| `onboard_business` | Sets up a new business. See [Set up a new business](/help/studio/assistant#set-up-a-new-business). |
| `onboard_businesses`, `change_many_businesses`, `manage_bulk_run` | Start, cancel or resume a bulk run. See [Bulk runs](/help/studio/assistant#bulk-runs). |

Each tool behaves as it does in Studio; the [Studio assistant](/help/studio/assistant) page describes what each change covers and what it will not do. Holiday hours and days off are covered in [Update Availability](/help/analyst/update-availability).

## How a change works

1. **Preview.** You ask for a change. The tool changes nothing yet: it returns what would change, as it is now and as it would be, and your assistant shows it to you and asks whether to apply it.
2. **Your yes.** You agree in your next message. Only then does the assistant call the tool again to apply the change.
3. **Your assistant app may ask too.** Claude and ChatGPT may ask you to approve a tool that changes something before it runs. That is a second check, in addition to the preview.

A preview can be applied only once, no sooner than 10 seconds after it was shown and within 10 minutes. After that, ask again and you get a new preview. If you say no, or ask for something different, nothing is changed.

Every change made this way is listed on the Location, under **Changes made by the assistant**, marked **in Claude or ChatGPT**. See [See what the assistant changed](/help/studio/assistant#see-what-the-assistant-changed).

## Only in Studio

These work in the Studio assistant but not from Claude or ChatGPT:

| What | Why |
| --- | --- |
| Filling in a form for you to review | It opens the form on the Studio page beside the conversation. There is no Studio page in Claude or ChatGPT. |
| Inviting a member, and inviting the owner when setting up a business | Studio sends an invitation only to an email address you typed in the conversation. Outside Studio, the tools cannot see your messages, so they cannot check where an address came from. Invite people on the **Members** page in Studio. |
| Sending the install instructions by email | The same reason: the address must be one you typed. Send them from the **Install** page in Studio, or ask for the install code instead. |

## Limits

- **30 changes an hour** per person through Claude and ChatGPT. Past that, the assistant says so and nothing is changed; try again later or make the change in Studio.
- Reading and finding things have no hourly limit of their own; the connection's general request limit applies to every tool.
