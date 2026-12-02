---
title: Booking Page Form and Prefilled Links
sidebar_label: Booking Page Form and Links
description: How the form on your stand-alone booking page looks and reads, and how to make a booking link that fills in the form for the customer, such as their request, ZIP code or the day they want.
---

Your **booking page** is the stand-alone page that customers reach from your **Book** button on Google, your booking link, or a link you share anywhere else. This page covers the form on it, and how to send customers a link that already fills that form in.

## The booking form

The form on your booking page takes the customer through a few short steps.

<div className="centered-image-container">
<img src="/img/channel/booking-page/booking-form-step-1.jpg" alt="Step 1 of the booking page form: the Request title with Step 1 of 3 and a progress bar, the What can we help you with? choices, and the What's going on? box"/>
</div>

- **Step count and progress bar.** Each step shows its title with the step count beside it, such as **Step 1 of 3**, and a thin progress bar in your header color. On the review step the bar is full. Nothing is counted after the form is sent.
- **What's going on?** The box for the customer's request is headed **What's going on?**, with the line _Describe it in your own words. You don't need to know what's wrong; a real person at (your business) reads this._ An example in the empty box shows the kind of detail that helps. If you have written your own description for the request box, your description is shown instead.
- **Buttons.** On a step with no **Previous** button, the button to the next step, such as **Next: Contact Info**, runs the full width of the form.
- **Choices** such as **Schedule Visit**, **Get Quote** and **Contact Us** are pill-shaped and aligned to the left.

<div className="centered-image-container">
<img src="/img/channel/booking-page/booking-form-step-2.jpg" alt="Step 2 of the booking page form: Contact Info with Step 2 of 3, name, phone, email and ZIP code fields, and Previous and Next buttons"/>
</div>

Your colors still apply everywhere: the header, chip, field and card colors you set for your form are used on the booking page as before.

**Readable choice text.** When the text color on a choice would be hard to read against its background, for example white text on a yellow chip, the booking page draws that text in black or white instead, whichever reads better. This applies to the selected state too, and to [trust pills](/help/channels/booking-page-trust-signals) that use your chip colors.

The form you embed on your own website with the [form widget](/help/channels/form-widget) keeps its classic look. Only the stand-alone booking page has the layout above.

## Prefill the form from a link

You can add details to your booking link so the form opens already filled in. A customer who has already told you what they need doesn't have to type it again, and can change anything before they send.

Copy your booking link from Studio and add the details to the end of it as `name=value` pairs, each starting with `&`. Your booking link already has a `?` in it (it looks like `https://book.xapp.ai/?key=YOUR_KEY`); if you use a link without one, start the first pair with `?` instead. Spaces and special characters must be URL-encoded, for example a space as `%20`.

| Add | What it fills |
|---|---|
| `message` | The **What's going on?** box. |
| `need` | The **What can we help you with?** choice: `schedule_visit`, `get_quote`, `contact_us`, or the name of one of your own choices. |
| `service` | Works like `need`. |
| `zip` | The ZIP code. |
| `address` | The address. |
| `name` | The customer's name. On a form that asks for first and last name separately, it is split between them. |
| `first_name`, `last_name` | The first and last name fields. |
| `phone` | The phone number. |
| `email` | The email address. |
| `date` | The day the calendar opens on, as `YYYY-MM-DD`. The top of the form says _You asked for Tue, Dec 8_, in amber when that day can't be booked. A past day is ignored. |
| `window` | An exact arrival window. Booking partners build these links for you (see the [Availability API](/docs/partners/availability-api)); it isn't meant to be written by hand. When a link has both, `window` wins over `date`. |
| Any field's name | That field, for example `company=Acme`. |

For example, this link opens the form on **Get Quote**, with the request and ZIP code filled in and the calendar on December 8:

```
https://book.xapp.ai/?key=YOUR_KEY&need=get_quote&zip=80220&message=Kitchen%20sink%20drains%20slowly&date=2026-12-08
```

A few rules:

- **The customer can change every value** before sending the form.
- **A value your business already sets on the form is kept**; the link never overwrites it.
- **A choice your form doesn't offer is ignored**, and so is a value for a field your form doesn't have.
- **Values are trimmed and capped** at 2,000 characters, or the field's own limit if it is shorter.
- **The `date` parameter** applies to forms that schedule with a date and Morning / Afternoon choices.

### Keep personal details out of shared links

A name, phone number or email in a link is stored in browser history and in the logs of every system the link passes through. Put personal details in a link only when it goes to that one customer. A link you post publicly, or send to many people, should carry only details about the job, such as `message`, `zip` and `need`.

## Related

- [Booking Page Trust Signals](/help/channels/booking-page-trust-signals)
- [Book Online (get.xapp.ai)](/help/get-xapp-ai)
- [Contact & Scheduling Form](/help/channels/form-widget)
