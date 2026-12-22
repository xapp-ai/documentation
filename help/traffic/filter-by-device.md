---
title: Filter Traffic
sidebar_label: Filter Traffic
description: Narrow the Traffic page by source, visitor type, widget, page, UTM campaign, new or returning visitors, ad clicks and device.
---

The **Traffic** page shows who visits your website: people, AI agents and crawlers, where they came from, the pages they loaded, and how many reached out. The **filter bar** under the page title narrows all of it to the traffic you pick, the same way the filter bar on the Leads dashboard narrows leads.

## Add a filter

1. In Studio, open the **Traffic** page for a location, for your organization, or for all your organizations.
2. Click **Add Filter** and pick a value. Each filter you add shows as a chip in the bar.
3. Every card, chart and table on the page reloads for that traffic. The comparison with the period before is narrowed the same way.

To remove one filter, click the **x** on its chip. **Clear All** removes every filter and keeps the dates.

Filters combine: **Source: Google search** with **Device: Mobile** shows people who came from Google search on a phone. Each filter you add narrows what the others left.

The filters are kept in the page's address, so a link you copy or bookmark opens with the same filters and date range.

While a filter is applied, a line under the bar says what it keeps and how it is read. Read those lines before comparing numbers across filters.

## The filters

| Filter | What it keeps | Recorded from |
|---|---|---|
| **Source** | Visits that arrived from one channel: Google search, Google Business Profile / Maps, Google Ads, Facebook, Instagram, other social networks, AI assistants, other search engines, email, other websites, or direct / none. The same channels as the **Traffic sources** table. | November 18, 2026 |
| **Visitor type** | People, AI agents, or crawlers (bots). See [People, AI agents and crawlers](/help/traffic#people-ai-agents-and-crawlers). | Always |
| **Widget** | Activity in your chat widget, your form on your own site, or your form on the hosted booking page. | Always |
| **Page** | Activity on one page of your site. Pick from the pages loaded in the date range, busiest first, or search them. | October 29, 2026 |
| **UTM campaign** | Visits whose link carried that `utm_campaign` tag. Pick from the campaigns in the date range, or search them. | November 17, 2026 |
| **New or returning** | Visitors seen for the first time in the date range, or visitors who had been on your site before it. | October 31, 2026 |
| **Ad click** | Visits that arrived from an ad click: any ad, Google Ads, Meta Ads or Microsoft Ads. | November 17, 2026 |
| **Device** | Mobile phones, tablets, or desktop computers. | November 16, 2026 |

Visits from before a filter's start date did not record what it reads, so they are left out while that filter is applied. For a date range that starts earlier, the filtered numbers begin on that date.

### How each filter is read

- **Source, UTM campaign and ad click** belong to the visit, not to each page view. They are read from the address and referrer of the page the visit landed on. When a visit matches, all of that visit counts: its later pages, its form submits and its contact attempts, even though they were made on pages without the tag.
- **Visitor type, widget and page** belong to each activity. **Page** counts only what happened on that page: a visitor who landed on your home page and filled in the form on your contact page counts on the contact page for the form, and on the home page for the visit.
- **Widget**: **Chat** is the chat widget and its conversations. **Form** is your form on your own site. **Booking page** is your form on XAPP's hosted booking page; a booking page on your own branded domain counts as **Form**. Page views and call taps on your site belong to no widget, so they drop out while a widget is picked.
- **New or returning**: a visitor is a browser. **Returning** means the same browser had loaded your widget before the date range began, looking back to October 31, 2026, and at most a year. **New** means it had not. Someone first seen inside the range counts as new for the whole range, even if they came back later in it. A visitor on another browser or device, or who cleared their browser's storage, counts as new.
- **Ad click** reads the click id the ad network adds to the link: `gclid`, `gbraid` or `wbraid` for Google Ads, `fbclid` for Meta Ads, and `msclkid` for Microsoft Ads.
- **Device** is placed by the browser: **Mobile** includes a phone that asked for the desktop version of your site, **Tablet** includes an iPad that presents itself as a Mac, and **Desktop** is laptops and desktop computers. AI agents and crawlers are placed by the browser they present, usually a desktop.

### Very busy date ranges

Source, UTM campaign, ad click, and new or returning are matched visit by visit, up to 20,000 visits or visitors at a time. When more match, the page says the counts cover only part of the range. Pick a shorter range for exact numbers.

## What the filters do not narrow

- **Chat submits on the Pages visited and Agents tables.** These come from your leads, which do not record the device or the page each activity was on, so they are not narrowed by **Device** or **Page**. They follow the other filters.
- **Agent readiness** on a location's page shows every AI agent booking attempt in the range.
- **CSV download and shared links** show all traffic, without the filters.

## UTM campaigns

The **UTM campaigns** table groups tagged visits by **source**, then **medium**, then **campaign**. It opens with one row per source, each the total of everything under it. Click a source to see its mediums, and a medium to see its campaigns. For example, **google** might total 135 visitors, with **cpc** (75) and **organic** (60) under it, and the **spring** and **brand** campaigns under **cpc**.

- Every total is the sum of the rows under it. A person who came back under a second campaign is counted under both, so a total can be a little higher than the number of different people behind it.
- A visit tagged without a source is grouped under **Direct / none**; one without a medium or a campaign shows **No medium** or **No campaign**, never a blank row.
- When a campaign was used with several `utm_term` or `utm_content` values, it opens to a row for each. **Term** and **Content** columns appear only when a visit carried one.
- Click **Visitors**, **Form submits** or **Chat submits** at the top of the table to sort by it. Each level is sorted on its own: sources among sources, and the mediums under each source among themselves. Click again to reverse the order.

The same table under **AI agents** groups AI agents' tagged visits the same way.

## Related

- [Traffic Analytics](/help/traffic)
- [Action bar clicks](/help/traffic/action-bar-clicks)
- [Lead origin](/help/leads/lead-origin): the device of each lead, and the device filter on the Leads list.
