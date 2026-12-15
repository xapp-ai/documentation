---
title: Service Titan
sidebar_label: Service Titan
---

:::important
The Service Titan integration requires an account with ServiceTitan
:::

You can connect your existing Service Titan account with AI Powered Chat, and Google Business Messages.

- Send bookings & jobs to your Service Titan account
- Collect name and contact information
- Naturally transition the conversation to a lead flow
- Receive the full transcript of the conversation
- Get notified when users are talking to you, and speak directly

---

## Connect your Service Titan account to XAPP AI

You need a ServiceTitan user who can manage API application access, and admin access to your app in XAPP Studio. XAPP AI does not create anything in your ServiceTitan account. You create the connection and the booking provider yourself, and in Studio you pick from the job types, campaigns and business units your account already has.

### Step 1

#### Send XAPP AI your tenant ID

- In ServiceTitan, open **Settings**, search for **Integrations**, then open **API Application Access**.
- Copy your **Tenant ID** from that page and send it to XAPP AI.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/api-access.png" alt="ServiceTitan API Access"/>
</div>

<div className="centered-image-container">
<img src="/img/integrations/service-titan/get-tenantid.png" alt="ServiceTitan Tenant ID"/>
</div>

### Step 2

#### Connect the XAPP AI app and get its client ID and secret

:::note
XAPP AI must add your tenant ID before you can complete this step. You will be told when it is ready.
:::

1. On the same **API Application Access** page, click **Connect New App**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/connect-new-app.png" alt="ServiceTitan Connect New App"/>
</div>

2. Choose **AI for Home Services by XAPP AI** and click **Connect**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/ai-for-home-services.png" alt="ServiceTitan XAPP App"/>
</div>

3. Review the access request and click **Allow Access**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/allow-access.png" alt="ServiceTitan Allow Access"/>
</div>

4. Open the connected app. Under **Application Details**, copy the **Client ID**.
5. Next to **Client Secret**, click **Generate** and copy the secret right away. Keep it somewhere safe until you enter it in Studio in Step 4. If you lose it, generate a new one and use that instead.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/client-and-secret.png" alt="ServiceTitan Client ID and Client Secret"/>
</div>

You will enter the tenant ID, client ID and client secret in Studio. Studio also asks for an **App Key**. This is the key of XAPP AI's ServiceTitan app, not something in your ServiceTitan account; XAPP AI provides it.

### Step 3

#### Add a booking provider

XAPP AI sends your leads to ServiceTitan as bookings under a booking provider, so you can see where each booking came from. You must add the booking provider in ServiceTitan yourself; XAPP AI cannot create one for you.

- In ServiceTitan, click the **Settings** (gear) icon, then **Integrations → Booking Providers**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/find-booking-providers.png" alt="ServiceTitan Booking Providers location"/>
</div>

- If there is no provider for XAPP AI yet, click **Add new provider** and create one.
- Note the provider's ID.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/booking-selection.png" alt="ServiceTitan Booking Selection"/>
</div>

<div className="centered-image-container">
<img src="/img/integrations/service-titan/booking-id.png" alt="ServiceTitan Booking ID"/>
</div>

Studio lists the booking providers that have already taken bookings in your account. A new provider has no bookings yet, so it is not listed: type its ID in **Booking Provider ID** instead, and Studio checks it against your account before you continue.

### Step 4

#### Finish the connection in XAPP Studio

In XAPP Studio, open your app's **Integrations** page and connect **ServiceTitan**. The setup has four steps:

1. **Credentials.** Enter the **Tenant ID**, **Client ID** and **Client Secret** from Steps 1 and 2, and the **App Key** from XAPP AI. Enter the secret only here in Studio. Never send it by email.
2. **Booking Provider.** Pick your provider from the list, or type its ID from Step 3.
3. **Defaults.** Pick a **Default Job Type**, **Default Campaign** and **Default Business Unit** from the ones already in your ServiceTitan account, or leave all three blank. With all three set, a lead with a full address and a preferred date can become a job directly, and the default job type is used whenever a lead can't be matched to a more specific type. With all three blank, every lead is sent as a booking for your office to accept or dismiss. Set all three or none.
4. **Confirm.** Check the summary and click **Connect**.

If you want XAPP AI's leads reported separately from your other website leads, first create a campaign for them in ServiceTitan (for example, named "XAPP AI") under **Settings → Operations → Campaigns**, then pick it as the default campaign. This is optional; you can pick an existing campaign, such as your website campaign, instead.

Leads that are sent as bookings appear in ServiceTitan under **Calls → Bookings**, labelled with the booking provider you chose. They do not appear under **Follow Up → Leads**.

If ServiceTitan later rejects the client secret, or it stops working, generate a new secret in ServiceTitan (Step 2) and connect again in Studio with the new one.

## After you connect

### Where booking times come from

The days and times your booking form and chat offer come from your app's **Bookings & Availability** page in Studio, not from a ServiceTitan calendar. On top of those settings, XAPP AI checks the appointments already scheduled in ServiceTitan and stops offering a day once it has as many as your **Appointments Per Day** limit (4 if you have not set one). This works the same whether your app uses the original booking settings or the new consolidated availability settings; the **Bookings & Availability** page shows which one is in use and offers the switch to the new settings.

### Lead import and outcome tracking

Once ServiceTitan is connected, open it on the **Integrations** page to see two optional switches, both off unless you turn them on:

- **Lead import** brings leads and bookings created in ServiceTitan into Studio. It does not change how XAPP AI sends leads to ServiceTitan.
- **Outcome tracking** follows the leads XAPP AI sends to ServiceTitan through to job completion, including invoiced and collected totals.

### Accepting the new app version

Outcome tracking needs version 2 of the XAPP AI app in ServiceTitan, which adds read access to invoices. Until your account accepts it, Studio shows **ServiceTitan app upgrade needed** on the Integrations page and the outcome tracking switch is turned off. A ServiceTitan administrator needs to accept the new app version in your ServiceTitan account; the switch then becomes available. Sending leads to ServiceTitan works without the upgrade.

<hr/>

# AI Scheduling

:::important

Scheduling is only available on the XAPP AI Scheduling plan.

:::

## How it works

We will ask for the contact information of the user and then ask them to describe the issue they have. We will then leverage AI to appropriately match what the potential customer as requested to the correct job type within ServiceTitan.

<div style={{width: '40%'}}>

#### Scheduling user requests in 3 steps!

1. Collect Contact info![Step 1](../../static/img/integrations/housecall-pro/contact.png)

2. Describe your issue ![Step 2](../../static/img/integrations/service-titan/st-description.png)

3. Select your preferred day ![Step 3](../../static/img/integrations/housecall-pro/time.png)

4. Done!

  <div style={{width: '160%'}}>
   ![Schedule](../../static/img/integrations/service-titan/st-job.png)
  </div>

</div>

# View Bookings as Leads on your account

- To Trigger a lead, type **Contact Us** in your Chat or Google Business Message app. You'll be prompted for your contact information.
- In your Service Titan account, leads will be sent to **Calls->Booking** in your account
- View each lead, and accept or dismiss

<div className="centered-image-container">
<img src="/img/integrations/service-titan/booking.png" alt="ServiceTitan Booking"/>
</div>
