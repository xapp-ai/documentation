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
2. Give it these scopes: `crm.objects.contacts.read`, `crm.objects.contacts.write` and `crm.objects.owners.read`. To create deals, add `crm.objects.deals.read` and `crm.objects.deals.write`.
3. Copy the key, paste it into **Access token** in XAPP AI, and click **Connect**.

:::caution

Treat the key like a password. Anyone who has it can read and change your contacts.

:::

### Already connected with a private app token?

It keeps working. HubSpot will stop accepting private app tokens in **September 2027**, so when you see **Connect HubSpot** on the card, click it to switch. Your settings are kept.

## Settings

| Setting | What it does |
|---|---|
| **Meeting Link** | Lets customers book on the calendar behind this HubSpot meeting link. Leave it blank to send leads only. |
| **Owner of new contacts** | Assigns each new contact to this person. Contacts that already have an owner keep theirs. |
| **Add lead source fields to HubSpot contacts** | Creates seven contact properties in your HubSpot account (channel, page and UTM values) and fills them on each lead, so you can filter and report on them. Off by default, because some HubSpot plans limit how many properties you can add. |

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

**There is no list of meeting links to choose from.** HubSpot shares that list only on some paid plans. Paste the link into **Meeting Link** instead.

**"Reconnect HubSpot to allow deals."** Your connection was made before it could create deals. Click **Reconnect HubSpot** and approve access; your settings are kept. If you connected with a token, add the two deals scopes to it in HubSpot instead. Until then, leads arrive without a deal.

**A lead was sent without a deal.** Open the lead in XAPP AI to see why. Usually the deal pipeline or stage was removed in HubSpot: pick another on the HubSpot card.

**HubSpot will not create the lead source fields.** Reconnect as a user who can create properties, or leave the setting off. The same details are always in the note.

## More information

- [HubSpot Knowledge Base](https://knowledge.hubspot.com/)
- [Integrations overview](/help/integrations)
