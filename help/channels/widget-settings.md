---
title: Widget Settings and Plans
sidebar_label: Widget Settings
description: Every setting on Studio's Widget Settings page (what shows on your site, chat greetings and appearance, the form side button and the action bar), where form fields are set, and what each plan includes.
---

One script on your website runs everything XAPP AI shows there: the chat, the form widget's side button, the action bar, and the visitor counting behind the **Traffic** page. You choose what it shows on the **Widget Settings** page in Studio.

## Open Widget Settings

In Studio, open the app (location), then **Settings** > **Widget Settings**. Settings are on the left and a live preview of your widget is on the right.

- **Save**, at the top of the page, saves your changes. It's enabled when you have unsaved changes. Your site picks up the change on its next page load.
- The preview icon at the top opens your widget on a sample page you can share for feedback.
- Until the widget is installed, an **Install** section shows the script to add to every page of your site, just before the closing `</body>` tag. See the [installation guides](/help/install).

The first section is always shown. Click **More settings** to see the rest.

## On your site

What the widget does on your site. Turn on what visitors should see.

| Setting | What it does |
|---|---|
| **Analytics** | Always on. The widget counts visitors and where they came from, even when nothing else is turned on. |
| **Form** | Shows a form widget. Pick which one in **Form Widget**. It's unavailable until the app has a [form widget](/help/channels/form-widget). |
| **Chat** | Shows the AI [chat](/help/channels/chat-widget). Part of the Growth and Pro plans; on Starter it is greyed out with "Chat is part of the Growth plan." |
| **How visitors open it** | **Action bar**: a bar of buttons (Chat, Book, Call and more). Or the separate buttons: the chat button, the form side button, or both, depending on what's turned on. |

With nothing turned on, nothing shows on your site but the widget still counts visitors.

## Chat greetings

Shown when **Chat** is on.

**New User Greeting** is what a first-time visitor sees when the chat opens:

