---
title: Studio on Your Own Domain
sidebar_label: Studio on Your Own Domain
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::

Partners can serve Studio to their customers on a domain of their own, for example `studio.yourcompany.com`. Your customers sign in there through your own sign-in provider and see your logo, colors, and name instead of XAPP AI's. It is the same Studio, with the same data, as `studio.xapp.ai`: only what your customers see changes.

It builds on [White Label Branding](/docs/partners/white-label-branding). Your organization must be a **Partner** organization with partner branding turned on, and only **Organization Owners** and **Organization Admins** can set it up.

## What your customers see

On your Studio domain:

* The sign-in page shows your logo and company name, with a button to sign in with your provider.
* The page title, the header, and its color are yours.
* Where Studio would show XAPP AI's support address, it shows yours. Studio links your terms of use and privacy policy instead of ours.
* Billing screens are not shown. Your customers have no upgrade page and no payment settings, because you bill your own customers.
* Help is shown inside Studio, in a help panel on each page, instead of links to this documentation site. The help desk chat and the Studio assistant are not shown.

## What to send us

Some settings are not on the Partner Branding page yet. Send these to your XAPP AI contact:

| Item | Example |
|---|---|
| Support address your customers should write to | `help@yourcompany.com` |
| Terms of use and privacy policy links | `https://yourcompany.com/terms`, `https://yourcompany.com/privacy` |
| Your sign-in provider's settings (see [Sign-in](#sign-in)) | issuer, client ID, client secret, scopes |

Send the client secret over a channel meant for secrets. We put it straight into our sign-in service and do not keep a copy.

## Setting up the domain

Use a subdomain you control, such as `studio.yourcompany.com`. We handle the certificate.

1. In Studio, open your organization's **Partner Branding** page and find **Studio Domain**.
2. Enter the domain, for example `studio.yourcompany.com`, without `https://` or a path.
3. Studio shows two DNS records. Add both at your DNS provider:

   | Type | Name | Value |
   |---|---|---|
   | CNAME | `studio.yourcompany.com` | the address Studio shows, ending in `cloudfront.net` |
   | TXT | `_xapp-studio.studio.yourcompany.com` | `xapp-studio-verification=<token>` |

   The **CNAME** sends your domain to Studio. The **TXT** record proves that you own the domain: nothing is set up for a domain until the token Studio gave your organization is published there. Every partner's CNAME points at the same address, so the CNAME alone proves nothing.
4. The CNAME must be DNS-only, with no proxy or CDN in front of it (for example, Cloudflare's orange cloud must be off).
5. Studio checks automatically while the page is open. The status moves through:

   | Status | Meaning |
   |---|---|
   | **Waiting for DNS** | Studio cannot see both records yet. DNS changes can take a while to spread, and for a few minutes the message may change between checks. |
   | **Setting up** | The records are in place and the certificate is being issued. This usually takes about ten minutes. |
   | **Live** | Your customers can sign in on your domain. |
   | **Failed** | Studio shows the reason. Fix it and start again. |

You can cancel a setup that is not live yet. When you change from one Studio domain to another, the current one keeps working until the new one is live.

Your domain shows your branding only while **Enable Partner Branding** is on.

## Sign-in

Your customers sign in on your domain in one of two ways:

* **Your sign-in provider**, with a button labeled with your company name. Any provider that supports OpenID Connect (OIDC) works.
* **An email sign-in link**, as a fallback, for people who do not have an account with your provider.

Google sign-in and passkeys are not available on a partner domain. People who use them on `studio.xapp.ai` use your provider or an email link on your domain.

### Your provider's settings

Create an application (a "client") for Studio at your provider, then send us:

| Setting | Notes |
|---|---|
| **Issuer** | An `https` URL. Your provider must publish its configuration at `<issuer>/.well-known/openid-configuration`. |
| **Client ID** | |
| **Client secret** | |
| **Scopes** | Optional. The default is `openid email profile`. |

Your provider must return the person's email address, and say that it is verified (the `email_verified` claim). An account is matched to a person by a verified email address only.

### Redirect URI

Once your provider is set up on our side, we give you the **redirect URI** to register with your Studio client at your provider. It is on XAPP AI's sign-in domain and ends in `/oauth2/idpresponse`. It is the same for every partner, so it does not change if your Studio domain changes.

### Who can sign in

Signing in does not by itself give someone access to your customers' businesses. Invite people to your organization from Studio, as you do today, and give them a role on the businesses they work on. Invitations sent from your organization link to your Studio domain.

Sessions belong to a domain: someone signed in on `studio.xapp.ai` is not signed in on your domain, and the other way round.

## Emails and links

* Lead emails and invitations link to your Studio domain, and carry your branding as set up in [White Label Branding](/docs/partners/white-label-branding).
* The email sign-in link is branded with your company name and links to your domain. It is sent from an XAPP AI address.
* With a [custom sender](/docs/partners/white-label-branding#6-custom-sender-email-optional) verified, lead emails and invitations are sent from your address.
* Set a **Website URL** on the Partner Branding page: the company name in the email footer links to it.

## What stays XAPP AI

Some things keep XAPP AI's name or addresses, by design:

* **Network hosts.** Studio on your domain talks to XAPP AI's API and sign-in hosts. During sign-in with your provider, the browser passes briefly through XAPP AI's sign-in domain. A network with an allow list must keep allowing them.
* **Stripe**, for anything that is paid through XAPP AI.
* **The Zapier listing.**
* **Assistant connectors**, which are listed under XAPP AI's name.
* **Google Book Online** attribution.
* **The sender of the email sign-in link.**
