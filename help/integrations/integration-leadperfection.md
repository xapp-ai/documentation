---
title: LeadPerfection
sidebar_label: LeadPerfection
---

You can send your leads to LeadPerfection through its LP Post webhook. Each lead arrives on the **Inbound Leads** page in LeadPerfection, where your team accepts, merges or deletes it before it enters your lead database.

# Connecting XAPP & LeadPerfection

The two required values come from LeadPerfection. Ask your LeadPerfection representative if you are not sure which to use.

| Setting | LeadPerfection field | Required | What it is |
| --- | --- | --- | --- |
| Client ID | Part of the LP Post URL | Yes | Your LeadPerfection client id. Leads are posted to `https://lppost.leadperfection.com/<client id>/addlead`. |
| Source ID | `srs_id` | Yes | The source / sub-source new leads are attributed to. |
| Default Product ID | `productid` | No | Must match an entry in your PRODUCTS table. |
| Rank ID | `rnk_id` | No | The lead rank / grade. LeadPerfection ships 1, 2 (Plus) and 3 (Prime); your table may differ. |
| Promoter Employee ID | `pro_id` | No | Only for leads from a home show or canvassing. |
| Sender | `sender` | No | The vendor name shown on the inbound lead. Defaults to "XAPP AI". |
| User field 1–5 | `User1`–`User5` (`lds_user_1`–`lds_user_5`) | No | Text sent with every lead. See [User fields](#user-fields). |

1. In Studio, open your app and go to the **Integrations** tab.
2. Click **Add integration** and choose **LeadPerfection**.
3. Enter the **Client ID** and **Source ID (srs_id)**, plus any optional settings.
4. Click **Connect**.
5. Send a test lead and confirm it appears on the **Inbound Leads** page in LeadPerfection.

:::note

LeadPerfection reports success even when it ignores a value it does not recognize, such as a product id that is not in your PRODUCTS table. A successful connection test confirms that XAPP can reach LeadPerfection, not that every value was accepted. Check the test lead on the Inbound Leads page.

:::

## User fields

LeadPerfection gives each account five text user fields on the lead. Each user field you fill in is sent with every lead from this app:

- **User field 2 (lds_user_2)** is the second user field on the lead (`User2` in LP Post). Use it, for example, for a location's own user ID in LeadPerfection when each location is its own app.
- **Additional fields** holds user fields 1, 3, 4 and 5 (`lds_user_1`, `lds_user_3`, `lds_user_4`, `lds_user_5`).

Values are sent exactly as you enter them, apart from spaces at either end. Leading zeros are kept: `00123` is sent as `00123`, not `123`. Each value can be up to 255 characters.

To stop sending a user field, open the LeadPerfection settings, clear the field and click **Connect**. An empty field is not sent.

Only the text user fields (1–5) are available. LeadPerfection's date, money and drop-down user fields (6–20) are not supported, because LeadPerfection silently discards a value that does not match the field's format.

## See your current settings

When LeadPerfection is connected, its row on the **Integrations** tab lists the saved settings: client id, source id, promoter id, rank id, default product id, sender and any user fields. Use it to check which LeadPerfection account and source a location's leads go to without sending a test lead.

To change a setting, click **Settings** on the LeadPerfection row. The form opens with the saved values. Change what you need and click **Connect**. Saving replaces all LeadPerfection settings for the app, so a field you leave empty is cleared.

The settings are visible only to people who can edit the app. The client id is LeadPerfection's only credential, so people with view-only access do not see it.

## Example

An app for one location, with made-up values:

| Setting | Value |
| --- | --- |
| Client ID | `ab123` |
| Source ID | `12345` |
| User field 2 (lds_user_2) | `00123` |

Every lead from this app is posted to `https://lppost.leadperfection.com/ab123/addlead` with `srs_id` `12345` and `User2` `00123`.
