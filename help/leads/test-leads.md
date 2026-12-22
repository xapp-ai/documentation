---
title: Test Leads
sidebar_label: Test Leads
description: Send yourself a test lead from your booking page, find it in the Leads list with the Show test leads switch and its Test badge, and what a test lead never counts toward.
---

A **test lead** is a lead you send yourself to see what your customers will send you. Test leads show in your Leads list with a **Test** badge, and they never count as real business: they stay out of your totals and reports. The ones you send in test mode are never sent on to your other systems.

## Send yourself a test lead

1. Open your business in Studio. On **Home**, find **Send yourself a test lead**.
2. Click it. Your booking page opens in test mode.
3. Fill in the form as a customer would and send it.

While the booking page is in test mode it shows a **Test mode** badge, and every lead sent from it in that browser session is a test lead. The lead arrives in Studio like any other lead, marked as a test.

Test mode comes from `xa_test=1` in the booking page's address, so you can also add it to your booking link yourself. Your booking link already has a `?` in it, so add `&xa_test=1` to the end, for example `https://book.xapp.ai/?key=YOUR_KEY&xa_test=1`.

## Find test leads in the Leads list

Open your business's **Leads** list. Next to **Filters** at the top of the list is the **Show test leads** switch.

- **Switch on**: test leads are listed together with your real leads, and the total at the top of the list counts them too.
- **Switch off**: only real leads are listed, and the list's total matches the leads dashboard for the same filters.

Each test lead carries a **Test** badge on its row in the list and at the top of the lead when you open it.

### What the switch starts on

- **While none of your channels is live yet**, the switch starts **on**, so you see the test leads you send while you set up.
- **Once any channel is live**, the switch starts **off**, so the list shows only real leads.

Your own choice wins: once you move the switch, it is kept in the page's address, so a link you bookmark or share opens the list the same way.

## Test leads we recognize

Some businesses, and the brands and partners they work with, check a live form by sending it made-up details. When a form lead has at least two signs of a test, we mark it as a test lead too. The signs are:

- a placeholder zip code, such as 88888
- a phone number that can't be called, such as (555) 555-5555
- "test", or a date and time, in the name
- a message that says it is a test, or asks you to ignore it

These leads get the same **Test** badge and stay out of the leads dashboard and lead counts. Unlike the ones you send in test mode, they **are** delivered like a real lead, including to your CRM, because whoever sent one is usually checking that it arrives.

## What a test lead never counts toward

A test lead is left out of everything that measures or acts on real business:

- **Totals and reports**: the leads dashboard, lead counts, analytics and partner reports. The dashboard has no test-lead switch; it always leaves them out.
- **Your plan**: test leads are not among the free leads on a free-until-it-works plan, and they are not billed.
- **Going live**: a widget or booking page loaded in test mode never marks your business, or any of its channels, as live, and test visits don't count as usage.
- **Other systems**: leads sent in test mode are not sent to your CRM or field service software, webhooks, Zapier or Reserve with Google.

To check that leads reach one of those systems, send a real lead instead, for example from your website's form with your own name and details, and remove it from that system afterwards if it allows that. A real lead is handled like any other, so it may also send you the usual lead alerts.

## Related

- [Getting Started in Studio](/help/studio/getting-started): the setup checklist, where **Send yourself a test lead** is one of the steps.
- [Lead Capture](/help/leads/lead-capture)
- [Lead Lifecycle and Stages](/help/leads/lead-lifecycle)