- **Greeting Message**: the opening message. Put `${GREETING}` in it to insert one of your greeting variations at random; add them with **Edit Greeting Variations**.
- **Suggestion Chips**: quick replies under the greeting. Each has a title and an optional URL to open instead of sending the text. Add them with **Add Chip**.
- **Menu Items**: links shown as a menu, each with a title, URL, optional description and image (**Use App Icon** uses the app's icon). Add them with **Add Menu Item**.
- **Show Schedule Button**: adds a button to the greeting that opens your booking form.

**Returning User Greeting** is shown to visitors who have chatted before, usually within the last day. It has its own greeting message and chips.

URLs must start with `http://` or `https://`.

## Chat appearance

Shown when **Chat** is on.

| Setting | What it does |
|---|---|
| **Theme Color** | The main color of the chat, as a hex value (default `#1976d2`). Changing it recolors the whole chat. **Reset Theme** goes back to the default. |
| **Avatar Image** | The picture beside the assistant's messages. Upload one, or click **Use App Icon**. |
| **Agent Name** | The assistant's name. **Use Recommended** sets it to your app's name. |
| **Header Text** | The title at the top of the open chat. |
| **Default Link Behavior** | Whether links in the chat open in a **New Tab** (default) or the **Same Window**. |
| **URL-Specific Overrides** | A different link behavior for links matching a pattern (a regular expression), for example to open your booking page in a pop-up window of a set **Width** and **Height**. Add them with **Add URL Override**. |
| **Call Out Message** | A short message that pops up beside the chat button to invite visitors in. Not shown when the action bar is on. |
| **Auto Open Chat** | Opens the chat by itself when the page loads: **Desktop only (screens 1024px and wider)**, or **Everywhere, including phones**. A visitor who closes the chat isn't reopened on later pages. |

## Form

Shown when a form is picked under **On your site**.

| Setting | What it does |
|---|---|
| **Show Side Button** | The tab on the side of the page that opens the form. It also shows beside the action bar on larger screens; on phones the bar replaces it. |
| **Hide Side Button on Mobile** | Hides the side button on screens up to 768px wide and keeps it on larger screens. Visitors on phones then need another way into the form, such as the action bar, a link or auto-open. Unavailable while **Show Side Button** is off. |
| **Side Button Label** | The text on the side button. |
| **Form Color** | The form's main color. It starts as the chat's theme color. |

## Action bar

Shown when **How visitors open it** is set to **Action bar**. The bar is a row of buttons across the bottom of the page, in place of the chat button and side button.

Click **+ Add Button** to add one. Each button has a **Label** you can change, and a delete icon.

| Button | Default label | What it does |
|---|---|---|
| **Chat** | Chat | Opens the AI chat. Growth and Pro plans. |
| **Book (Form)** | Book | Opens your form widget. Only offered when the app has a form widget. |
| **Schedule** | Schedule | Opens scheduling. |
| **Phone** | Call | Calls the number you enter. |
| **Email** | Email | Starts an email to the address you enter, with an optional subject. |
| **URL Link** | Link | Opens a page you choose. |
| **Help** | Help | Opens a help page you choose. |
| **Payment** | Pay | Opens a payment page you choose. |

- New buttons go at the end of the bar. To change the order, delete buttons and add them again.
- Choosing **Action bar** adds a Chat button when chat is on and a Book button when a form is picked.
- Turning chat off removes the Chat button. Turning off both chat and the form hides the bar; its buttons are kept for when you turn it back on.
- A Book button needs a form picked under **On your site**, or the page won't save.

See how often each button is clicked on [Action bar clicks](/help/traffic/action-bar-clicks).

## Form fields

The fields a form asks for are set under **Settings** > **Bookings & Availability**, in **Gathered Fields** ("Which fields do you want to gather from the customer?"):

- **Add Field** adds First Name, Last Name, Phone, Email, Zip Code, Address, Company, or a Selection (a list of choices).
- For each field: **Enable**, **Widget** (show it on the Form, in Chat, or All), **Requirement** (Optional, Required, or At Least One In Group, for example phone or email), **Options** and **Order**.
- **Wording** shows what each field is called on the form and, below it, what the chat asks. Click its edit icon to change them:
  - **Form label**: what the form calls the field. For a Selection it is the line above the choices, and for the message it is the heading over the box.
  - **Chat question**: what the chat asks for the field.
  - Leave either one empty to use the standard wording, shown in grey. A Selection with a form label and no chat question of its own is asked with its form label.
- For a Selection, the same edit icon also opens its choices:
  - **Visitors can pick**: **One choice**, or **Several choices**. It applies to the form and to chat, where visitors tick the choices and press **Send**. A new Selection starts at one.
  - **Choices**: what visitors choose from. Add one with **Add choice**.
  - **What the chat says after it**: an optional reply for each choice, said before the chat's next question.
  - Several choices are saved on the lead as one line of text, such as "Roofing, Gutters, and Siding".
- **Use Defaults** puts back the standard set.

If the app uses a custom form, it can't be edited here; contact [support](/help/support).

## Plans

What each plan includes for the widget and leads. Each paid plan also comes in a ServiceTitan edition that adds the [ServiceTitan](/help/integrations/integration-service-titan) integration and is otherwise the same. To change plans, go to **Upgrade** in Studio. Prices are on [xapp.ai/pricing](https://xapp.ai/pricing).

| | Free Traffic | Starter | Growth | Pro |
|---|---|---|---|---|
| Traffic analytics (visitors, sources, AI agents) | Yes | Yes | Yes | Yes |
| [Form widget](/help/channels/form-widget) and lead capture | No | Yes | Yes | Yes |
| Booking requests, booking links and [Reserve with Google](/help/channels/reserve-with-google) | No | Yes | Yes | Yes |
| AI lead analysis and transcripts | No | Yes | Yes | Yes |
| Action bar | No | Yes, without the Chat button | Yes | Yes |
| AI [chat](/help/channels/chat-widget) on your website | No | No | Yes | Yes |
| AI agents can find and book you from your site (MCP discovery and WebMCP) | No | No | Yes | Yes |
| [Intelligent search](/help/channels/intelligent-search) | No | No | No | Yes |
| Advanced analytics | No | No | No | Yes |
| [Integrations](/help/integrations) | No | All except ServiceTitan | All except ServiceTitan | All except ServiceTitan |
| [Call Connect](/help/integrations/call-connect) | No | Paid add-on | Paid add-on | Paid add-on |
| Locations | 1 | No limit | No limit | No limit |

**Free Traffic** is for one location (app) and shows nothing on your site: the widget only counts visitors, up to 100,000 events a month, with 90 days of history.

**Call Connect** isn't part of any plan. Buy it for an app from **Integrations** in Studio (**Add Call Connect**). It's added to your subscription, or bought on its own if the app has none.

**Changing plans.** Moving to Starter turns chat off and removes the Chat button from the action bar; the rest of the bar stays as you left it. Moving up from Starter turns chat and the Chat button back on.
