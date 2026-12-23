---
title: Slack
sidebar_label: Slack
description: Post each new lead to a Slack channel, with its summary, contact details and a link to open it in Studio.
---

:::info Beta
This integration is in beta and is marked **Beta** in Studio; details may change while it is in beta.
:::

The Slack integration posts each new lead to one Slack channel, so your team sees it where they already work. It is a notification, like the lead email: it doesn't replace the email or send leads to a CRM.

## What it posts, and when

Each lead is posted once, after XAPP AI has read and tagged it, shortly after the lead arrives. A later update to the same lead isn't posted again. The message has:

- a title like the lead email's subject
- a summary of the request
- the service, name, phone, email and source, where the lead has them
- a **View lead** link that opens the lead in Studio
- the name of the business, so several locations can share a channel

Anyone in the channel can see the customer's contact details, so choose a channel with the right people in it.

### Which leads are posted

Slack follows the same rules as the lead email:

| Lead | Posted? |
|---|---|
| Spam | Yes, labelled as spam in the title. If your lead email filters leave spam out, Slack does too. |
| Unfinished form (partial lead) | Only when **Partial Lead Email Notifications** is on in the app's settings |
| Test lead | Yes, with `[TEST]` at the start of the title |
| Lead without enough information to act on | No |
| Lead that came in through a connected inbox | No, you already have that email |

If you've added lead emails with filters on the **Integrations** page, such as contact types or high-value leads only, a lead that matches none of them isn't posted to Slack.

## Before you start

You need an **incoming webhook URL** from Slack, which is tied to one channel. Your Slack workspace may require an admin to approve the app.

1. Go to [api.slack.com/apps](https://api.slack.com/apps), click **Create New App** and choose **From scratch**. Name it, for example `XAPP AI leads`, and pick your workspace.
2. Open **Incoming Webhooks** and turn on **Activate Incoming Webhooks**.
3. Click **Add New Webhook**, choose the channel and allow it.
4. Copy the **Webhook URL**. It starts with `https://hooks.slack.com/services/`.

Treat the URL like a password: anyone who has it can post to your channel. See [Slack's guide to incoming webhooks](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/) for more.

## Set it up

1. In Studio, open the app (location) and go to **Integrations**.
2. Click **Add Integration** and choose **Slack**.
3. In **Slack Setup**, paste the **Webhook URL**. Only a `https://hooks.slack.com/services/` address is accepted.
4. Click **Connect**. You'll see **Slack Connected**.
5. Click **Settings** on the Slack row and then **Send test message**, then check the channel.

The URL is stored encrypted and is never shown again, not even in part. Studio only tells you that one is saved.

## Change the channel

A webhook always posts to the channel it was made for. To post somewhere else, add a new webhook in Slack for that channel, click **Settings** on the Slack row, paste it in and click **Save**. It replaces the saved one.

## If a message doesn't arrive

Click **Settings** on the Slack row, then **Send test message**. If Slack refuses it, Studio shows the reason. The usual cause is that the webhook or its Slack app was removed, or the channel was archived: make a new webhook and save it.

For a particular lead, open it in Studio and look under **Integrations**, which shows whether Slack was sent, skipped or failed, and why. A problem with Slack never holds up your lead email or your other integrations.
