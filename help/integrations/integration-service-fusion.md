---
title: Service Fusion
sidebar_label: Service Fusion
description: Send your leads and booking requests to Service Fusion as customers and unscheduled jobs. Connect with the client ID and secret from Service Fusion's OAuth Consumer settings.
---

:::info Beta
Service Fusion is in beta, together with [Workiz](/help/integrations/integration-workiz) and [AccuLynx](/help/integrations/integration-acculynx), under one switch. To turn it on for your organization, open **Organization Settings**, check **New integrations** under **Beta features** and click **Save**, or contact [support](/help/support) to have it enabled. Without it, Service Fusion is not offered when you add an integration; a connection you already made keeps working.
:::

You can send the leads and booking requests your XAPP AI assistant captures straight to your [Service Fusion](https://www.servicefusion.com/) account.

## What arrives in Service Fusion

- **The customer.** Each lead is matched to an existing Service Fusion customer by email or phone. If there is no match, a new customer is added.
- **An unscheduled job.** The lead is booked as an unscheduled job for that customer, with the conversation in the job's description. A time the customer asked for is in the description too; you schedule the job yourself once you have confirmed it with them.

If Service Fusion turns a lead down, for example because the customer or the job could not be created, the lead shows in Studio as not delivered, so you can see it and send it again.

## Connect Service Fusion

### Step 1. Copy your client ID and secret

1. In Service Fusion, open **Developer Settings > OAuth Consumer**.
2. Copy the **client ID** and the **client secret**.

### Step 2. Add the integration in Studio

1. In Studio, open your app and go to **Settings → Integrations**.
2. Add **Service Fusion**.
3. In **Service Fusion Setup**, paste the **Client ID** and the **Client Secret**.
4. Click **Connect**.

To change the client ID later, open the integration again. Leave **Client Secret** blank to keep the secret already saved.

### Step 3. Check the connection

Once the integration is saved, a status light appears next to it. Green means Service Fusion accepted the client ID and secret. Red means it refused them: copy them again from **OAuth Consumer** and reconnect.

Then send a lead from your chat or form widget and check that the customer and the job appear in Service Fusion. A test lead sent from your booking page in test mode is not sent to Service Fusion, so use your website's form with your own details.

## Related

- [Integrations overview](/help/integrations)
- [Workiz](/help/integrations/integration-workiz)
- [AccuLynx](/help/integrations/integration-acculynx)
