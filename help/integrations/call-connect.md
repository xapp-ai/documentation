---
title: Call Connect
sidebar_label: Call Connect
---

:::important

Call Connect is a paid XAPP AI add-on, not a third-party integration. Add it from **Integrations** in Studio by selecting the Call Connect card. See [How can I find your pricing?](/help/faqs/how-can-i-find-your-pricing)

:::

When a customer fills in your website form and asks for help, Call Connect phones you within moments, reads you the request, and on one keypress dials the customer and puts you through. You talk to a customer who asked for help minutes ago, instead of calling back a form hours later.

The customer sees your business's own Call Connect number. If they miss the call and ring that number back, they go straight through to you.

## Which leads get a call, and when

Only high-value leads get a call; every other lead is delivered by email as it is today. A lead is high value when it matches the [high value lead description](/help/ai/high-value-lead) in your Studio settings, for example a full roof replacement or an insurance claim.

When a lead is not called, Studio shows **Skipped** and the reason on the lead:

| What Studio shows                                  | What it means                                           |
| -------------------------------------------------- | ------------------------------------------------------- |
| Not a high-value lead                              | The request didn't match your high value description    |
| Urgency is not in the call criteria                | You limited calls to certain urgencies                  |
| Contact type is not in the call criteria           | You limited calls to certain contact types              |
| Marked as spam                                     | The lead was flagged as spam                            |
| No phone number on the lead                        | There is nothing to call; the lead goes by email        |
| Already called about this number recently          | We called you about this customer in the last 7 days    |
| Daily call limit reached                           | You've had 10 calls today (the default limit)           |
| No business hours set                              | Fill in the hours on your location                      |
| No business time zone set                          | Set the time zone on your location                      |
| The calling number is not active yet               | Your Call Connect number is still being set up          |
| Paused                                             | You paused calls in your Call Connect settings          |
| Turned off                                         | Call Connect is switched off                            |

Calls are placed only when both sides can take them:

