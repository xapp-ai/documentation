---
title: Lead Lifecycle and Stages
sidebar_label: Lead Lifecycle
description: The stages a lead moves through from capture to won or lost, whether the lead is a new or an existing customer, how to set them, what updates them automatically, and how to filter leads by them.
---

Every lead in XAPP Studio has a **lifecycle stage**: where it stands, from the moment it is captured to the job being won or lost. Stages let you see which leads still need a call, which are waiting on a quote, and which turned into work. They also feed [Revenue and ROI](/help/leads/revenue-and-roi), which adds up what your leads were quoted and invoiced at.

## The stages

Stages run in this order:

| Stage | What it means | Counts as a conversion |
|---|---|---|
| **New** | Captured and not followed up yet. A lead whose stage was never set counts as New. | No |
| **Current/Existing** | Already your customer before this lead came in. Also marks the lead an **Existing customer** (see below). | No |
| **Contacted** | You've reached out to the customer. | No |
| **Quoted** | You've given a quote or an estimate. | No |
| **Verbal** | The customer said yes, but nothing is booked or signed yet. | No |
| **Booked** | A job is scheduled. You can record the date and arrival window. | Yes |
| **Won** | The job was done or sold. | Yes |
| **Lost** | The customer didn't go ahead. You can record why. | No |

Moving a lead to **Booked** or **Won** marks it converted; moving it back below Booked unmarks it.

Alongside the stage, a lead's lifecycle holds its **lost reason**, **quoted value**, **invoiced value**, **acquisition costs** and, for a booked job, the **booked date and arrival window**.

## New or existing customer

Besides its stage, every lead records whether it came from a **New customer** or an **Existing customer** of yours, or **Unknown** while nobody has said. Unlike the stage, this never changes as the lead moves along: an existing customer you book and win is still an existing customer. That is what lets you compare new and existing customers on the dashboard after the jobs are done.

It is set in three ways, and the stronger one wins:

| Who | When | Shown as |
|---|---|---|
| **You** (or XAPP Analyst for you) | You pick **Customer** on the lead, or move it to **Current/Existing**. | Set by You |
| **An integration** | **PoolBrain** looks up each lead by phone and email when it receives it: a match is an **Existing customer**, a customer it creates is a **New customer**. Only the lead's first delivery counts. | From PoolBrain's customer match |
| **AI** | The lead analysis, or the analysis of a chat or Call Connect call, reads that the person is already your customer: a cancellation, a bill, a reschedule, a missed appointment, or a complaint about earlier work. The AI never marks anyone a new customer. | From the AI's reading of the lead |

What you set is never replaced by an integration or the AI. An integration's answer is never replaced by the AI. Setting **Unknown** clears the value.

To set it, open the lead's **Booking & revenue** card, choose **New customer**, **Existing customer** or **Unknown** under **Customer**, and click **Save**. The line under it says where the current value came from. Choosing the stage **Current/Existing** sets **Existing customer** for you, and it stays when you later move the lead to another stage.

## Set a stage by hand

1. Open **Leads** in Studio and click the lead.
2. In the lead's header, click the **Lifecycle** icon. Hover over it to see the current stage. If the lead already has lifecycle details, you can also click the summary at the top of the lead.
3. Choose a **Stage**.
   - For **Booked**, add the date under **Booked for** and the arrival window under **Arrival from** and **to**.
   - For **Lost**, add a **Lost reason**. Studio suggests price, went elsewhere, no-show and not a fit; you can type your own.
4. Enter the **Quoted value** and **Invoiced value** when you have them, and any **Acquisition costs**.
5. Click **Save**.

You can move a lead to any stage, forward or back. The leads list shows each lead's stage and its value, for example "Quoted · $1,250.00 quoted", once a stage has been set.

