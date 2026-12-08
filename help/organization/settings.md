---
title: Organization Settings
sidebar_label: Organization Settings
---

Organization settings hold what applies to your whole organization rather than to one app: its name and icon, how it is billed, a partner's API keys and webhook, and deleting the organization.

To open it, choose your organization in Studio and go to **Settings**. Organization owners and admins can change these settings.

## How the page works

The page opens with your organization's name, followed by five sections: **General**, **Billing**, **Partner API & webhooks**, **Beta features** and **Danger zone**.

Every setting is edited in place and saved by itself:

1. Change the setting. **Save** and **Cancel** appear under it.
2. Click **Save** to keep the change. A message confirms it, or says why it could not be saved. A change that could not be saved stays in the field so you can correct it.
3. Click **Cancel** to put the setting back to what was last saved. Nothing is sent.

Changing one setting never saves another. If you leave the page with a change you have not saved, a browser prompt asks whether you want to leave and lose it.

## General

- **Name**: what your organization is called across Studio and in the emails sent for it. After you save, the new name shows at the top of the page. A name cannot be empty.
- **Icon**: a square image, at least 250 by 250 pixels. Click **Add icon** or **Change icon** to upload one; you see a preview before you save. **Remove icon** takes it away once you save.
- **Advanced**: **Edit as JSON** opens the whole organization as JSON, for the rare setting that has no field. Nothing changes until you close the editor and click **Save**. Because the JSON holds every setting, it and the fields above are edited one at a time: the fields are held while a JSON edit is unsaved, and **Edit as JSON** is held while a field is.

## Billing

- **Billing type**, **Billing partner** and **Studio tier**: how your organization is billed and the plan it is on. These are set by XAPP. Contact [support](/help/support) to change them.
- **Contacts this billing period**: the contacts counted so far in the current period, out of the number your plan includes.
- **Payment method**: the card on file, with **Update Card** to replace it. When there is none, the section says **No payment method on file** and offers **Add Credit Card**.
- **Questions about billing**: write your question and click **Contact us**. This opens a draft addressed to our team in your email program, with your question in it; the message is sent when you send that email.

To change or cancel your subscription, see [How do I update my subscription?](/help/faqs/how-do-i-update-my-subscription) and [How do I cancel my subscription?](/help/faqs/how-do-i-cancel-my-subscription).

## Partner API & webhooks

This section is for white-label partners who set up and manage their businesses from their own system. For any other organization it says **This organization is not a partner**.

- **Partner API keys**: create a key for your system and revoke one you no longer use. A new key is shown once, when it is created, so copy it then. See [Partner API keys](/docs/partners/partner-api-keys).
- **Webhook**: the https address where XAPP sends events about your businesses, such as setup completed, live, and status changes. Enter the address and click **Save**. Once a webhook is set you can **Send a test event**, **Rotate secret** or **Delete webhook**. The signing secret is shown once, when it is made or rotated.

The partner API's address, reference and guides are on the **Developer Tools** page, linked from the bottom of this section. See the [partner integration guide](/docs/partners/partner-integration).

## Beta features

**Beta features** has its own section near the bottom of the page, just above **Danger zone**. It lists large features that are still being built, which you can turn on for this organization only.

<div className="centered-image-container">
<img src="/img/organization/org-settings-beta-features.jpg" alt="The Beta features section of Organization Settings, with features grouped by area, such as Reports, Agency, Getting started and Help, each with a checkbox, a description and the date it was added, a closed Older settings group, and the Danger zone section below"/>
</div>

- The features are grouped by area, such as **Reports**, **Agency**, **Integrations**, **Getting started** and **Help**. Each shows a short name, a sentence on what it turns on and the date it was added, newest first.
- **Older settings**, a closed group at the bottom, holds earlier per-organization switches.
- Check or uncheck a feature, then click **Save** under the list. Saving changes only the features you moved.

Anyone who can change the organization can change its beta features. The list is edited together with **Advanced > Edit as JSON** in the **General** section: while one of them has an unsaved change, the other is held.

## Danger zone

**Delete organization** removes the organization and makes it inaccessible to everyone in it. This cannot be undone.

An organization can only be deleted once it has no apps, so [delete its apps](/help/faqs/how-do-i-delete-my-app) first. Clicking **Delete organization** opens a confirmation dialog, and nothing is deleted until you confirm there. See [How do I delete my organization?](/help/faqs/how-do-i-delete-my-organization).
