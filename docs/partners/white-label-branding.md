---
title: White Label Branding
sidebar_label: White Label Branding
---

Partners can put their own brand on the parts of XAPP AI that their customers and their customers' customers see: lead emails, the hosted booking page, booking links, and hosted forms. Branding is set once on your partner organization in Studio and applies to every assistant application in that organization.

## Who can use it

* Your organization must be a **Partner** organization. Contact your XAPP AI account manager if you do not see the branding page.
* Only **Organization Owners** and **Organization Admins** can view or change branding settings.

To open the settings, go to your organization in Studio and choose **Partner Branding** in the navigation menu, or **Settings → Branding** in the organization menu.

## What you can brand

| Capability | What it changes |
|---|---|
| Logo | Header of lead emails and the hosted booking page |
| Primary color | Header and footer background of lead emails; accents on the booking page |
| Background color | Body background of lead emails |
| Company name and website | Footer of lead emails, the "Powered by" link on the booking page (your logo, or your company name if no logo is uploaded), and the source name announced on [Call Connect](/help/integrations/call-connect) calls |
| Custom sender email or domain | The "From" address on lead emails |
| Booking domain | The web address of your booking page, for example `book.yourcompany.com` |
| [Availability check-up](/docs/partners/availability-check-up) (beta) | The page and email a business uses to update its open days and holidays |
| Widget domain | The host the website widget's script loads from in install snippets, for example `widget.yourcompany.com` |
| Partner code | Identifies your brand in booking links |
| Form style | The look of XAPP-hosted, stand-alone form pages |

### Applies to every application in the organization

Branding belongs to the organization, not to individual applications. Any application created in your partner organization, including those created for your dealers or customers through sign-up, uses your branding automatically. An application in a different organization does not inherit it.

## Setting up branding

### 1. Turn it on

Switch on **Enable Partner Branding**. Nothing is branded while this is off, and everything falls back to XAPP AI branding.

### 2. Brand settings

| Setting | Notes |
|---|---|
| **Company Logo** | Upload an image and crop it. The logo must be between 100 and 800 pixels wide and between 50 and 400 pixels tall; 200 × 100 pixels is recommended. |
| **Primary Color** | Hex color, for example `#071837`. The header text color is picked automatically for contrast. |
| **Background Color** | Hex color for the email body. |
| **Company Name** | Shown in the email footer. |
| **Website URL** | Linked from the email footer. Must start with `http://` or `https://`. |

The **Email Preview** on the same page shows a sample lead email with your settings as you change them.

If you enable branding but do not upload a logo, emails show no logo rather than the XAPP AI logo.

### 3. Partner code

The **Partner Code** is a short identifier for your brand that appears in booking links, for example `?partnerId=yourcode`.

* Up to 20 characters: letters, numbers, and hyphens, with no spaces.
* Must be unique across XAPP AI. Some codes are reserved. Studio will not save a code that is reserved or already in use, so choose another.

### 4. Booking domain (optional)

By default your booking page is served from an XAPP AI domain. To serve it from your own domain:

1. In **Booking Domain**, enter the domain you want to use, for example `book.yourcompany.com`.
2. Studio shows the DNS records to add: a **CNAME** that points the domain at your booking page, and a **TXT** record that proves you own it. Add both at your DNS provider.
3. Turn off any proxy or CDN on the CNAME record (for example, Cloudflare's orange cloud). The record must be DNS-only.
4. Studio checks automatically. The status moves from waiting for DNS, to setting up, to **Live**. This usually takes minutes but can take a few hours while DNS propagates.

When you change from one booking domain to another, the current domain keeps working until the new one is live, so booking links do not break during the switch.

Once the domain is live, new booking links, including those sent to Reserve with Google, use your domain.

### 5. Widget domain (optional) {#widget-domain}

By default the website widget's script loads from `widget.xapp.ai`. To serve it from your own domain, set up a **Widget Domain** next to the booking domain on the same page:

1. In **Widget Domain**, enter the domain you want to use, for example `widget.yourcompany.com`.
2. Studio shows the DNS records to add: a **CNAME** that points the domain at the widget, and a **TXT** record named `_xapp-widget.<your domain>` with the value `xapp-widget-verification=<token>`, which proves you own it. Add both at your DNS provider.
3. As for the booking domain, the CNAME record must be DNS-only, with no proxy or CDN in front of it.
4. Studio checks automatically, and the status moves to **Live** once DNS has propagated.

Once the domain is live, and while **Enable Partner Branding** is on, install snippets use it, for example:

```html
<script id="xapp-js" src="https://widget.yourcompany.com/xapp-chat-widget.js?key=…" nitro-exclude defer></script>
```

This covers the snippets from the partner API (REST, GraphQL and webhooks), install instruction emails, and Studio's install pages. If branding is turned off, snippets go back to `widget.xapp.ai`.

The widget domain changes only where the script loads from. The widget still talks to XAPP AI's API hosts, so a website with a content security policy must keep allowing them.

### 6. Custom sender email (optional)

Lead emails are sent from an XAPP AI address unless you set up your own. You can verify either:

* **Custom Sender Email**: a single address, for example `no-reply@yourcompany.com`. We send a verification email to it; click the link to confirm.
* **Custom Sender Domain**: your whole domain. Studio shows the DNS records (TXT and DKIM CNAMEs) to add at your DNS provider.

Lead emails keep using the XAPP AI address until verification completes, then switch to your address.

### 7. Form style (optional)

You can set a partner form style, with your colors, tab label, and intro text, that applies to every form shown on a stand-alone page hosted by XAPP AI, such as your booking page.

Each form can override this. A form can follow your partner style, use a specific style, or use none.

Forms embedded on a customer's own website keep the styling configured for that form and are not changed by the partner form style.

## Booking page "Powered by"

When a visitor opens the booking page through your partner code or booking domain, the page shows your logo and colors, and the footer reads "Powered by" followed by your logo, linked to your website, instead of XAPP AI. If you have not uploaded a logo, your company name is shown instead.

## Centralized bookings

Turn on **Collect bookings centrally** if your organization receives the leads for all of your dealers instead of each dealer receiving their own. Dealers who sign up through your partner link then skip the sign-up step that asks where their leads should be sent.

## What is not white labeled

* **Studio itself** is served from `studio.xapp.ai` with XAPP AI branding, unless you set up [Studio on your own domain](/docs/partners/white-label-studio) (beta). Without it, branded lead emails leave out the link to view the lead in Studio.
* **The chat widget** on customer websites is styled per application in the widget settings, not by partner branding; businesses set up through the [partner API](/docs/partners/partner-integration#branding-the-business) can send their own logo and colors. Only its script can load from your [widget domain](#widget-domain). See [Widget Customization](/docs/channels/channel-chat-widget#configuring-the-widget-within-studio).

## Additional options

Some options, such as connecting a CRM that every new dealer inherits or a template application used for dealer sign-up, are set up by XAPP AI for you. Contact your account manager.
