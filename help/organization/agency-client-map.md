---
title: Agency Client Map
sidebar_label: Agency Client Map
description: See an agency's client locations on a map, who each client competes with nearby, and open any client's or competitor's ads in the Google and Facebook ad libraries.
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact [support](/help/support) to have it enabled.
:::

The Client Map shows an agency's clients on a map. Select a client to see the businesses that compete with it nearby, and open any client's or competitor's ads on Google or Facebook.

It is for agency organizations. To open it, choose your agency organization in Studio and select **Client Map** in the navigation, or select **Client Map** on the **Clients** page.

## What the map shows

Each client location is a pin. The line at the top of the page says how many of your clients are on the map. Beside the map is the list of clients, by name, each with its address, the ad platforms its website uses and links to its ads.

- Hover over a pin to see the client's name.
- Select a pin, or a client's name in the list, to see that client's competitors.
- Select **All clients** to go back to the full list.

You see the clients your account can view in the organization.

### Not on the map yet

A client is drawn where its location is known: the coordinates of its main place in Studio or, without those, the position XAPP holds for its Google place. A client with neither is still listed, under **Not on the map yet**, and you can still select it to see its ad links. It moves to the map once its location is known.

If the page says **We couldn't read every client's location right now**, the positions XAPP holds could not be read for the moment, and clients may be missing from the map until it is reloaded.

## Competitors

Selecting a client lists its competitors and adds them to the map in a second colour, so you can see where they are around the client.

**Where they come from.** Competitors are businesses in the same trade as the client, near the client's location. They come from XAPP's directory of local businesses. The heading above the list gives the number of competitors and the trade they share with the client, for example "12 competitors · hvac contractor".

**How they are ordered.** Nearest and best reviewed first.

Each competitor shows:

| Shown | What it means |
| --- | --- |
| City and state | Where the competitor is. |
| Distance | Miles from the client's location. It is left out when the client's own position is not known. |
| Rating | The competitor's Google rating, out of 5, with the number of Google reviews it is based on. It is left out when there is none. |
| **Online booking**, **Chat** | The competitor's website takes bookings online, or has a chat. |
| **Advertises on** | The ad platforms the competitor's website uses. See [Ads](#ads). |
| **Not on the map** | The competitor's position is not known, so it is listed but has no pin. |

Two messages can take the place of the list:

- **We don't have competitor data for this location yet.** XAPP's directory does not hold this client's location yet, or could not be read.
- **No competitors found near this location.** The location is known and no business in the same trade was found nearby.

### Competitors for one service

Under a selected client's name are the services read from its website. Pick one to list and draw only the businesses nearby whose websites offer the same service, nearest first, and choose how far to look under **Look within**. Select the service again to go back to the client's competitors by trade.

The services are read automatically, so the list can miss one or get one wrong. See [Competitor Map](/help/studio/competitor-map) for how services and counts work.

## Ads

Every client and competitor can carry two links and one line about advertising.

### Google ads and Facebook ads

- **Google ads** opens Google's Ads Transparency Center, filtered to the business's website domain. The link is shown when the business has a website of its own; a social media profile or a directory listing used as a website does not count.
- **Facebook ads** opens Meta's Ad Library, searched for the business's active ads in the United States: by its Facebook page when that is known, otherwise by the business's name. A search by name can include other advertisers with a similar name. Results are limited to the United States.

Both links open the public library in a new tab. **XAPP links to the libraries and does not copy ads.** No ad is fetched, stored or shown in Studio, so what you see is whatever the library shows at that moment. A business that is not running ads has an empty result there.

### Advertises on

**Advertises on** lists the ad platforms whose tags were found on the business's own website the last time XAPP read it, for example Google Ads or Meta Pixel. It tells you the site is set up to work with that platform. It does not tell you that ads are running now, or how much is being spent: use the **Google ads** and **Facebook ads** links for that.

The line is left out when no ad platform was found or the website has not been read yet.
