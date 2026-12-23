---
title: Reading Leads
sidebar_label: Reading Leads
description: Read your businesses' leads through the partner API, for one business or all of them, by date range and a page at a time.
---

Read the leads your businesses received, with contact details, the conversation and the AI analysis. Ask for one business or for all of them at once.

:::note Beta
Reading leads is in beta. Its API paths contain `beta`, and its responses may change.
:::

## Endpoints

| Method and path | What it returns |
|---|---|
| `GET /partner/beta/leads` | Leads from all your businesses |
| `GET /partner/beta/businesses/{businessId}/leads` | One business's leads. `businessId` is your own id for it, URL-encoded |

Use your [partner API key](/docs/partners/partner-api-keys). It reads only your own organization's businesses.

```bash
curl "https://api.xapp.ai/partner/beta/leads?from=2026-12-01T00:00:00Z&to=2026-12-08T00:00:00Z" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

Both take the same query parameters:

| Parameter | What it does |
|---|---|
| `from` | Start of the range, ISO 8601. Leads captured at this moment are included. Without it, 30 days before `to` |
| `to` | End of the range, ISO 8601. Leads captured at this moment are **not** included. Without it, now |
| `limit` | Leads per page, 1 to 100. Default 50 |
| `cursor` | The `nextCursor` of the page before |

A range can be at most 366 days.

## The response

Leads come newest first.

```json
{
  "from": "2026-12-01T00:00:00.000Z",
  "to": "2026-12-08T00:00:00.000Z",
  "leads": [
    {
      "lead_id": "3f7c1e88-2b1a-4c55-9d0e-7a6b5c4d3e21",
      "captured_at": "2026-12-07T14:03:11.000Z",
      "business_id": "biz-48213",
      "environment": "production",
      "full_name": "Jane Doe",
      "email": "jane@example.com",
      "phone": "5555550123",
      "source": "form-widget",
      "contact_method": "form",
      "contact_type": "SERVICE_REQUEST",
      "urgency": "HIGH",
      "high_value_lead": true,
      "summary": "Homeowner reports the AC stopped cooling overnight and wants someone out today."
    }
  ],
  "nextCursor": "eyJmcm9tIjoi…"
}
```

The example is shortened. Each lead is the webhook integration's [flat payload](/help/integrations/integration-webhook#flat-payload), so code that reads one reads the other. Every key listed there is always present, and `null` when unknown. The one difference: `business_id`, your own id for the business, takes the place of `app_id`, `organization_id` and `reference_id`.

These are the leads that [analytics](/docs/partners/partner-integration#analytics) counts. Test and abandoned leads are left out. A business that is not set up yet has none.

## Paging

Pass `nextCursor` back as `cursor` for the next page. The last page has no `nextCursor`.

```bash
curl "https://api.xapp.ai/partner/beta/leads?limit=100&cursor=$NEXT_CURSOR" \
  -H "Authorization: Bearer $PARTNER_KEY"
```

The cursor keeps the first page's range, so leave `from` and `to` out, or send the same ones again. Leads that arrive while you page are not added to the pages you have left.

## Keeping a copy up to date

Ask for a range that ends now and starts a little before your last one ended, and match leads on `lead_id`. The overlap catches leads that took a few minutes to be analyzed, or that a visitor finished after you last asked. A day is a safe overlap.

## Errors

Errors are JSON with a `message`.

| Status | What to do |
|---|---|
| `400` | Fix the request. The message says which of `from`, `to`, `limit`, `cursor` or `businessId` is wrong |
| `401` | Send a key, or replace one that is wrong or revoked |
| `403` | Use a partner key. Other API keys do not work here |
| `404` | You have no business with that `businessId` |
| `429` | You are sending too fast. Retry with backoff |
| `5xx` | Something failed on our side. Ask for the same page again |
