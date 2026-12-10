---
title: Workiz
sidebar_label: Workiz
description: Send your leads and booking requests to Workiz as unscheduled leads with the conversation as a note. Connect with a Workiz API key, and optionally file leads under an ad group and job type.
---

:::info Beta
Workiz is in beta, together with [Service Fusion](/help/integrations/integration-service-fusion) and [AccuLynx](/help/integrations/integration-acculynx), under one switch. To turn it on for your organization, open **Organization Settings**, check **New integrations** under **Beta features** and click **Save**, or contact [support](/help/support) to have it enabled. Without it, Workiz is not offered when you add an integration; a connection you already made keeps working.
:::

You can send the leads and booking requests your XAPP AI assistant captures straight to your [Workiz](https://www.workiz.com/) account.

## What arrives in Workiz

- **An unscheduled lead.** Each lead becomes a Workiz lead. Workiz matches it to an existing client or adds a new one.
- **The conversation as a note** on the lead.
- **The requested time in the description.** The lead is not scheduled, so it never takes a slot you have not agreed to. Schedule it in Workiz once you have confirmed the time with the customer.
- **The address**, when it could be read with confidence. The customer's own words stay in the description either way.

If the same lead is sent again, it is added as a note on the lead already in Workiz rather than creating a second one.

## Connect Workiz

### Step 1. Create an API key

In Workiz, turn on the Developer API and create an API key. Copy the key.

### Step 2. Add the integration in Studio

1. In Studio, open your app and go to **Settings → Integrations**.
2. Add **Workiz**.
3. In **Workiz Setup**, paste the key into **API Key**.
4. Click **Connect**.

The key alone connects Workiz. To change it later, open the integration again; leave **API Key** blank to keep the key already saved.

### Optional: choose an ad group and job type

To file the leads XAPP sends under a particular ad group and job type in Workiz:

1. In **Workiz Setup**, click **Load account**.
2. Choose an **Ad Group (lead source)**, a **Job Type**, or both. Each can be left as **None**.
3. Click **Connect**.

### Step 3. Check the connection

Send a lead from your chat or form widget and check that it appears in Workiz with its note. A test lead sent from your booking page in test mode is not sent to Workiz, so use your website's form with your own details.

## Related

- [Integrations overview](/help/integrations)
- [Service Fusion](/help/integrations/integration-service-fusion)
- [AccuLynx](/help/integrations/integration-acculynx)
