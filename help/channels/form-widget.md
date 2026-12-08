---
title: Contact & Scheduling Form
sidebar_label: Form
---

The form widget allows you to quickly add an AI powered contact and scheduling (on Scheduler tier) form to your website.

## Installation

- **WordPress**: the [WordPress plugin](/help/install/wordpress) loads the form through your chat widget's Widget Key, so you don't need a separate form key
- **Drupal**: [Install Form Widget on Drupal](/help/install/drupal)
- **Shopify**: [Install Form Widget on Shopify](/help/install/shopify)
- **Wix**: [Install Form Widget on Wix](/help/install/wix)
- **Squarespace**: [Install Form Widget on Squarespace](/help/install/squarespace)
- **Joomla**: [Install Form Widget on Joomla](/help/install/joomla)
- **GoDaddy Website Builder**: [Install Form Widget on GoDaddy Website Builder](/help/install/godaddy)
- **Zyro/Hostinger**: [Install Form Widget on Hostinger (previously Zyro)](/help/install/zyro)

### Finding Code Snippet & Key

For each, you will either need the code snippet or form specific key. Both of these are found on the form's settings page after you click the puzzle piece in the header.

<div className="centered-image-container">
<img src="/img/channel/form/form-widget-find-key.png" alt="Widget Key"/>
</div>

### Additional Resources

- [Installation Guides](/help/install/)
- [WordPress Installation Guide](/help/install/wordpress)

## Finish later

On a booking page, from the second step of the form, a visitor can press **Finish later** and copy a link to come back to the request.

- The link keeps the request for 7 days: the service, the description, and the requested day and arrival window.
- Contact details are never put in the link. What the visitor typed, contact details included, is kept only in their own browser.
- Opened in the same browser, the page asks **Continue where you left off?** **Continue** brings back everything they typed and opens the step they were on (the date step at the latest). **Start over** clears it.
- Opened in another browser or on another device, the form opens on the contact step with the request already filled in.
- After 7 days the link opens an empty form with the note "This link has expired. You can start a new request below."
- If the request was already sent from that browser, the page says so and offers a new request.

Leads finished this way are marked as resumed. Finish later is not shown on forms embedded inside another page's frame, or in test mode.

## Your AI agent on the booking page

When your plan includes the AI agent and your chat widget is on, your booking page tells AI assistants where your agent is. It does this with machine-readable tags in the page and in its structured data: nothing people see changes, and there is nothing to set up.

AI assistants that support the Model Context Protocol (MCP) can then ask your agent about your services, check open arrival windows and send a request for the person they are helping, without filling in the form step by step. Assistants that stop at the contact step are also shown the agent's address next to the link they can hand back to their user.

Nothing is advertised when the chat widget is off or your plan does not include the agent.
