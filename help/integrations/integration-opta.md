---
title: Opta
sidebar_label: Opta
---

You can send your leads to Opta, which forwards them into the company's own CRM. Every value you need is on the Opta docs page for the campaign, which Opta shares with each lead source. Ask the company's Opta contact for it if you do not have it.

# Connecting XAPP & Opta

| Setting | Opta field | Required | What it is |
| --- | --- | --- | --- |
| Opta subdomain | The part before `.opta.io` | Yes | For `https://example.opta.io`, enter `example`. You can paste the docs page address instead, and the subdomain is taken from it. |
| Company ID | `compid` | Yes | The company's id in Opta. |
| Source ID | `pubid` | Yes | Opta's id for XAPP as the lead source. |
| Campaign ID | `campid` | Yes | The campaign leads are sent to. |
| Authentication key | `auth` | Yes | The key that lets XAPP submit leads. It is a secret and is never shown in full after you save it. |
| Test mode | `test` | No | On by default. See [Test mode](#test-mode). |
| Sub ID 1, Sub ID 2 | `subid1`, `subid2` | No | Optional tracking ids, labelled **Sub ID 1 (Optional)** and **Sub ID 2 (Optional)**. |

1. In Studio, open your app and go to the **Integrations** tab.
2. Click **Add integration** and choose **Opta**.
3. Enter the values from the Opta docs page and leave **Test mode** on.
4. Click **Connect**.
5. Send a test lead and ask your Opta contact to confirm they received it.

## Test mode

Opta wants one accepted test lead before a new source goes live. While **Test mode** is on, leads are sent marked as tests and Opta does not forward them to the company's CRM.

Once Opta confirms the test lead, turn test mode off:

1. On the **Integrations** tab, click **Settings** on the Opta row.
2. Clear **Test mode**.
3. Click **Connect**.

The row then shows **Test mode: Off**. You do not need to disconnect Opta or enter the other values again.

:::caution

While test mode is on, no lead reaches the company. Check the Opta row after Opta confirms your test lead.

:::

## See and change your current settings

When Opta is connected, its row on the **Integrations** tab lists the saved settings: subdomain, company, source and campaign ids, test mode and any sub ids. The authentication key is shown only by its last four characters, for example `****D7F9`, so you can tell which key is saved without revealing it.

To change a setting, click **Settings** on the Opta row. The form opens with the saved values.

- Change only what you need and click **Connect**. Everything else stays as it is.
- The **Authentication key** field starts empty, with the saved key's last four characters shown. Leave it empty to keep the saved key, or type a new key to replace it.
- Changing **Opta subdomain** means entering the authentication key again: a saved key is only sent to the subdomain it was saved for.
- To remove a sub id, clear the field and click **Connect**.

The saved settings are shown only to people who can edit the app.
