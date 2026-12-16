---
title: Agentic Readiness Across an Organization
sidebar_label: Agentic Readiness
description: See every location's Agentic Readiness score in one table, lowest first, with each location's top fix and the fixes that recur across locations.
---

:::info Beta
This feature is in beta and is being turned on account by account. Contact support to have it enabled.
:::

The organization's **Agentic Readiness** page shows how ready every location is for AI assistants, in one table, so you can see which locations need work first and which fixes come up again and again. It is part of the **Agency** beta.

For what the score is and how each location's own page works, see [Agentic Readiness](/help/traffic/agentic-readiness).

## Find it

In Studio, choose your organization and select **Agentic Readiness** in the organization menu. The page's address is `/<organization>/agentic-readiness`.

## The locations table

Every location has a row with:

| Column | What it shows |
|---|---|
| Location | The location's name. It links to the location's own Agentic Readiness page. |
| Score | The score out of 100 and its band: **Good** (90–100, green), **Needs work** (50–89, orange) or **Poor** (0–49, red). |
| Top fix | The change worth most to that location's score. |
| Status | Whether the location is scored, still being analysed, or not checked yet. |

The rows are in this order:

1. Locations with a score, **lowest score first**, so the ones that need the most work are at the top.
2. Locations not scored yet. The page says how many are still being analysed and how many are not checked yet.
3. Locations without a Google place, last. They can't be scored until their Google Business Profile is connected.

Long lists are split into pages.

## Fixes that recur

**Fixes that recur** lists the checks that most of your locations fail, with how many locations fail each one. A fix that recurs across many locations is often one change to a shared template, website builder or listing setup.

## How locations get scored

Opening the organization page never starts new analyses: it shows the scores already held. A location is scored when its own Agentic Readiness page is opened. On a row that is not checked yet, select **Check** to open that location's page and start its check. Come back to the organization page a few minutes later to see the score in the table.

## Related

- [Agentic Readiness for a location](/help/traffic/agentic-readiness)
- [Agency Client Map](/help/organization/agency-client-map)
- [Agentic Readiness API](/docs/integrations/agentic-readiness-api)
