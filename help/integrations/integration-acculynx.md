---
title: AccuLynx
sidebar_label: AccuLynx
description: Send your leads and booking requests to AccuLynx as a contact and a job in the Lead milestone. Connect with your location's AccuLynx API key, and optionally file jobs under a lead source, job category and trade type.
---

:::info Beta
AccuLynx is in beta, together with [Service Fusion](/help/integrations/integration-service-fusion) and [Workiz](/help/integrations/integration-workiz), under one switch. To turn it on for your organization, open **Organization Settings**, check **New integrations** under **Beta features** and click **Save**, or contact [support](/help/support) to have it enabled. Without it, AccuLynx is not offered when you add an integration; a connection you already made keeps working.
:::

You can send the leads and booking requests your XAPP AI assistant captures straight to your [AccuLynx](https://acculynx.com/) account.

## What arrives in AccuLynx

Each lead becomes:

1. **A contact**, with the customer's name, email and phone. A phone number is sent only when it is a full ten-digit number.
2. **A job in the Lead milestone** for that contact. The job's location is filled in only when the street, city, state and ZIP are all known, as AccuLynx requires. The customer's own words are in the job notes either way.
3. **The conversation as a job message** on that job.

AccuLynx can't reliably find a returning customer, so a customer who contacts you again gets a new contact. Merge the duplicate contacts in AccuLynx when you spot them. If the same lead is sent again, it is posted to the job already in AccuLynx rather than creating a second one.

## Connect AccuLynx

AccuLynx gives each location its own API key, so use the key of the location this business belongs to.

### Step 1. Create an API key

A location admin creates the key in AccuLynx under **Account Settings > API Keys**. Copy the key.

### Step 2. Add the integration in Studio

1. In Studio, open your app and go to **Settings → Integrations**.
2. Add **AccuLynx**.
3. In **AccuLynx Setup**, paste the key into **API Key**.
4. Click **Connect**.

The key alone connects AccuLynx. To change it later, open the integration again; leave **API Key** blank to keep the key already saved.

### Optional: choose a lead source, job category and trade type

To file the jobs XAPP creates under a particular lead source, job category and trade type in AccuLynx:

1. In **AccuLynx Setup**, click **Load account**.
2. Choose a **Lead Source** (sub-sources are listed too), a **Job Category** and a **Trade Type**. Each one is optional.
3. Click **Connect**.

### Step 3. Check the connection

Send a lead from your chat or form widget and check that the contact and the job appear in AccuLynx. A test lead sent from your booking page in test mode is not sent to AccuLynx, so use your website's form with your own details.

## Related

- [Integrations overview](/help/integrations)
- [Service Fusion](/help/integrations/integration-service-fusion)
- [Workiz](/help/integrations/integration-workiz)
