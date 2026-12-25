---
title: Google Calendar and Outlook
sidebar_label: Google Calendar and Outlook
---

Connect the calendar you keep your schedule on, and customers are no longer offered times you are already busy. Each new booking is added to the calendar for you.

It works with **Google Calendar** and with **Outlook**, on Microsoft 365 and on personal Outlook.com accounts. It is in beta.

## What it does

- **Hides busy times.** When something on your calendar fills a time, that time disappears from your website form, chat, booking page (including the page behind the **Book Online** button on your Google Business Profile) and booking partners.
- **Adds bookings.** A customer who picks a time gets an event on your calendar with their name, contact details, address and request.

Your hours, holidays and other [availability settings](/help/availability/bookings-and-availability) still apply. The calendar only takes times away; it never opens a time you have closed.

You can keep your CRM or field service integration connected as well.

## What you need

- A paid XAPP AI plan (see [what each plan includes](/help/channels/widget-settings#plans))
- The Google or Microsoft account that **owns** the calendar

## Connect your calendar

1. In XAPP AI, click **Website settings**, then **Integrations**, then **Add integration**.
2. Select **Google Calendar** or **Outlook Calendar**, and click **Connect**. A window opens.
3. Sign in with the account that owns the calendar and approve access. On Google, leave every box ticked.
4. When the window says you are done, close it.
5. Click **Settings** on the calendar's row, choose your settings, and click **Save**.

### If Microsoft says you need admin approval

Many companies let only their Microsoft 365 administrator approve new apps. Ask your administrator to approve XAPP AI, or have them connect the calendar.

## Settings

| Setting | What it does |
|---|---|
| **Calendar** | The one calendar we check and add bookings to. It starts as your main calendar. |
| **Appointment length** | How much free time a window needs before it is offered. With 1 hour, an 8 AM to 12 PM window is offered until less than an hour in a row is left in it. |
| **Add an event for each booking** | Turn it off to only hide busy times. |

## What counts as busy

| On your calendar | Offered to customers? |
|---|---|
| An ordinary event | No |
| An event marked **Free** | Yes |
| An all-day event marked **Busy** | No, the whole day is hidden |
| Tentative or out of office (Outlook) | No |
| Working elsewhere (Outlook) | Yes |

Google marks new all-day events as **Free** unless you change them. To block a day, open the event and set it to **Busy**.

## How quickly changes show

A change on your calendar shows on your booking form within about a minute. If a time is taken while a customer is still filling in the form, the booking still reaches you, and both the lead and the event say the calendar was already busy. Check the time with the customer.

If your calendar cannot be reached, we use what we last saw, for up to a day. After that, times are offered from your availability settings alone.

## Good to know

- We do not see what your events are about, only when you are busy. On Outlook, Microsoft's permission also allows reading events; we read only their times and whether they are busy.
- Cancelling or moving a booking in XAPP AI does not change the event. Change it on your calendar too.
- A lead that did not pick a time adds no event.
- One Google and one Outlook calendar can be connected. Separate calendars for each team member are not supported yet.

## Disconnect

Click **Details** on the calendar's row, then disconnect. Hidden times are offered again right away, and events already added stay. To remove our access completely, also remove XAPP AI in your [Google account](https://myaccount.google.com/connections) or your [Microsoft account](https://account.microsoft.com/privacy/app-access). In Google this also ends a Google Ads connection made with the same account.