You can also ask [XAPP Analyst](/help/analyst) to change a stage in plain language, for one lead or many at once; see [Revenue and ROI](/help/leads/revenue-and-roi#let-xapp-analyst-do-it).

## Automatic stage updates

Some stages are set for you:

| Source | What it sets |
|---|---|
| **[Call Connect](/help/integrations/call-connect)** | When the business says on the Call Connect call that it booked the job, the lead moves to **Booked**. |
| **[ServiceTitan](/help/integrations/integration-service-titan)** | When a lead sent to ServiceTitan becomes a job, the lead moves to **Booked**. When the job is completed and invoiced, it moves to **Won**, with the invoiced total as its invoiced value. A canceled job changes nothing. |
| **Conversation analysis** | XAPP reads the lead's conversation, its chat or a Call Connect call, and records what was agreed (see below). |

### Conversation analysis

After a lead is captured, and after a Call Connect call ends, XAPP reads the conversation with AI and records the outcome:

| The conversation shows | The lead |
|---|---|
| The job was booked | Moves to **Booked**. When a date and time were agreed, they become the booked window. |
| Not booked yet, with a price quoted for the job | Moves to **Quoted**. |
| The customer said no | Moves to **Lost**, with the reason when one was given: price, timing, went elsewhere, not a fit or other. A lead already Booked or Won is not moved to Lost. |
| A single price was quoted for the job | The price becomes the **quoted value**. |

Only a price for doing the job counts as a quote. A fee for coming out, such as a service call, trip, dispatch or diagnostic fee, or a charge for the customer's area, is shown on the lead's call or chat analysis as **Service fee** and never becomes the quoted value or moves the lead to **Quoted**. A price range, or a price "starting at" a figure, moves the lead to **Quoted** but sets no quoted value. A free estimate is not a quote. A quoted value you entered yourself is never replaced.

Spam and wrong numbers change nothing. When the business answered Call Connect's "did you book it?" question on the keypad, that answer decides the stage, and the conversation adds only the price and the booked window.

### The rules automatic updates follow

- They only move a lead forward through the stages, never back. Lost is the exception: it can follow any stage that is still open.
- They never move a lead out of **Won** or **Lost**.
- They never change a field that you or XAPP Analyst set. Once you set a lead's stage or a value by hand, that field is yours.
- They never set acquisition costs: you or XAPP Analyst enter those.

### See who changed a stage

Open the lead's **Lifecycle** window and click **Show history** to see every change, oldest first: what changed, from what to what, when, and who made it. Changes are labeled **You**, **XAPP Analyst**, **Call Connect**, **ServiceTitan**, **PoolBrain**, **Import** or **Conversation analysis**. A change to the customer type reads, for example, "Customer: — → Existing customer".

## Filter leads by stage

On the **Leads** page, for a location, your organization or all your leads:

1. Click **Filters**.
2. Under **Stage**, choose one or more stages.

The list shows leads in any of the stages you chose. A lead whose stage was never set counts as **New**. Next to it, **Customer** narrows the list to **New customer**, **Existing customer** or **Unknown** leads; a lead at **Current/Existing** with no customer type counts as an existing customer. The list shows a known customer type beside the stage, for example "Won · Existing customer". The same filter row has minimum and maximum amounts for **Quoted**, **Invoiced** and **Cost** (the lead's total acquisition cost). The filters are kept in the page's address, so you can bookmark a view such as "every Quoted lead over $1,000".

On the leads dashboard, the stage filter narrows the dashboard, including its revenue and ROI cards, to leads in one stage. To compare new and existing customers, click **Add Filter** and pick one under **Customer**: the whole dashboard follows it, including the revenue and ROI cards and **How your marked outcomes compare with the AI labels**.

## How stages feed Revenue and ROI

- **Revenue** counts the invoiced values on your leads.
- **Quoted Pipeline** counts the quoted values of leads that are not Lost and not invoiced yet.
- **Lead Costs** counts the acquisition costs on your leads.

So keeping stages and values up to date, by hand, through XAPP Analyst or through the automatic updates above, is what fills in those cards. See [Revenue and ROI](/help/leads/revenue-and-roi) for how ROI is worked out.
