---
title: Booking Assist
sidebar_label: Booking Assist
description: Help customers fill in your booking form - a "When we can come" card with your next openings, tap-to-add starters for the request, and follow-up prompts that help your tech come ready.
---

:::info Beta
Booking assist is in beta. To use it, turn on **Booking assist** under **Beta features** in **Organization Settings** (in the **Booking page** group) and click **Save**, or contact [support](/help/support) to have it enabled. Then switch it on for each business as described below: the **Booking assist** switch on **Settings → Booking Page** only appears once the organization's beta feature is on.
:::

**Booking assist** helps customers fill in your booking form faster and tell you more. It adds three things to the first step of the form:

1. **When we can come**: your openings for the next seven days, above the form.
2. **Tap to add**: short starters that write the request for the customer.
3. **Follow-up prompts**: questions that help your tech come ready, such as when the problem started.

With booking assist off, the form is exactly as before.

## Turn it on

1. In Studio, open your app and go to **Settings → Booking Page**.
2. Turn on **Booking assist**.
3. Click **Save** at the top of the page.

It applies to your stand-alone booking page and to the form you embed on your own website. To turn it off, turn off **Booking assist** and save.

## When we can come

<div className="centered-image-container">
<img src="/img/channel/booking-page/booking-assist-availability.jpg" alt="The When we can come card above the booking form, with the next seven days, Morning and Afternoon for each, days that can't be booked crossed out, and a Next opening: Fri morning badge"/>
</div>

A **When we can come** card above the form shows the next seven days, each with **Morning** and **Afternoon**. A badge names your first opening, such as **Next opening: Fri morning**.

- **Only times the form would accept can be tapped.** Days you are closed, holidays, time off, days inside your notice, today after your cutoff and fully booked times are crossed out, the same as on the form's own date step.
- **Tapping a time requests it.** The form notes it at the top, for example _You asked for Fri, Dec 4 · 8 AM–12 PM_, and opens the date step on that day and time. The customer can pick a different time there. As the card says, you confirm the time with the customer.

The card is left out when there is no opening in the next seven days, when your form schedules with a date-and-time picker rather than Morning / Afternoon choices, when the form doesn't schedule at all, and when the customer arrived on a prefilled link that already asks for a day (`date=`) or an arrival window (`window=`). It is hidden from the date step on.

## Tap to add

<div className="centered-image-container">
<img src="/img/channel/booking-page/booking-assist-starters.jpg" alt="The booking form with Schedule Visit chosen, the request box reading My AC isn't cooling upstairs since last night, a Tap to add row of starters such as since today and pets at home, and a Helps the tech come ready list with two questions ticked"/>
</div>

Once the customer picks what they need (**Schedule Visit**, **Get Quote** or **Contact Us**), a **Tap to add:** row of starters appears under the request box, such as **+ My AC**. Tapping one writes it into the box, after anything already there, and the customer can keep typing.

The next starters follow the last one tapped. After **My AC**, the row offers **isn't cooling** or **is making a noise**, then details such as **since today**, **it's over 10 years old** or **pets at home**. A starter already used drops out. Clearing the box starts over, and choosing a different need swaps the starters.

## Follow-up prompts

While the customer types, a **Helps the tech come ready** list asks about the things a tech wants to know, only where the request touches on them: when it started, where in the house, whether anything is leaking, any noise, how old the equipment is, and its make and model. It shows at most four. A question the request already answers is ticked.

Tapping a question starts its answer in the box, for example _It started …_, ready for the customer to finish. The prompts never stop the customer from going on to the next step, and there are none for a question (**Contact Us**).

## Related

- [Contact & Scheduling Form](/help/channels/form-widget)
- [Holidays & Time Off](/help/availability/holidays-and-time-off)
- [Booking Page Trust Signals](/help/channels/booking-page-trust-signals)
