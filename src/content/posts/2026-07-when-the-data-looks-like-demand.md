---
title: When the Data Looks Like Demand
description: How behavioural data can look like demand — and the discipline of validating signals against context before acting.
pubDatetime: 2026-07-17T12:00:00Z
tags: [data, conversion]
---

Last quarter I investigated a promising-looking segment of potential leads — and proved it didn't exist. This post explains why I logged at as a win. 

Some context: Part of my job has been building a motion where users who might benefit from an add-on product see an offer inside our app. When someone clicks, that
interest gets routed to our sales team. It works, and it's cheap. But like any offer, most people who see it don't take it. Over eight months, roughly 85%
of the users that saw our upsell messaging never clicked.

The question was: is that pile of "never-clicks" recoverable demand we should chase with a follow-up campaign, or is it just noise? Building a campaign costs time, but not building it (if demand was
real), would cost money. So I dug in.

## The segments that looked like gold

The first-pass analysis: AI built a rough segmentation on non-converters by how they dismissed the offer. I saw three distinct groups: about 70% bounced in two to four seconds (deemed to be a reflexive dismissal); another group spent five to sixty seconds (an impression and a glance); and a third kept the offer on screen for one to fifteen *minutes*.

If you've spent any time around web analytics, the pull of that third group is obvious: fifteen minutes of dwell time! These people studied the offer; the follow-up email practically writes itself. But you know what they say about something that seems too good to be true. A manual spot check of a sample of these users' sessions showed what I suspected: this wasn't intent, it was a tab left open while someone went to get coffee. The dwell behaviour was real but the demand signal was not.

That left the middle group as the most likely viable demand candidate. For the second-pass analysis, I joined the product analytics to the CRM to cut the pile down through progressively stricter filters — engaged but never converted, not already in a deal, doesn't already show product usage — until eight accounts remained. I asked the reps who actually knew those accounts, and... zero latent demand. The follow-up campaign died before it was built.

## The no is a deliverable

It's tempting to file that as a null result. I'd argue it was one of the most
valuable outputs of the quarter, for two reasons.

First, the counterfactual: without the investigation, we'd have spun up a demand
campaign — outbound email, followup, funnel analysis - and spent weeks learning slowly that things weren't working. By being slower and deliberate at the start, we were able to learn that cheaply.

Second, this was not a vibes-based "maybe later", it was a rigorous "no" that was defensible. Here is
the pool, here are the filters, here are the eight survivors, here's what those accounts actually look like, here's why this is not a good investment.

## What transfers
Every organization reads behavioural proxies and calls them intent: page views as
interest, meeting attendance as alignment, survey scores as satisfaction,
"engagement" as love. 

The pattern that I think applies broadly:
- Behavioural signals are a hypothesis, not a verdict. They tell you
  where to look, never what to conclude.
- Cross-reference against account state before acting. The cheapest question is often "what else do we already know about these people?" — and the answer usually lives in a dataset nobody joined to the dashboard.
- Embrace a good no. An investigation that kills a project quickly and defensibly isn't a failure, it's what allows the yeses to be worth something.


The underlying approach was a sequence of narrower filters getting towards a higher-resolution view of potential intent: (1) segment the behaviour; (2) check the behaviour is real (i.e. by watching actual sessions); (3) join in context the dashboard doesn't have; and (4) ask the humans who know the accounts. But Step 1 alone doesn't give enough context, and Step 4 alone is a heavy lift with a large lead list. Each step serves to discard as much noise as possible, to get closer to the signal.