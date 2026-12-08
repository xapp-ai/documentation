---
title: Staff Access to Prospector and XAPP Analyst
sidebar_label: Staff Access
---

XAPP staff can give someone access to Prospector and XAPP Analyst, and set when that access ends, from one place in Studio. Nobody needs a developer to do it.

## Where

In Studio, open **Admin > Users**. Only XAPP admins can see this page. Search for the person by email address. Below their Studio accounts, the page shows a **Prospector** section (with each extra, the end dates and the latest changes) and, for each Studio account, a **XAPP Analyst** section.

## Prospector

Prospector signs people in with their Studio login.

- **Base access.** Every Studio login can use Prospector from its first sign-in. This page does not change that.
- **Extras.** **Outreach**, **Discover** and **XAPP data** are off by default. You can switch them on by email before the person has ever signed in to Prospector. The page then shows them as *not signed in yet (pending)*, and the grant applies when they first sign in. Only the extras you set are applied: anything they already had stays as it was.
- **Denied.** Blocks the person from Prospector entirely, even though they can still sign in to Studio.
- **End dates.** Both are optional:
  - **Extras end**: after this date the extras switch off on their own. Base access remains.
  - **Access ends**: after this date the person is treated as denied.
- **Admin rights** in Prospector are not granted here. A Prospector admin grants them in Prospector under **Admin > Users**.

## XAPP Analyst

XAPP Analyst is the ChatGPT and Claude connector. Without a grant, the section shows whether someone has access and why:

| Reason | Who |
|---|---|
| XAPP admin | XAPP admins |
| Customer | Members of an organization who did not sign up through XAPP Analyst |
| Paid plan | Members of an organization on a paid plan |
| Analyst trial | Accounts set up through XAPP Analyst, for 30 days from setup |
| None | Anyone else, or a trial that has ended |

To give anyone else access, pick a **Grant until** date and click **Save grant**. The section then shows reason **Staff grant** and the end date.

- The person needs a Studio account first. If the search finds none, they sign up for Studio, then you grant access.
- A grant only ever adds access. It never takes away access someone already has under the rules above.
- When the grant's end date passes, the normal rules apply again.
- **Remove grant** ends it straight away.

## Record of changes

Every grant, change and removal is recorded with who made it, whose access it changed, what changed and until when. Prospector shows its most recent entries in the Prospector section.
