---
title: HubSpot
sidebar_label: HubSpot
---

Connect [HubSpot](https://www.hubspot.com) and every lead your AI captures is added as a contact, with a note of the conversation. You can also create a deal for each lead, and if you use HubSpot meeting links, customers can book a time on your calendar.

## What you need

- A paid XAPP AI plan (see [what each plan includes](/help/channels/widget-settings#plans))
- A HubSpot user who is a **Super Admin**, or who has permission to install Marketplace apps

## Connect your account

1. In XAPP AI, click **Website settings**, then **Integrations**.
2. Select **HubSpot**.
3. Click **Connect HubSpot**. A HubSpot window opens.
4. Sign in, choose the account to connect, and approve access.
5. When the window says you are done, close it. The card now shows your HubSpot account number.

### If you do not see Connect HubSpot

You can connect with a token instead:

1. In HubSpot, go to **Development → Keys → Service keys** and click **Create service key**.
2. Give it these scopes: `crm.objects.contacts.read`, `crm.objects.contacts.write` and `crm.objects.owners.read`. To create deals, add `crm.objects.deals.read` and `crm.objects.deals.write`. To use a meeting link, add `scheduler.meetings.meeting-link.read`.
3. Copy the key, paste it into **Access token** in XAPP AI, and click **Connect**.

:::caution

Treat the key like a password. Anyone who has it can read and change your contacts.

:::

### Already connected with a private app token?

It keeps working. HubSpot will stop accepting private app tokens in **September 2027**, so when you see **Connect HubSpot** on the card, click it to switch. Your settings are kept.

## Settings

| Setting | What it does |
|---|---|
| **Use a HubSpot meeting link for open times** | Offers only times that are open on a HubSpot meeting link, and books the one a customer picks. See [Offer the open times on a meeting link](#offer-the-open-times-on-a-meeting-link). Off by default. |
| **Owner of new contacts** | Assigns each new contact to this person. Contacts that already have an owner keep theirs. |
| **Add lead source fields to HubSpot contacts** | Creates seven contact properties in your HubSpot account (channel, page and UTM values) and fills them on each lead, so you can filter and report on them. Off by default, because some HubSpot plans limit how many properties you can add. |

## Offer the open times on a meeting link

If you schedule with HubSpot meeting links, your booking form, chat and booking page can offer the times that are open on one, and book the time a customer picks. Off by default. Meeting links need a HubSpot Professional plan.

1. Open the HubSpot card and check **Use a HubSpot meeting link for open times**.
2. Paste the link into **Meeting link**, or pick it from **Or choose a meeting link**.
3. Click **Save** (or **Connect**, if you connected with a token).

- **Your availability settings still apply.** Customers see the hours you offer in XAPP AI, without the ones that have no opening on the meeting link.
- **The first opening in the chosen window is booked.** If a customer picks 8 AM to 12 PM and the link opens at 9:30, the meeting is at 9:30.
- **The meeting length comes from the link.** If the link offers several lengths, the shortest is used.
- **An email address is needed to book.** HubSpot does not book without one, so make email a required field on your form.
- **With a Google or Outlook calendar connected too**, times that are busy there are also left out. Bookings go to HubSpot only, so they are not added twice.
- **The meeting goes on the lead's contact** in HubSpot. If you create deals, HubSpot normally adds it to the contact's open deals as well.

The link is checked again when the lead is sent. If the time has been taken, or HubSpot cannot book it, the lead still arrives as a request and says why, so you can call the customer to schedule.

:::note

Use a meeting link that asks only for a name and email. A link with other required questions, a consent checkbox or a payment may refuse the booking. To move a meeting, change it in HubSpot.

:::

## Create a deal for each lead

Off by default. To turn it on:

1. Open the HubSpot card and check **Create a deal for each lead**.
2. Pick a **Deal pipeline** and a **Deal stage**. They start at your sales pipeline and its first stage.
3. Click **Save** (or **Connect**, if you connected with a token).

Every lead sent after that becomes a deal on its contact, named after the customer and what they asked for, such as "Jordan Sample - Leaking tap". The deal has the same note as the contact. If you chose an owner, the setting now reads **Owner of new contacts and deals** and applies to both.

- A returning customer's new lead is a new deal on the same contact.
- Sending the same lead again does not create a second deal.
- If HubSpot cannot create the deal, the contact and note still go through, and the lead in XAPP AI says why there is no deal.

## What is sent

- **A contact**: name, email, phone, address and message.
- **A note on the contact's timeline**: what the customer asked for, the page they were on, the campaign that brought them, any appointment they requested, and the conversation.
- **A deal**, if you turned that on, with the same note.

**Returning customers** are matched by email, then by phone. Their contact is not duplicated: the new message and note are added, and only details you did not already have are filled in. Nothing you entered is replaced.

## Disconnect

Click **Disconnect** on the HubSpot card. If you connected by signing in, this also removes XAPP AI from your HubSpot account's connected apps, unless another of your XAPP AI locations uses the same HubSpot account. Your contacts, notes and deals stay.

## Troubleshooting

**The card asks you to connect again.** Someone removed XAPP AI in HubSpot, or the token was deleted. Click **Connect HubSpot** again, or paste a new token.

**No window opens.** Allow pop-ups for the XAPP AI site and try again.

**There is no list of meeting links to choose from.** HubSpot shares that list only on some paid plans. Paste the link into **Meeting link** instead.

**"Reconnect HubSpot to allow deals."** Your connection was made before it could create deals. Click **Reconnect HubSpot** and approve access; your settings are kept. If you connected with a token, add the two deals scopes to it in HubSpot instead. Until then, leads arrive without a deal.

**"Reconnect HubSpot to use meeting links."** HubSpot has not given XAPP AI access to your meeting links. Check that your HubSpot plan includes them, then click **Reconnect HubSpot** and approve access. If you connected with a token, add the meeting link scope to it in HubSpot instead. Until then, times come from your availability settings alone, and leads arrive as requests.

**A lead was sent without a meeting.** Open the lead in XAPP AI to see why, then contact the customer to schedule. If it says HubSpot did not confirm the meeting, check your calendar first: it may be there.

**A lead was sent without a deal.** Open the lead in XAPP AI to see why. Usually the deal pipeline or stage was removed in HubSpot: pick another on the HubSpot card.

**HubSpot will not create the lead source fields.** Reconnect as a user who can create properties, or leave the setting off. The same details are always in the note.

## More information

- [HubSpot Knowledge Base](https://knowledge.hubspot.com/)
- [Integrations overview](/help/integrations)
