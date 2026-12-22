---
title: Embed the Form on a Page
sidebar_label: Embed the Form
---

You can place the XAPP AI contact or booking form directly inside a page, such as a Contact Us page, instead of opening it from a button. The form is part of the page itself, not an iframe, so it sizes and scrolls like the rest of your content, including on phones.

See it working: [live example page](pathname:///examples/embed-form.html).

## Which option to use

| Option | Use it when |
| --- | --- |
| **Embedded form** (this page) | You want the form visible on one specific page, for example Contact Us. |
| **Site-wide button** ([install snippet](/help/install)) | You want a button on every page that opens the form in a window. |
| **Standalone booking link** ([landing page](/help/install/landing-page)) | You want a hosted page to share by email, social media or a link. |

## Add the form to a page

Add both parts to the page where the form should appear. Place the box where the form should show, and the script after it (for example just before `</body>`).

```html
<!-- 1. The box -->
<div id="xapp-form-widget" class="embedded" style="
  width: 100%;
  max-width: 520px;
  height: 640px;
  overflow-y: auto;
  overflow-x: hidden;
  background-color: transparent;"></div>

<!-- 2. The form script -->
<script
  id="xapp-form-js"
  src="https://form.xapp.ai/xapp-form-widget.js?key=YOUR_FORM_KEY"
></script>
```

Replace `YOUR_FORM_KEY` with your form's key. In Studio, open your app, go to **Channels**, open the Form Widget and click the puzzle piece in the header. The key and a finished snippet are on that settings page ([details](/help/channels/form-widget#finding-code-snippet--key)).

Rules that matter:

- The box must be on the page **before** the script loads. The script looks for it when it starts.
- The box must have `id="xapp-form-widget"`, and the script tag must keep `id="xapp-form-js"`. The form needs that id to find its own stylesheet; without it the box stays empty.
- Use `class="embedded"`, or `class="xapp-embedded"` if your site's own CSS already styles `.embedded`. Either works.
- Embedded, the form fills the box and is always shown. It has no dimmed backdrop, no close button, does not lock page scrolling, and does not show the side button.

## How the form loads

An embedded form is always shown. It does not wait to be opened, and it ignores the form's Auto-Open and side button settings (those still apply to the floating form opened from a button). It appears in three steps, in the same box, so the page does not jump as long as the box has a height from the start:

1. **Reserved space.** The box keeps the `height` or `min-height` you gave it. If you gave it neither, it reserves 560px only once the form script starts, which pushes the content below it down.
2. **Loading view.** The same placeholder card the booking page shows while the form loads.
3. **The form**, replacing the loading view in place.

If the form cannot be loaded, the box shows a short message with your business phone number (when one is set) and a **Try again** button, never an empty box. The loading view respects visitors' reduced-motion settings.

There is no close button, since closing would leave an empty box. A button on your page with the class `xapp-form-button` (or an element matching the **Trigger Selector** in the form's settings) scrolls to the form and focuses it instead of opening a window.

## Size and mobile

- Set `width: 100%` with a `max-width` (500 to 600px reads well) so the box shrinks on phones and never causes sideways scrolling.
- Give the box a fixed `height`, about 640px for a typical form. To let the box grow with the form instead of scrolling inside it, use `min-height: 560px` in place of `height` and `overflow-y`. With a fixed `height`, a form taller than the box scrolls inside it. A taller box avoids scrolling inside scrolling on small screens.
- Always set one of the two in the box's own `style`. Without a height, the box is empty until the script starts and then expands, and Google counts that movement as layout shift (CLS, one of the Core Web Vitals).
- Make sure no ancestor of the box has `overflow: hidden` with a smaller height, as that clips the form.
- When a visitor taps a field on a phone, the page scrolls to keep the field in view above the keyboard.

## Alongside the site-wide chat widget

You can load the chat widget script on the same page as an embedded form. In testing with both scripts on one page:

- Only one form appears: the inline one. The chat widget does not create a second copy.
- The chat's launcher button and chat window sit on top of the page as usual; the form stays in its box.
- Chat actions such as a **Contact Us** suggestion run the chat's own question-and-answer flow inside the chat window. They do not open a second form or a modal over the inline one.
- No script errors were reported by the browser.

Caveat: this describes a chat that is not set up to hand visitors off to the form widget. If your chat is configured to open the form from a chat button, test that button on your page before launch.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| Box stays blank or shows "We couldn't load the form" | The script is missing `id="xapp-form-js"` (the stylesheet cannot load), the box was added after the script, or the visitor is offline. |
| Content below the form jumps down while the page loads | The box has no `height` or `min-height` in its `style`. Add `min-height: 560px`. |
| Form opens as a window over the page | The box is missing the `embedded` or `xapp-embedded` class, or is missing `id="xapp-form-widget"`. |
| Form is cut off | A parent element is clipping it, or the box `height` is too small. |
