---
title: Availability Check-In
sidebar_label: Availability Check-In
description: A short run of yes/no questions, built for your phone, that brings your days open, holidays and days off up to date, and the email that opens it.
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact [support](/help/support) to have it enabled.
:::

The availability check-in brings your booking availability up to date in about a minute. It asks one yes/no question per screen: are you open around the clock, on weekends, on each of the coming holidays, and do you have any other days off. It is built for a phone held in one hand, and it works just as well on a computer.

Each answer starts at what XAPP already has for you, so if nothing has changed you only need to tap through and save.

## The check-in email

:::note
The check-in email is being rolled out and is not sent to accounts yet. Until it is, you can open the check-in from Studio (see [Open the check-in yourself](#open-the-check-in-yourself)).
:::

The email is titled **Are you open over the holidays?** It names the holidays coming up (or, if your website says you are available 24/7, asks whether that is still right) and has one button: **Update my availability**.

**Who receives it:** the people in your organization who can edit that location in Studio and have a verified email address. It is never sent to customers, leads or anyone outside your organization. A location gets at most one check-in email per person every 30 days, and none if someone completed its check-in in the last 30 days.

**The button signs you in.** It signs you straight in to Studio and opens the check-in for that location, with no password or code. The link:

- works **once**: after it signs you in, it is spent;
- **expires after 72 hours**;
- only works for the person it was sent to, and only while they can still edit that location.

If the link has expired or was already used, Studio says **This link has expired or was already used** and asks for your email to send you a new sign-in link. If you sign in to Studio only with Google, the button opens the check-in and you sign in the way you usually do.

**Unsubscribe:** every check-in email ends with an **Unsubscribe** link that stops availability check-in emails for you, in one click. It doesn't affect your other Studio emails.

## The questions

The questions come in this order:

1. **Are you available 24/7, including holidays?** If your website or Google listing says you are, the screen shows what it says (_From your website_ or _From your Google hours_) with a **See where this came from** link.
2. **Are you open on Saturdays?**
3. **Are you open on Sundays?**
4. **Are you open on** each of the five common holidays, with its next date: Thanksgiving, the day after Thanksgiving, Christmas Day, New Year's Day and Independence Day. For example, _Are you open on Christmas Day, Friday Dec 25, 2026?_
5. **Any other days off coming up?** Add a **First day off**, an optional **Last day off** and an optional **What for**, then **Add this day off**. Add as many as you need, or tap **No, continue** to skip.
6. **Does this look right?** A summary of every answer. Tap **Save** to apply it.

If you answer **Yes** to the first question, the weekend and holiday questions are skipped: a business open around the clock is open on all of them.

Tap **Yes** or **No** to answer and move on, and **Back** to go to the previous question. The dots at the top show how far along you are.

### Prefilled answers

The answer XAPP already has is highlighted, with the hint _The highlighted answer is what we have for you now. Tap either to continue._

- **24/7** starts from what your website or Google listing says.
- **Saturdays and Sundays** start from the days of the week you take bookings.
- **Each holiday** starts from what you saved in [Holidays & Time Off](/help/availability/holidays-and-time-off), or from the suggestion if you never set it.
- A question with nothing to go on starts with no answer highlighted; if you leave it that way, the review shows **No change** and nothing is changed for it.

## What saving changes

Nothing is saved until you tap **Save** on the last screen. Then:

- **Open 24/7:** you become bookable all seven days of the week, and every holiday is set to open.
- **Saturdays and Sundays:** each is added to or removed from the days you take bookings. Weekdays are not touched.
- **Holidays:** each of the five is checked (closed) or unchecked (open) in your holiday list. Any other holidays you set up stay as they are.
- **Days off:** the ones you added join your existing time off. Nothing already there is removed.

The last screen, **You're all set**, links to **Holidays & Time Off**.

## Where the result shows in Studio

Everything the check-in saves is on the location's **Settings → Holidays & Time Off** page: the holidays in the checklist and the days off under **Time off**. Change anything there at any time; see [Holidays & Time Off](/help/availability/holidays-and-time-off).

## Open the check-in yourself

While you're signed in to Studio, the check-in for a location is at `/apps/<app id>/check-in` on Studio's address, where `<app id>` is the id in your app's Studio address. You need to be able to edit the location. If the check-in isn't turned on for your account, that address opens **Holidays & Time Off** instead.

## Related

- [Holidays & Time Off](/help/availability/holidays-and-time-off)
- [Update availability with XAPP Analyst](/help/analyst/update-availability)
