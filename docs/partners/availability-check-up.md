---
title: Availability Check-Up
sidebar_label: Availability Check-Up
description: Send a business a link, in your branding and with no sign-in, that brings its open days, holidays and days off up to date.
---

The availability check-up is a short set of questions that keeps a business's bookable days right: is it open around the clock, on weekends, on each of the coming holidays, and does it have other days off. It can also [ask the business to connect its calendar](#ask-for-their-calendar) first. You send the business a link. It opens on a phone or a computer, carries your branding, and needs no account or password.

:::note Beta
The check-up is in beta. Its API paths contain `beta`, and its responses may change.
:::

## Before you start

**Enable Partner Branding** must be on for your organization (see [White Label Branding](/docs/partners/white-label-branding)). The page shows your logo or company name on your primary color, your support email, and your terms and privacy links.

| To have | You also need |
|---|---|
| The link on your own domain | A live Studio domain. Without one the page is the same, but its web address is an XAPP AI one |
| Us email the link for you | A live Studio domain and a verified sender email. The email comes from your address and is never sent from ours |

## Make a link

With your [partner API key](/docs/partners/partner-api-keys):

```bash
curl -X POST "https://api.xapp.ai/partner/beta/businesses/biz-48213/availability-check-up" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

`biz-48213` is your own `businessId`, the one you set the business up with.

```json
{
  "businessId": "biz-48213",
  "url": "https://studio.yourcompany.com/check-up/3qV…",
  "expiresAt": "2027-01-05T15:04:05.000Z",
  "partnerDomain": true,
  "calendar": false
}
```

`partnerDomain` is `false` when the link is not on your own domain. You can also make a link in Studio, on the business's **Settings → Holidays & Time Off** page.

A link:

* works for **14 days** (**7 days** with the calendar step), as many times as it is opened;
* is for **one business**. Making another does not stop the earlier ones;
* stops working if Partner Branding is turned off or the business's application is deleted.

:::caution
Anyone with the link can change that business's open days, holidays and days off, so send it only to the business. It opens nothing else, unless you add the calendar step below. It does not show days off that are already saved.
:::

## Ask for their calendar

Add `"calendar": true` and the page first asks the business to connect Google Calendar or Outlook. Times it is busy are then no longer offered to customers, and new bookings are added to its calendar.

```bash
curl -X POST "https://api.xapp.ai/partner/beta/businesses/biz-48213/availability-check-up" \
  -H "Authorization: Bearer $PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "calendar": true }'
```

The step is off unless you ask for it. In Studio, tick **Also ask them to connect their calendar** before you make the link. You can send `calendar` and `sendTo` together.

What the business sees:

1. "Do you keep your appointments in a calendar?", with **Google Calendar**, **Outlook** and **I don't use one**.
2. "Next, Google will ask you to allow XAPP AI, the scheduling technology *your company* uses." Google and Microsoft show the name of the app on their own screens, and that name is ours, so the page says it first.
3. Google's or Microsoft's sign-in and permission screens.
4. "Connected: Work calendar" on your page again, with **Use a different calendar** to pick another one in the same account.
5. The availability questions.

It can skip the calendar at any point and still answer the questions. At some companies an IT admin has to approve Outlook first; the business can open the link again once that is done.

:::caution
Bookings, with customers' names, contact details and addresses, are added to whichever calendar is connected. Send this link only to the business.
:::

To limit that risk, the link:

* works for 7 days instead of 14;
* only makes a first connection. It cannot replace or disconnect a calendar that is already connected;
* cannot connect a calendar again after it has opened with one connected.

To change to a different account, disconnect the calendar in Studio on the business's **Integrations** page, then make a new link.

## Have us email it

Add `sendTo` with one email address:

```bash
curl -X POST "https://api.xapp.ai/partner/beta/businesses/biz-48213/availability-check-up" \
  -H "Authorization: Bearer $PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "sendTo": "owner@example.com" }'
```

The response adds `sentTo` and `sentFrom`. The email carries your logo, colors and name, comes from your sender address, and has an unsubscribe link on your domain. Replies go to your support email. An address gets at most one email about the same business every 30 days.

## See where it stands

```bash
curl "https://api.xapp.ai/partner/beta/businesses/biz-48213/availability-check-up" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

```json
{
  "businessId": "biz-48213",
  "lastCompletedAt": "2026-12-22T18:20:11.000Z",
  "calendars": [
    { "type": "googlecalendar", "available": true, "connected": true, "calendarName": "Work calendar" },
    { "type": "outlookcalendar", "available": true, "connected": false }
  ]
}
```

`lastCompletedAt` is `null` when the business has never completed one. In `calendars`, `available` says whether that calendar can be connected yet, and `connected` whether the business has connected it, from the link or in Studio. A Google account's main calendar is usually named after its email address.

## What it changes

A calendar is connected as soon as the business allows it. None of its answers are saved until it taps **Save** on the last screen. Then its bookable days and holidays are updated, and any days off it added join the ones it already had. You can see the result in Studio under **Settings → Holidays & Time Off**. The questions are the same as in the [Availability Check-In](/help/availability/availability-check-in).

## Errors

| Status | `code` | What to do |
|---|---|---|
| `400` | | Fix the body. The message says what is wrong |
| `403` | | Check the key |
| `404` | | You have no business with that `businessId` |
| `409` | `NOT_READY` | The business is still being set up, or was stopped |
| `409` | `NO_PARTNER_BRANDING` | Turn on **Enable Partner Branding** |
| `409` | `CALENDAR_NOT_AVAILABLE` | No calendar can be connected yet. Leave out `calendar` |
| `409` | `NO_PARTNER_SENDER` | Set up a Studio domain and a verified sender email, or leave out `sendTo` and send the link yourself |
| `409` | `SENDING_DISABLED` | Email is not turned on yet. Leave out `sendTo` and send the link yourself |
| `409` | `SENT_RECENTLY` | This address was emailed about this business in the last 30 days |
| `409` | `UNSUBSCRIBED` | This address unsubscribed. Send the link yourself if the business asks for it |

When `sendTo` is refused, no link is made. Call again without it to get one.
