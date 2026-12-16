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

You need a ServiceTitan user who can manage API application access. You add a booking provider and connect the XAPP AI app in ServiceTitan; XAPP AI then creates the app's credentials and finishes the connection in XAPP Studio. You do not need to copy or enter any keys or secrets. In your ServiceTitan account, XAPP AI only creates bookings, and jobs if you choose defaults in Step 4.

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

<a id="step-3"></a>

### Step 2 {#booking-provider}

#### Add a booking provider

XAPP AI sends your leads to ServiceTitan as bookings under a booking provider, so you can see where each booking came from. You must add the booking provider in ServiceTitan yourself; XAPP AI cannot create one for you. Do this before you connect the XAPP AI app: ServiceTitan asks you to choose a booking provider when you allow access in Step 3.

- In ServiceTitan, click the **Settings** (gear) icon, then **Integrations → Booking Providers**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/find-booking-providers.png" alt="ServiceTitan Booking Providers location"/>
</div>

- If there is no provider for XAPP AI yet, click **Add new provider** and create one.
- Note the provider's name and ID. You will pick it when you allow access in Step 3, and send it to XAPP AI in Step 4.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/booking-selection.png" alt="ServiceTitan Booking Selection"/>
</div>

<div className="centered-image-container">
<img src="/img/integrations/service-titan/booking-id.png" alt="ServiceTitan Booking ID"/>
</div>

If you want XAPP AI's leads reported separately from your other website leads, you can also create a campaign for them in ServiceTitan (for example, named "XAPP AI") under **Settings → Operations → Campaigns**. This is optional; an existing campaign, such as your website campaign, works too.

<a id="step-2"></a>

### Step 3 {#connect-app}

#### Connect the XAPP AI app

:::note
XAPP AI must add your tenant ID before you can complete this step. You will be told when it is ready.
:::

1. In ServiceTitan, go to **Integrations → API Application Access** and click **Connect New App**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/connect-new-app.png" alt="ServiceTitan Connect New App"/>
</div>

2. Choose **AI for Home Services by XAPP AI** and click **Connect**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/ai-for-home-services.png" alt="ServiceTitan XAPP App"/>
</div>

3. ServiceTitan shows the access the app asks for. In the **Restriction by "booking_provider" for Bookings** drop-down, choose the booking provider you created in Step 2 (or click **Add new provider** beside it if you have not created one yet). Then click **Allow Access**.

<div className="centered-image-container">
<img src="/img/integrations/service-titan/allow-access.png" alt="ServiceTitan Allow Access"/>
</div>

That is all you need to do here. Once you allow access, XAPP AI can see the connection and creates the credentials for it.

### Step 4

#### Tell XAPP AI you have connected

Let XAPP AI know that you have connected the app, and tell them:

- Which **booking provider** you created or chose in Steps 2 and 3: its name and ID.
- The **default business unit**, **job type** and **campaign** to use. With all three set, a lead with a full address and a preferred date can become a job directly, and the default job type is used whenever a lead can't be matched to a more specific type. They must already exist in your ServiceTitan account.
- Or, instead of defaults, that you want **bookings only**. Every lead is then sent as a booking for your office to accept or dismiss, and none becomes a job directly.

XAPP AI then creates the credentials for your connection and completes the setup in XAPP Studio. When it is done, **ServiceTitan** shows as connected on your app's **Integrations** page in XAPP Studio.

Leads that are sent as bookings appear in ServiceTitan under **Calls → Bookings**, labelled with your booking provider. They do not appear under **Follow Up → Leads**.

If leads stop reaching ServiceTitan, or you want to change the booking provider or defaults, contact XAPP AI.

## After you connect

### Where booking times come from

The days and times your booking form and chat offer come from your app's **Bookings & Availability** page in Studio, not from a ServiceTitan calendar. On top of those settings, XAPP AI checks the appointments already scheduled in ServiceTitan and stops offering a day once it has as many as your **Appointments Per Day** limit (4 if you have not set one). This works the same whether your app uses the original booking settings or the new consolidated availability settings; the **Bookings & Availability** page shows which one is in use and offers the switch to the new settings.

#### Only offer times when ServiceTitan has capacity

:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::

If you run capacity planning in ServiceTitan, you can have XAPP AI check each arrival window against it. Turn on **Only offer times when ServiceTitan has capacity** on your app's **Bookings & Availability** page. It is off unless you turn it on.

With it on, your arrival windows, hours and days off still come from **Bookings & Availability**. Before a window is offered, XAPP AI asks ServiceTitan for capacity and hides any window that does not overlap a ServiceTitan time frame with capacity left. The booking form and the chat check ServiceTitan directly. Your booking page and partners that read your availability use the most recent check (from the last 15 minutes); when there is none, they show your windows without the check.

- **What to set up in ServiceTitan:** capacity planning, with shifts for the technicians who take these jobs. A technician without a shift counts as no capacity. Capacity is checked for the default job type and business unit set when your account was connected.
- **How fresh it is:** ServiceTitan's answer is reused for up to 15 minutes, so a window can stay offered for a few minutes after it fills.
- **If a window fills before the customer books:** the booking is still sent to ServiceTitan for your office, and the lead is marked in Studio so you can follow up.
- **If ServiceTitan does not answer:** when ServiceTitan is slow, unavailable, or refuses the request, XAPP AI offers your **Bookings & Availability** windows without the check rather than showing no times, and the setting shows a warning with the time of the last failed check.
- **When the switch is unavailable:** it is shown but cannot be turned on when your app still uses the original booking settings (switch to the new availability settings first), or when your ServiceTitan account has not accepted the latest version of the XAPP AI app (see [Accepting the new app version](#accepting-the-new-app-version)).

Bookings sent to ServiceTitan carry only a start time, so XAPP AI writes the arrival window the customer chose at the top of the booking summary, for example "Requested arrival window: Fri Dec 18, 9:00 AM - 1:00 PM (America/New_York)".

### Lead import and outcome tracking

Once ServiceTitan is connected, open it on the **Integrations** page to see two optional switches, both off unless you turn them on:

- **Lead import** brings leads and bookings created in ServiceTitan into Studio. It does not change how XAPP AI sends leads to ServiceTitan.
- **Outcome tracking** follows the leads XAPP AI sends to ServiceTitan through to job completion, including invoiced and collected totals.

### Accepting the new app version

Outcome tracking needs version 2 of the XAPP AI app in ServiceTitan, which adds read access to invoices. Until your account accepts it, Studio shows **ServiceTitan app upgrade needed** on the Integrations page and the outcome tracking switch is turned off. A ServiceTitan administrator needs to accept the new app version in your ServiceTitan account; the switch then becomes available. Sending leads to ServiceTitan works without the upgrade. Checking times against ServiceTitan capacity also needs the latest app version, which adds access to ServiceTitan capacity.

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