- **Your business hours**, from your Google listing, unless you set calling hours in [Settings](#settings).
- **The customer's local time**, 8 am to 9 pm. A customer in Canada is called only 9 am to 9 pm on weekdays and 10 am to 6 pm on weekends.
- **At least 5 minutes apart** by default, so two leads never ring you at once.

Because we dial the customer as soon as you press 1, the 8 am to 9 pm limit applies to calls to you as well. Even if your listing says "Open 24 hours", you only get calls between 8 am and 9 pm the customer's time.

A lead that arrives after hours is called at the next time both are open, for example a lead at 11 pm is called at 8 am the next morning.

## What your customer is told

After sending a request through your form or booking page, the customer's confirmation says that you will try to call, when, and from which number when it is your own Call Connect number:

| When the request arrives            | What the customer reads                                                                                                          |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Inside your calling hours           | "Your Business will try to call you within a few minutes, from (555) 123-4567. Please keep your phone nearby."                   |
| Before you open, the same day       | "Your Business will try to call you later today, around 8:30 AM, from (555) 123-4567."                                           |
| After hours                         | "Your Business is closed right now. They will try to call you when they open, around 8:30 AM tomorrow (Tuesday), from (555) 123-4567." |
| On a day you marked closed          | "Your Business will try to call you when they are next open, from (555) 123-4567."                                               |

- The time comes from your calling hours in [Settings](#settings), including the short wait after you open, and is always shown in your business's time zone.
- No time is promised when the day of the call is a holiday or time off in your booking availability.
- The message says "will try to call" because a call depends on [which leads get a call](#which-leads-get-a-call-and-when) and on you answering.
- The message appears once the request has been sent, not on the review step before it.

**Integrations → Call Connect → When to call** shows a preview, "What your customer sees after sending a request", with one example inside your calling hours and one outside them. It follows the hours as you edit them.

Businesses without Call Connect keep the standard confirmation.

## What you hear

You answer and hear a short spoken briefing, then the keypad options. For example:

> New customer request from XAPP AI for ABC Roofing. Sarah in Tempe needs help with: hail damage to a tile roof, insurance claim open. They asked to be called now. Press 1 to connect with them now. Press 2 and we'll call you back in 15 minutes. Press 3 to get the details by email instead. Press 9 to hear this again.

- **"from XAPP AI"** names where the lead came from. It can be your partner brand's name instead, or left out (see [Settings](#settings)).
- **The request** is a one-line summary of what the customer wrote on the form.
- **No key pressed:** the briefing plays once more. If there is still no answer, we try your next number.

## Your keypad options

| Key | What happens                                                                                                  |
| --- | ------------------------------------------------------------------------------------------------------------- |
| 1   | "Connecting you now." We ring the customer while you hear ringing. When they pick up, you're talking.         |
| 2   | "No problem. We'll call you back in 15 minutes." Once per lead (see below).                                   |
| 3   | "OK, we'll send you the details by email." We don't call the customer.                                        |
| 9   | Plays the briefing again.                                                                                     |

**Pressing 2 again** on the call back sends the details by email instead.

**After the conversation**, if you talked for 30 seconds or more, the call asks: "Did you book this job? Press 1 for yes, 2 for no, 3 for not yet." Your answer is saved on the lead.

**If your call drops** in the first 30 seconds, the customer is put on hold and we ring you straight back: "Sarah is still on the line. Press 1 to reconnect." If you don't answer within 45 seconds, the customer's call ends.

**Several numbers:** if you saved more than one number to call, for example the office and then the owner's cell, we ring each in turn for 25 seconds until someone answers.

## If the customer doesn't answer

We ring the customer for 30 seconds. Voicemail and call screening (such as iPhone's "Screen Unknown Callers") both count as not answering: we don't leave a message, and we hang up their side.

You hear one of two endings:

- **A call back is coming:** "Sarah didn't answer. We'll try again later, and email you their details if we can't reach them."
- **No call back** (retries are off, or this was already the retry): "Sarah didn't answer. We'll email you their details."

**The retry** comes 45 minutes later by default, within both your hours and the customer's, and only once. It opens differently, so you know it's the same customer:

> We're calling back about Sarah, who didn't answer when we tried to connect you earlier. New customer request …

If nobody at the business answers either try, the lead goes to you by email.

## The numbers on the call

- **Calls to you** come from one of the numbers below. Save them as a contact so your phone never screens or silences our calls.
- **Calls to the customer** come from your Call Connect number, shown in Studio, with your caller ID name. Some carriers take a few days to start showing a new caller ID name.
- **When a customer calls your Call Connect number back**, we ring your numbers in turn and show you the customer's own number, so you can call them back directly.

### Numbers we call you from

We currently call from one number. If we add more, they'll be listed here.

| Number         | Caller ID     |
| -------------- | ------------- |
| (251) 286-9820 | CUSTOMER CALL |

If you call one of these numbers back, you'll hear a short message; the customer's details are in your email.

## The Call Connect report

:::info Beta
The Call Connect report is in beta. To use it, turn on **Call Connect reports** under **Beta features** in **Organization Settings** (in the **Reports** group) and click **Save**, or contact [support](/help/support) to have it enabled.
:::

The report shows how your calls went over the days you pick: open **Call Connect** in your organization's menu, or the Call Connect card under **Integrations** for one business. Pick the days with the date control at the top, the same one the Leads dashboard uses (Last 7 Days, Last 30 Days, Previous Month and so on). Days are counted in your own time zone, and a lead counts on the day it came in.

### Time to connect

Time to connect is reported twice, because a lead that comes in at night waits for the morning by design:

- **Called right away** is for leads that came in during calling hours, so we called you at once. It is the time from the lead to you and the customer being connected, including a second try if you missed the first.
- **Scheduled calls** is for leads that came in outside calling hours (or when the customer asked for a later time, or you were on another Call Connect call), so the call was set for the next opening. It is the time from that scheduled call to the connection; the wait for the opening is shown on its own.

Each shows the median (the middle call) and the average. The median is the better guide: one slow call can pull the average up.

### What the columns mean

The by-business and by-day tables have the same columns. Hover a column heading in Studio to see its meaning, and select a heading to sort by it.

| Column                | What it counts                                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Calls                 | Leads we called you about, including calls still waiting or in progress                                                         |
| Business answered     | Calls where you picked up on any try                                                                                            |
| Connected             | Calls where you pressed 1 and the customer picked up, so you talked                                                             |
| Connect rate          | Connected calls out of calls that have ended. Both you and the customer have to answer; calls still in progress are left out    |
| To connect            | Median time from the lead to the connection, for calls placed right away                                                        |
| To connect, scheduled | Median time from the scheduled call to the connection, for calls set for the next opening                                       |
| Avg talk              | Average time you and the customer talked on connected calls                                                                     |
| Scheduled             | Calls set for later instead of placed right away: outside calling hours, a later time the customer asked for, or a busy line    |
| Skipped               | Leads we did not call, for the reasons in [Which leads get a call](#which-leads-get-a-call-and-when). Hover a count for reasons |

The by-day table shows the last 7 days; select **Show all _N_ days** to see every day in the range.

### Paused businesses

A business that has paused calls is marked **Paused** in the by-business table. While paused, its leads are emailed and counted as skipped, so it can show skipped leads and no calls. Turn **Pause calls** off in its Call Connect settings to resume.

## Settings

Open **Integrations → Call Connect** in Studio.

| Section                        | Setting                                                    | Default                                                                      |
| ------------------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Pause calls                    | Stop calling for now; leads are emailed, the number is kept | Off |
| Your Call Connect number       | Area code; Caller ID name (shown to customers)             | Your location's area code and business name                                  |
| Numbers to call                | The phones we ring you on, in order                        | None                                                                         |
| When to call                   | Use my business hours; Time zone                           | Your Google listing's hours, within 8 am to 9 pm the customer's time         |
| Which leads                    | High-value leads only                                      | On                                                                           |
| If the customer doesn't answer | Call me again if the customer doesn't answer               | On                                                                           |
| If the customer doesn't answer | Call me again after: 15, 30 or 45 minutes, 1, 2 or 4 hours | 45 minutes                                                                   |
| If the customer doesn't answer | Pressing 2 calls me back in: 5, 10, 15, 30 or 60 minutes   | 15 minutes                                                                   |
| On the call                    | Say who the lead came from                                 | On: your partner brand's name if partner branding is on, otherwise XAPP AI   |
| On the call                    | Record calls (only where one-party consent allows); never in Canada | Off |

The **Test call** button rings your first number with a sample lead. It starts with "This is a test call" and never dials a customer.

## FAQs

### I tested it and didn't get a call

Open the lead in Studio. If it says **Skipped**, the reason is shown there; "Not a high-value lead" is the usual one for a test. Write the test lead like a real high-value job, for example "full roof replacement after hail, insurance claim filed", and include a phone number we can call. To change what counts as high value, edit your [high value lead description](/help/ai/high-value-lead).

### It called me again with the same message

That was the retry: the customer didn't answer the first time. The retry opens with "We're calling back about …", and you can turn retries off in [Settings](#settings).

### The customer's phone screened the call

Call screening counts as not answering, so no message is left and a retry follows. Customers who have saved your Call Connect number as a contact aren't screened.

### How do I test both sides myself?

You need two phones: one to act as the business and one as the customer. A free Google Voice number works as the second phone. Pressing 1 on a **Test call** doesn't dial anyone, so use a real form submission to test the connection to the customer.

### What does the customer hear?

Their phone rings with your Call Connect number and your caller ID name. When they answer, you're already on the line: there is no recorded message or robot voice on their side.

### What if I'm busy or on another call?

A busy line counts as no answer, and we try your next number. If none of your numbers answer, the lead goes to you by email. If you can't talk right now, press 2 and we'll call you back.

### What if my voicemail picks up?

We leave a short message with the request, say we'll email you the details, and try your next number. Calls work best on a phone a person answers, such as a cell, rather than a main line with a phone menu.

### We're open 24 hours. Will you call us at night?

No. We only call the customer between 8 am and 9 pm their time, and we call you right before them, so a lead at night is called at 8 am. The lead is in Studio and your email as usual.

### Can I call the customer back later myself?

Yes. Every lead is still in Studio and your email with the customer's number, whatever happened on the call.

### What happens if I call back the number that called me?

You hear a short message. The customer's details are in Studio and your email.

### Can I pause calls?

Yes. Open the Call Connect setup in Studio, turn on **Pause calls** and save. While paused, leads are emailed to you as usual and Studio shows them as skipped with "Paused". Your number is kept. Turn it off again to resume.

### What happens to my number if I cancel?

We keep it for 30 days. If you add Call Connect again within 30 days, you get the same number back. After that it's released.

### Does it work outside the US?

In Canada, yes, for businesses in British Columbia and Alberta. Call Connect is available in the United States and, in Canada, in British Columbia and Alberta only. A business elsewhere in Canada can't add it, and a Canadian area code from another province can't be chosen for your number.

In British Columbia and Alberta:

- Your Call Connect number is a local Canadian number. Few are free, so it may be from another town in your province; the setup tells you where it is.
- Calls are never recorded, whatever the setting, so there is no transcript or call summary on the lead.
- Customers in Canada are called only 9 am to 9 pm on weekdays and 10 am to 6 pm on weekends.
- With **Use my business hours**, a business in British Columbia is called on Pacific time. If yours keeps Mountain time (the East Kootenay or the Peace River region), turn it off, set your hours and pick your time zone.

### Are calls recorded?

Only if you turn on **Record calls**, and then only when your state and the customer's both allow one-party consent. Calls are never recorded in Canada: not for a business there, and not for a customer with a Canadian phone number or postal code.
