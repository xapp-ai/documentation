---
title: Google Analytics 4
sidebar_label: Google Analytics 4
description: Record every lead as a generate_lead conversion in your Google Analytics 4 property, credited to the traffic source that brought the visitor.
---

The Google Analytics 4 integration records every lead your chat and form widgets capture as a `generate_lead` event in your GA4 property. GA4 credits each lead to the traffic source that brought the visitor, so you can see which campaigns, ads and pages produce leads, and use the event as a conversion.

No names, email addresses or phone numbers are sent to Google.

## What it sends, and when

Each lead is sent once, after XAPP AI has read and tagged it, shortly after the lead arrives. The event is dated to when the lead was captured.

- **From the page, when your Google tag is there.** If your website loads the Google tag (gtag.js or Google Tag Manager) for the same GA4 property, the form widget sends `generate_lead` from the visitor's browser the moment they submit.
- **From our server otherwise.** Chat leads, and form leads where the Google tag isn't loaded or is blocked, are sent from our server with the Measurement Protocol. The visitor's Google Analytics ID is carried over from your site's `_ga` cookie, so the lead is still credited to the visit's traffic source. When there is no `_ga` cookie, the lead is still counted but shows as Direct / Unassigned. This includes sites whose cookie banner holds back Google Analytics until the visitor accepts.
- **Details follow.** When the AI has worked out what the lead is about, a second event, `lead_details`, carries those details. It has the same `event_id` as the lead and is not a second lead. (A `generate_lead` sent from our server carries the details too; one sent from the browser can't, because it goes out before the lead is analyzed.)

Visitors whose browser sends a Global Privacy Control signal are not sent to Google. Partial leads, where the visitor didn't finish, are not sent.

## Before you start

You need, from your GA4 property:

- **Measurement ID**: starts with `G-`, for example `G-ABC123XYZ`.
- **Measurement Protocol API secret**: a secret you create for the web data stream.

Both are on the same page in GA4:

1. In Google Analytics, open **Admin**.
2. Under **Data collection and modification**, open **Data streams** and choose your website's web stream.
3. The **Measurement ID** is at the top of the stream page. Copy it.
4. Open **Measurement Protocol API secrets**, click **Create**, give it a name such as `XAPP AI`, and copy the **Secret value**.

Your plan must include integrations. Contact [support](/help/support) if Google Analytics 4 isn't offered when you add an integration.

## Set it up

1. In Studio, open the app (location) and go to **Integrations**.
2. Click **Add Integration** and choose **Google Analytics 4**.
3. In **Google Analytics 4 Setup**, enter the **Measurement ID**. It must start with `G-`; a `UA-`, `AW-` or `GTM-` ID won't be accepted.
4. Enter the **API Secret**.
5. Click **Connect**. You'll see **Google Analytics 4 Connected**.

The API secret is stored encrypted and is never shown in full again. To change it, see [See and change your current settings](#see-and-change-your-current-settings).

**Several locations on one website?** Enter the same Measurement ID and API secret on each location. Every event carries the page it came from and the location's name, so you can report by page, landing page or location.

## See and change your current settings

When GA4 is connected, its row on the **Integrations** tab lists the Measurement ID and shows the API secret only by its last four characters, for example `****1234`.

To change the Measurement ID or the API secret, click **Settings** on the Google Analytics 4 row, change what you need and click **Connect**. Leave **API Secret** empty to keep the saved one, or enter a new secret to replace it. The new Measurement ID is used for every page and lead from then on.

The saved settings are shown only to people who can edit the app.

## Events and parameters

### `generate_lead`

Sent once for every lead.

| Parameter | What it holds |
|---|---|
| `lead_id` | The lead's id in XAPP AI |
| `event_id` | An id for the lead's events, shared with `lead_details` |
| `lead_source` | Where it was captured: `form-widget`, `chat-widget` or another [lead channel](/help/leads/lead-capture) |
| `form_placement` | For form leads, how the form was opened: `side_button`, `site_button`, `embedded`, `auto_open`, `hosted_page` or `chat` (opened from a link in the chat) |
| `request_type` | The request option the visitor chose, for example `schedule_visit`, `get_quote` or `contact_us`. See [Request options](#request-options) |
| `request_label` | The option as the visitor saw it, for example `Contact Us` |
| `page_location` | The page the lead was captured on, with only campaign parameters kept (`utm_*`, `gclid`, `gbraid`, `wbraid`, `dclid`, `fbclid`, `msclkid`) |
| `page_referrer` | The page the visitor came from, trimmed the same way |
| `location_id` | The app (location) id |
| `location_name` | The app (location) name |
| `session_id` | The visitor's GA4 session, when known. For chat leads this is how the lead is credited to the visit's traffic source. |

### An event for each request option

When the visitor chose one of your form's [request options](#request-options), a second event named after that option is sent with the lead, with the same parameters as `generate_lead`:

| Option | Event |
|---|---|
| Schedule Visit | `lead_schedule_visit` |
| Get Quote | `lead_get_quote` |
| Contact Us | `lead_contact_us` |
| Request Inspection (your own) | `lead_request_inspection` |

The event is sent once per lead, for form and chat leads, in addition to `generate_lead`: it describes the same lead, not another one. The name is `lead_` and the option's `request_type`, with anything other than letters and numbers turned into underscores, cut at 40 characters.

### `lead_details`

Sent when the lead has been analyzed, with all the `generate_lead` parameters above plus whichever of these the analysis produced:

| Parameter | What it holds |
|---|---|
| `contact_type` | The kind of contact the AI identified |
| `service_type` | The service asked for |
| `job_type` | The kind of job |
| `urgency` | How urgent the request is |
| `high_value_lead` | `true` or `false`, from your [high-value lead](/help/ai/high-value-lead) settings |

No monetary `value` or `currency` is sent.

### Request options

`request_type` and `request_label` say which of your form's request options the visitor picked under "What can we help you with?".

- **Your own options.** `request_type` is the option's name in lower case with underscores: "Request Inspection" becomes `request_inspection`. If you rename an option, its `request_type` and its event name change too, so mark the new event as a key event in GA4 and update any report that uses the old one.
- **Chat leads** carry them when the visitor picked, or typed exactly, **Schedule Visit**, **Get Quote** or **Contact Us** in the chat. Option names of your own are not recognized in chat.
- **Nothing chosen.** When the form has no request options, or the visitor didn't pick one, both are left out and only `generate_lead` is sent.

`request_type` is the visitor's own choice. `contact_type` is what the AI made of the whole request, and the two often differ: many visitors who choose "Contact Us" are asking for service.

To report on a parameter such as `request_type`, `form_placement` or `location_name`, register it in GA4 as a custom dimension: **Admin > Data display > Custom definitions > Create custom dimension**, scope **Event**, with the parameter name exactly as above.

## Mark the lead as a key event

GA4 counts an event as a conversion once you mark it as a **key event**:

1. In Google Analytics, open **Admin**.
2. Under **Data display**, open **Events**. `generate_lead` appears here after the first lead is received (this can take up to a day).
3. In the `generate_lead` row, turn on **Mark as key event**.

You don't have to wait for the first lead: under **Data display > Key events**, click **New key event** and enter `generate_lead`.

To count request options separately instead, see [Separate conversions per request type](#separate-conversions-per-request-type). Don't mark `lead_details`: it describes the same lead and would count it twice.

## Separate conversions per request type

To count, for example, "Contact Us" and "Schedule Visit" as separate conversions in Google Ads, mark each option's own event as a key event. You don't need to create any events or rules in GA4.

1. In Google Analytics, open **Admin**. Under **Data display**, open **Key events**.
2. Click **New key event** and enter the option's event name, such as `lead_contact_us`.
3. Repeat for each option you want to count, such as `lead_schedule_visit`.
4. In Google Ads, with the GA4 property linked, import the new key events as conversions.

:::caution[Don't count the same lead twice]
Each lead with a request option sends both `generate_lead` and the option's event. In Google Ads, use one or the other as a **primary** conversion:

- To bid on request types separately, make the option events primary and set `generate_lead` to **secondary**, or don't import it.
- To bid on all leads alike, keep `generate_lead` primary and set the option events to **secondary**.

In GA4, marking both as key events counts each of these leads twice in the total **Key events** number. To count leads, look at `generate_lead` alone.

Leads where the visitor chose no option send only `generate_lead`, so they aren't in any option's conversion.
:::

## Check that it works

**Realtime.** Submit a test lead through your form or chat widget, then open **Reports > Realtime** in GA4. `generate_lead` shows under **Event count by Event name** shortly after the lead appears in Studio.

**DebugView.** DebugView (**Admin > Data display > DebugView**) shows events only from a browser in debug mode:

1. Open [Tag Assistant](https://tagassistant.google.com), connect it to your website, and leave that window open.
2. In the Tag Assistant window, submit a test lead through your form widget.
3. In DebugView, choose that device. `generate_lead` appears with its parameters when your page loads the Google tag for this property, because then the browser sends it.

Events sent from our server, which is every chat lead, every `lead_details` and form leads on pages without the Google tag, don't carry the debug flag, so they don't appear in DebugView. Check those in **Realtime**, or in your reports the next day.

**Nothing arrives?** Check the Measurement ID matches the property you're looking at. Google accepts events sent with a wrong API secret without an error and then drops them, so if form leads appear but chat leads don't, create a new API secret and enter it under **Settings** on the Google Analytics 4 row.
