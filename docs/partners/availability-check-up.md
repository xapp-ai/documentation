---
title: Availability Check-Up
sidebar_label: Availability Check-Up
description: Send a business a link, in your branding and with no sign-in, that brings its open days, holidays and days off up to date.
---

The availability check-up is a short set of questions that keeps a business's bookable days right: is it open around the clock, on weekends, on each of the coming holidays, and does it have other days off. You send the business a link. It opens on a phone or a computer, carries your branding, and needs no account or password.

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
  "partnerDomain": true
}
```

`partnerDomain` is `false` when the link is not on your own domain. You can also make a link in Studio, on the business's **Settings → Holidays & Time Off** page.

A link:

* works for **14 days**, as many times as it is opened;
* is for **one business**. Making another does not stop the earlier ones;
* stops working if Partner Branding is turned off or the business's application is deleted.

:::caution
Anyone with the link can change that business's open days, holidays and days off, so send it only to the business. It opens nothing else. It does not show days off that are already saved.
:::

## Have us email it

Add `sendTo` with one email address:

```bash
curl -X POST "https://api.xapp.ai/partner/beta/businesses/biz-48213/availability-check-up" \
  -H "Authorization: Bearer $PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "sendTo": "owner@example.com" }'
```

The response adds `sentTo` and `sentFrom`. The email carries your logo, colors and name, comes from your sender address, and has an unsubscribe link on your domain. Replies go to your support email. An address gets at most one email about the same business every 30 days.

## See when it was last completed

```bash
curl "https://api.xapp.ai/partner/beta/businesses/biz-48213/availability-check-up" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

```json
{ "businessId": "biz-48213", "lastCompletedAt": "2026-12-22T18:20:11.000Z" }
```

`lastCompletedAt` is `null` when the business has never completed one.

## What it changes

Nothing is saved until the business taps **Save** on the last screen. Then its bookable days and holidays are updated, and any days off it added join the ones it already had. You can see the result in Studio under **Settings → Holidays & Time Off**. The questions are the same as in the [Availability Check-In](/help/availability/availability-check-in).

## Errors

| Status | `code` | What to do |
|---|---|---|
| `400` | | Fix the body. The message says what is wrong |
| `403` | | Check the key |
| `404` | | You have no business with that `businessId` |
| `409` | `NOT_READY` | The business is still being set up, or was stopped |
| `409` | `NO_PARTNER_BRANDING` | Turn on **Enable Partner Branding** |
| `409` | `NO_PARTNER_SENDER` | Set up a Studio domain and a verified sender email, or leave out `sendTo` and send the link yourself |
| `409` | `SENDING_DISABLED` | Email is not turned on yet. Leave out `sendTo` and send the link yourself |
| `409` | `SENT_RECENTLY` | This address was emailed about this business in the last 30 days |
| `409` | `UNSUBSCRIBED` | This address unsubscribed. Send the link yourself if the business asks for it |

When `sendTo` is refused, no link is made. Call again without it to get one.
