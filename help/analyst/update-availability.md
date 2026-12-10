---
title: Update Availability with XAPP Analyst
sidebar_label: Update Availability
description: Ask XAPP Analyst or the support chat about your holiday hours and days off, get a suggestion, and change them after you confirm a preview.
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact [support](/help/support) to have it enabled.
:::

You can ask about your holiday hours and days off in a conversation, get suggested holiday hours, and change them, without opening Studio's settings. A change is always shown to you first and is only made after you say yes.

## Where it works today

| Where | Ask and get suggestions | Make changes |
|---|---|---|
| [XAPP Analyst](/help/analyst) in ChatGPT or Claude | Yes | Not yet |
| The support chat in Studio | Not yet | Not yet |

XAPP Analyst can already answer questions about your availability and suggest holiday hours. Changing them from XAPP Analyst is not switched on yet; until it is, XAPP Analyst stays [read-only](/help/analyst#reading-and-changing) and you make the change in [Holidays & Time Off](/help/availability/holidays-and-time-off).

The support chat in Studio doesn't yet carry your Studio sign-in to these tools, so it can't read or change your availability. This page describes how it will work there once it does.

## Ask about your availability

Ask in your own words, for example:

- _"Am I closed on Christmas?"_
- _"When are we closed over the holidays?"_
- _"What days off do we have coming up?"_

The answer covers one location: the days of the week it takes bookings, the holidays it is closed on every year (with their next dates), the holidays it chose to stay open on, and its upcoming days off. If you have more than one location, name the one you mean (for example, _"Am I closed on Christmas at our downtown location?"_), or it uses the location you're focused on.

## Get suggested holiday hours

Ask _"What holiday hours should we set?"_ or _"Is my availability up to date?"_ The suggestion is the same one Studio shows under [Suggested for you](/help/availability/holidays-and-time-off#suggested-for-you):

- If your website or Google listing says you're open around the clock, the suggestion is to stay bookable every day with no holiday closures, and the answer quotes the words it read and where.
- Otherwise it suggests closing on Thanksgiving, the day after Thanksgiving, Christmas Day, New Year's Day and Independence Day, with their next dates.

A suggestion changes nothing.

## Change your holiday hours

:::note Not switched on yet
Changing holiday hours in a conversation is not available yet in XAPP Analyst or the support chat (see [Where it works today](#where-it-works-today)). This section describes how it works once it is. Until then, make changes in [Holidays & Time Off](/help/availability/holidays-and-time-off).
:::

Ask for the change, for example:

- _"Close us the day after Thanksgiving."_
- _"We're open on Independence Day."_
- _"Add a day off on March 14 for our company retreat."_
- _"Remove the day off on March 14."_
- _"We're open 24/7, every day."_

You can close or stay open on a holiday every year, add or remove days off (a single day or a range), or open every day of the week with no holiday closures.

### Preview first, then confirm

Every change takes two steps:

1. **Preview.** The assistant lists exactly what would change, such as _Close on Day after Thanksgiving_ or _Add a day off on 2027-03-14 (Company retreat)_. Nothing has changed yet.
2. **Confirm.** Reply with a clear yes in your next message. Only then is the change made, and the assistant tells you it was applied.

A few rules keep this safe:

- The assistant can't confirm a change in the same reply that shows its preview. It waits for you.
- A preview is good for 10 minutes. After that, or if you change what you asked for, it previews again.
- A confirmation applies only the change it previewed, for that location, once.
- Only the holidays and dates you asked for or agreed to are changed. Days off you didn't mention stay as they are.

Everything changed this way shows in Studio under **Settings → Holidays & Time Off**, and you can change it back there or in another conversation.

## Who can change settings

The assistant acts as you, with your Studio sign-in, so it can do only what you can do in Studio:

- **Anyone who can see a location** can ask about its availability and get suggestions.
- **Only people who can edit the location** can change it. If you can only view it, the assistant says so and changes nothing; someone with edit access can make the change or give you edit access in Studio.

## Related

- [Holidays & Time Off](/help/availability/holidays-and-time-off)
- [Availability check-in](/help/availability/availability-check-in)
- [Sample Queries & Reports](/help/analyst/sample-queries)
