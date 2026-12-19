---
title: HackerDigest
category: Backend & APIs
description: "I built HackerDigest so readers can rank Hacker News stories by their interests and see how votes and story age affect the order."
order: 2
repo: https://github.com/techwithamair/hackerdigest
art: hackerdigest.svg
highlights: [{"label": "The Problem", "detail": "A database article can get buried under popular headlines even when it is the story a reader wants most."}, {"label": "Architecture", "detail": "The Python client retrieves up to 50 stories. A separate scoring module ranks them for the Streamlit feed."}, {"label": "Engineering Decisions", "detail": "Topic matches account for 70% of the score. The other 30% reflects votes adjusted for story age."}, {"label": "Challenges & Solutions", "detail": "Older posts have more time to collect votes. Dividing points by age in hours plus two gives recent stories a chance to surface."}, {"label": "Results & Limitations", "detail": "Readers can change keywords and filter by category. A relevant article can still be missed if its title uses different terminology."}]
architecture:
  - label: Feed API
    detail: The client fetches top story IDs from Hacker News, then retrieves up to 50 items.
  - label: Validation
    detail: Empty items, non-story records and headlines without titles are skipped.
  - label: Ranking
    detail: The scorer combines matched interests at 70% with time-adjusted votes at 30%.
  - label: Streamlit
    detail: Readers can filter stories by category and explore the sorted feed.
status: Public repository
tags: [Python, Hacker News API, Streamlit]
---

## Why I built HackerDigest

When I open Hacker News to read about databases or backend engineering, the most popular stories are often about something else. I built HackerDigest to let readers choose the topics that should come first.

## From headlines to a personal feed

Readers can start with a topic preset or enter their own keywords. The Python client fetches up to 50 top stories from the Hacker News API. I separated the API client, story model, scoring logic and Streamlit interface so I can adjust the ranking without changing how the app fetches stories.

<div class="mermaid">
flowchart TD
 A[Hacker News API] --> B[Story records]
 B --> C[Title matches]
 D[Reader interests] --> C
 B --> E[Votes and story age]
 C --> F[Weighted score]
 E --> F
 F --> G[Category filter and ranked feed]
</div>

## How ranking works

Relevance is the percentage of selected interests that match a headline. The trending score divides a story’s points by its age in hours plus two, capped at 100. I gave relevance 70% of the final score and trending activity 30% so that topic matches carry more weight.

## Where it falls short

Title matching keeps the ranking easy to explain. It also misses articles when a headline uses a synonym or leaves the topic implicit. Readers can refine the keywords or narrow the results by category.

[Read the ranking implementation](https://github.com/techwithamair/hackerdigest/blob/main/scorer.py)
