---
title: GitGauge
category: Developer tools
description: "I built GitGauge to help students improve their GitHub profiles and find a first open source issue in a language they know."
order: 1
repo: https://github.com/techwithamair/gitgauge
art: gitgauge.svg
highlights: [{"label": "The Problem", "detail": "A student reviewing a GitHub profile needs to know which repository to fix first and where to start contributing."}, {"label": "Architecture", "detail": "Python retrieves public GitHub data. A scoring module evaluates repositories and the profile, and Streamlit displays the breakdown."}, {"label": "Engineering Decisions", "detail": "Five weighted categories determine the score. Groq can summarize the findings without deciding how many points to award."}, {"label": "Challenges & Solutions", "detail": "Forks can distort a language breakdown. GitGauge calculates language percentages from original repositories."}, {"label": "Results & Limitations", "detail": "The audit produces a prioritized checklist. The issue finder ranks open tickets by age and discussion activity."}]
architecture:
  - label: GitHub API
    detail: The Python client requests the public profile, repositories and README status. It keeps failed checks separate from missing files.
  - label: Analyzer
    detail: Original repositories and forks are counted separately. The analyzer checks descriptions, topics and documentation.
  - label: Checklist
    detail: The recommendation layer turns gaps into actions. The optional Groq summary explains the findings.
  - label: Issue finder
    detail: GitGauge searches for beginner issues by language and ranks them using age and comment count.
  - label: Streamlit
    detail: The interface presents a profile overview alongside repository-level suggestions.
status: Public repository
tags: [Python, GitHub REST API, Streamlit, Groq]
---

## Why I built GitGauge

When I look at a GitHub profile, I want to understand what someone built and where to start reading. A repository with a vague name, no description and no README makes that difficult. I built GitGauge to help students see those gaps before they share a profile.

## How the audit works

GitGauge retrieves a public profile and up to 100 repositories through the GitHub REST API. It scores individual repositories and shows how five weighted categories contribute to the overall score out of 100. A student can trace a recommendation back to the repository that prompted it.

<div class="mermaid">
flowchart TD
 A[GitHub REST API] --> B[Public profile and repositories]
 B --> C[Scoring and recommendations]
 C --> D[Streamlit dashboard]
 C --> E[Optional Groq summary]
 E --> D
 A --> F[Beginner issues by language]
 F --> D
</div>

## Finding a first contribution

I added Find Me Work because a profile review can point out a lack of contributions without giving someone a place to start. Choose a language and the tool searches for open issues labeled good first issue. It uses issue age and comment count to help readers narrow the list.

## What the score means

I kept scoring separate from the optional AI summary. The same checks drive the recommendations whether or not someone requests a summary. The score describes what visitors can see on a public profile. Private work, engineering judgment and hiring potential fall outside its scope.
