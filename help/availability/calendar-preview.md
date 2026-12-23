---
title: Calendar Preview
sidebar_label: Calendar Preview
description: See the next four weeks as customers and booking partners will be offered them, with each day's arrival windows or the reason it is closed, before you save a change.
---

The **calendar preview** shows the next four weeks of your business as customers are offered them: each open day with its times, and each closed day with the reason it is closed. It follows your edits as you make them, so you can check a change before you save it.

## Where to find it

The calendar preview sits at the bottom of each availability settings page. In Studio, open your app and choose one of:

- **Settings → Bookings & Availability**
- **Settings → Holidays & Time Off**
- **Settings → Availability Classes**

Each page's preview shows the whole calendar, not just what that page sets, so a holiday you checked on **Holidays & Time Off** also shows as closed on the preview of **Bookings & Availability**.

## Whose times it shows

The times depend on [which availability settings your business is on](/help/availability/bookings-and-availability):

- **New consolidated availability settings**: your arrival windows, which your booking form, chat and booking partners all offer.
- **Original booking settings**: your booking form's preferred times, which your booking form and chat offer. Google and other booking partners are offered your arrival windows instead.

## Reading the calendar

A line above the calendar counts the days, for example **18 days open, 10 closed**, and names the time zone the times are in, which is your business's time zone.

Each day in the calendar shows its date and then:

- **An open day** lists the times offered on it, such as _8 AM – 12 PM_, or says **Open** when your booking form's choices name no time of day. A window with only one booking left says **· 1 left**.
- **A closed day** says why it is closed.

| What a closed day says | Why |
|---|---|
| The holiday's name, such as **Thanksgiving** | A holiday you checked on **Holidays & Time Off**. |
| The time off's name, or **Time off** | A day or a range of days you blocked as time off. |
| **Closed** | A day of the week you don't offer. |
| **No same-day booking** | Today, when same-day booking is off. |
| **Needs more notice** | Inside the notice you ask for before a booking. |
| **Past today's cutoff** | Today, after the same-day cutoff or once every window has started. |
| **Fully booked** | Every window is taken. |
| **No arrival windows** | The day is open but has no windows set. |
| **Past** | A day that has already gone. |

## Check a change before you save

Change a setting on the page and the calendar redraws with it a moment later. While it shows a change you have not saved yet, it says **Showing unsaved changes**. Nothing is saved, and nothing customers see changes, until you click **Save** at the top of the page.

For example, check **Day after Thanksgiving** on **Holidays & Time Off** and the preview shows that day closed as _Day after Thanksgiving_ straight away. Uncheck it again, or leave the page without saving, and your settings stay as they were.

## How the preview is calculated

The preview is computed by the same engine that answers booking partners, such as Google and AI assistants, through the [Availability API](/docs/partners/availability-api). On the new settings, what the preview shows open is what partners are offered. On either settings, the days it shows closed are left out of what they are offered.

Your booking form, on your website and on your booking page, also keeps customers off holidays, time off and the days you don't offer.

## Related

- [Holidays & Time Off](/help/availability/holidays-and-time-off)
- [Availability Check-In](/help/availability/availability-check-in)
- [Availability API](/docs/partners/availability-api), for partners
