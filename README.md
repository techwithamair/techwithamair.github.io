# Shaik Amair Ahmed

**Backend Engineering · Cybersecurity**

[Portfolio](https://shaikamairahmed.com/) · [GitHub](https://github.com/techwithamair) · [LinkedIn](https://www.linkedin.com/in/shaikamairahmed/)

I’m a Computer Science undergraduate and SOC Analyst at Louisiana Tech University. I’m interested in how backend systems handle incomplete data, how failures show up in logs, and how to build software that people can rely on.

## What I’ve built

### [GitGauge](https://github.com/techwithamair/gitgauge)

I built GitGauge to help students review their GitHub profiles before applying for internships. It turns public repository data into a prioritized checklist and helps students find beginner-friendly issues in a language they know.

**Python · GitHub REST API · Streamlit · Groq**

### [HackerDigest](https://github.com/techwithamair/hackerdigest)

I wanted a way to find Hacker News stories about the topics I follow, even when they’re buried below more popular headlines. HackerDigest ranks stories using topic matches (70%) and votes adjusted for story age (30%).

**Python · Hacker News API · Streamlit**

## How this site works

Astro generates static pages from Markdown and JSON. A React gallery lets visitors explore each project’s architecture and the decisions behind it. GitHub Actions builds the site for GitHub Pages.

## Run locally

With Node.js 24 installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

To test the production build and search index, run `npm run build` followed by `npm run preview`.
