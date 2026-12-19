# 03 / Architecture and file map

**The source repository is the editable copy.** Each successful build creates a fresh website. Changes made directly in dist disappear on the next build.

| Stage | What happens |
|---|---|
| 1 · Write | JSON supplies profile sections. Markdown supplies projects and posts. Public files provide images, icons and the résumé. |
| 2 · Validate | Astro checks front matter with the schema in src/content.config.ts. The helpers in src/lib.ts skip drafts, order entries and prefix URLs. |
| 3 · Render | Astro generates HTML, CSS, scripts, SVG covers, feeds and a sitemap. The React project gallery becomes interactive when visible. |
| 4 · Index | Pagefind reads rendered articles and generates a static search index. The browser fetches it on demand. |
| 5 · Check | check.mjs checks local HTML references and required outputs. A failure stops the build. |
| 6 · Publish | Actions uploads dist. GitHub Pages serves the static files. The browser handles themes, filtering, copy controls and the contact draft. |

## Where to work

| File or folder | Responsibility |
|---|---|
| src/pages/index.astro | Home, section order, headings, interests, skills and form logic |
| src/components/Layout.astro | Navigation, fonts, footer, theme, metadata and tracking |
| src/components/Work.jsx | Project groups, carousel, views, technical details and links |
| src/gallery.ts and src/pages/covers/ | Image validation, excerpts and generated artwork |
| src/components/Note.astro and Story.astro | Article cards and shared long-form reader |
| src/pages/blog/ and src/pages/projects/ | Archive, search, filters and individual page routes |
| src/style.css and src/components/exhibition.css | Shared appearance and project-specific layouts |
| astro.config.mjs and package-lock.json | URL, build integrations and exact dependency versions |
| .github/workflows/pages.yml | Build triggers, deployment permissions and publishing |

**How URLs work** · A file named hello.md in src/content/blog becomes /blog/hello/ under the site base. Use lowercase filenames with hyphens. Keep the filename stable when changing a title so old links survive.

---

# 04 / Launch on GitHub Pages

## Prepare the source

1. Install Git and Node.js 24. Extract Amair-Portfolio-GitHub.zip. In Windows File Explorer enable hidden items. Open PowerShell in the folder containing package.json and .github.
2. Run these commands. Open the local address printed by preview. Stop it with Ctrl+C. Use npm.cmd on Windows if PowerShell blocks npm.ps1.

```sh
node --version
git --version
npm ci
npm run build
npm run preview
```

3. Review the résumé, email, skills and experience. Read both project descriptions. The blog appears automatically after your first published post. Set the project types if known. Leave anything unfinished in a draft or outside the repository.
4. Create an empty public repository called **portfolio** under techwithamair. Skip GitHub’s starter files. Keep your existing profile README repository separate. If that name is taken, choose a new one and change the remote below.

```sh
git init -b main
git add .
git status
# Confirm the workflow is included and no secrets are staged.
git commit -m "Add portfolio and engineering notes"
git remote add origin https://github.com/techwithamair/portfolio.git
git push -u origin main
```

## Enable publishing

5. Before committing, check that git status lists .github/workflows/pages.yml and excludes .env, dist and node_modules. Sign in to GitHub when Git prompts you.
6. In the repository open **Settings → Pages → Build and deployment → Source → GitHub Actions**. If the first push ran before Pages was enabled, open Actions → Verify and deploy portfolio → Run workflow → main.
7. Wait for build and deploy to pass. Open the URL in the deploy job. The usual address is https://techwithamair.github.io/portfolio/ unless a domain setting changes it. Test a direct article URL in a private window and refresh it.

**Which ZIP?** Use the source ZIP for GitHub. Uploading a ZIP as one file cannot start the workflow. Amair-Static-Root.zip contains compiled files for hosting directly at https://shaikamairahmed.com/ only. Keep that copy for a root-domain host.

---

# 05 / Edit the homepage

## Fast path through GitHub

Open the source file, choose the pencil icon, edit and preview the diff. Commit to a new branch and open a pull request. Wait for the build, then merge. A merge to main publishes automatically. The GitHub Markdown preview shows text only. Use npm run dev for the actual design.

## Content controls

| Change | Where and how |
|---|---|
| Intro and biography | In src/data/profile.json edit intro, about and interests. These are ordinary strings. Use double quotes and no trailing comma. |
| Links and contact | Set github and linkedin to full URLs and email to the public address. Set source to the public repository URL to reveal the footer source link. |
| Name and headline | Update name in profile.json. In src/pages/index.astro edit the styled h1 and role. Update the title in Layout.astro and the feed title in src/pages/rss.xml.ts. Search the source for the old name. |
| Personal statement | Find philosophy in index.astro. Keep em around the phrases you want emphasized. |
| Header and footer | Edit links in Layout.astro. A section link needs a matching section ID in index.astro. Check the desktop links and mobile drawer. |
| Portrait and preview | Replace public/images/amair.webp with a square portrait and amair.jpg with the social image. Keep the filenames and update alternative text if the subject changes. |
| Résumé and icon | Replace public/resume.pdf and public/favicon.svg. Check both résumé links. The PDF is independent of the site data. |
| Interests | Edit the three title and description pairs near class="interests" in index.astro. Replace public/images/interests.webp with three stacked scenes in one 1024 × 1536 image. Each band is 1024 × 512. |
| Appearance | Change theme variables in src/style.css. Use exhibition.css for work cards. Adjust the mobile media rules only after checking the desktop layout. |

**Adding a fourth interest** · Supply a separate image for that entry or update both the image strip and position calculation. The original positions are top, middle and bottom. Check image cropping, keyboard focus and mobile scrolling.

---

# 06 / Add a project in one file

1. Copy templates/project.md into src/content/projects/. Rename the copy, for example example-api.md. On GitHub you can copy the template text, choose Add file → Create new file and enter the full destination path.
2. Edit the block between the two lines of three hyphens. The example below is illustrative. Replace the URL, labels and claims with your own.

```yaml
---
title: "Example API"
description: "Validate a request before storing it."
category: "Backend Engineering"
tags: [Python, FastAPI, PostgreSQL]
repo: https://github.com/techwithamair/example-api
projectType: independent
order: 3
status: "In progress"
draft: true
architecture:
  - label: "Validation"
    detail: "The request schema checks required fields."
  - label: "Storage"
    detail: "The database saves the validated record."
---
```

| projectType value | Placement |
|---|---|
| independent | Independently Built, for work developed without AI assistance |
| ai-assisted | AI-Assisted Projects, for work developed with AI tools |
| open-source | Open Source Contributions, for contributions to community projects |
| Omit the line | Neutral project gallery. Both existing entries start here. |

3. Choose one group. For a community contribution you can link repo directly to the pull request. The category describes the technical area. The projectType controls placement. Using an AI API inside a product does not establish how its code was written.
4. Write the five sections below the metadata. Remove any sample content. Set draft to false to see the entry locally. Run the build and open the homepage plus /projects/example-api/. Check the group link, architecture and repository before merging.
5. Lower order values come first. Ties use the filename. Set a project back to draft to withdraw its page. Update any links to it first.

---

# 07 / Project gallery and media

## How the short and long views stay in sync

Use five Markdown headings beginning with ## followed by a space. The template gives you **The Problem**, **Architecture**, **Engineering Decisions**, **Challenges & Solutions** and **Results & Limitations**. Put a short plain-language paragraph immediately below each heading. Add deeper explanations, code and diagrams below that.

With no highlights field, the gallery extracts these opening paragraphs and shortens long ones to about 300 characters. If no sections qualify, it shows the description. The Project Description button opens the full Markdown body.

**Editing the two existing projects** · Their highlights are explicitly written in the metadata to preserve the approved short version. Update both the short detail and long body when facts change. Remove the highlights line to switch to automatic excerpts. Custom highlights use this shape, repeated for each summary.

```yaml
highlights:
  - label: "The Problem"
    detail: "One sentence about the user's problem."
  - label: "Architecture"
    detail: "One sentence about the request path."
```

## Optional enhancements

- Without art, the build creates a cover. Without screenshots, the screenshot view disappears. Without architecture, the steps reuse the highlights.
- For a custom image, save it in public/images/ using a lowercase filename without spaces. Add only the relative filename in the metadata. Keep letter case exact. The build rejects a missing referenced image.
- For several screenshots, repeat the file and alt pairs with matching indentation. Remove secrets, user data and tokens from screenshots. Check narrow screens and open the enlarged file.
- Supply demo only if a working public URL exists. Omit unused fields entirely.

```yaml
art: example-api.webp
demo: https://example.org/
screenshots:
  - file: example-screen.webp
    alt: "Validation feedback below an incomplete request"
  - file: example-result.webp
    alt: "Successful response with the new record ID"
```

**Interaction check** · Try the numbered directory, both arrow keys inside the gallery, phone swipes, each architecture step and the technical summaries. One-item galleries disable the previous and next arrows.

---

# 08 / Write and publish a blog post

Copy templates/blog.md to src/content/blog/request-validation.md. For a browser-only edit, paste the template into the new file on GitHub. Replace the sample text, then set draft to false when ready.

```markdown
---
title: "What happens when validation fails?"
description: "Tracing an invalid request through an API."
category: "Backend Engineering"
tags: [Python, FastAPI, Validation]
date: 2026-12-19
featured: false
draft: true
---

## The question

Describe a concrete input and the result you expected.

## The investigation

Show the smallest example that reproduces it.

## What changed

Explain the fix and how you checked it.
```

## Publishing rules

- Use one category and a list of tags. Match existing spelling and capitalization to avoid duplicate options. Avoid the vertical bar in tags. The selectors are generated from published posts. Removing the last use removes the option.
- Add **project: gitgauge** to the metadata to reuse that cover and link the project. Use the filename without its extension. Omit project for the notes illustration.
- Use a calendar date in YYYY-MM-DD format. Add updated with the revision date after substantive edits. The original date drives sorting. Featured adds a badge. The three most recent posts appear on the homepage.
- The archive shows six results at a time and a year list. Reading time uses about 210 words per minute. Matching tags drive related reading.
- A draft is omitted from the website. Anyone who can read the repository can still read its source. Use a private local file for confidential work.

**Verify** · Build and preview. Visit /blog/, choose the category and tag together, then search for a word that appears only inside the article. Open the post, try its outline and inspect /rss.xml. Check the linked project and the homepage.

---

# 09 / Code, diagrams and publishing tools

## Code and article navigation

For a code sample, use three backticks followed by the language name. Close the block with three more backticks. The reader highlights the code and inserts an icon-only copy button. The browser may require HTTPS or localhost for clipboard access.

~~~~markdown
```python
def total(items):
    return sum(items)
```
~~~~

Use second-level headings for entries in the reader’s outline. Check that each jumps to the right paragraph. The share control uses browser capabilities. Try it on a phone and on desktop. Reader controls live in src/components/Story.astro.

## Math and diagrams

Inline math uses single dollar signs, for example `$x^2$`. For a standalone formula, surround the formula with double dollar signs on separate lines. KaTeX handles rendering. Use the existing project pages as references for diagrams. Paste this block into a Markdown body with blank lines around it.

```html
<div class="mermaid">
flowchart LR
  A[Request] --> B[Validation]
  B --> C[Storage]
</div>
```

Mermaid loads when a diagram is present. Verify labels and contrast after a theme change. Prefer .md for normal writing. Use .mdx for trusted content requiring components. Review imports before merging because MDX can run code during the build.

## Search, feeds and social previews

- Edit src/pages/blog/index.astro for the search field, filters, archive and result count. Changing the six-result limit requires updating both slicing and navigation calculations.
- Full-text search comes from the production build. During development, a missing index triggers a card-text fallback. Use npm run build and npm run preview to test body text.
- RSS lets readers subscribe to new article links through a feed reader. Share the site address followed by rss.xml. Edit src/pages/rss.xml.ts for its title and description.
- Layout.astro sets titles, descriptions, canonical addresses and social cards. src/pages/robots.txt.ts points crawlers at the sitemap. The sitemap is generated by Astro. Rebuild after changing domains.

---

# 10 / Skills and career updates

## Skills

Open src/data/skills.json. Each group contains pairs of a skill name and a numeric level. Add a comma between pairs. Use the numbers without quotes. A small valid example follows. Merge changes into the real file to keep the other groups.

```json
{
  "Backend Development & APIs": [
    ["FastAPI", 0],
    ["Pydantic", 0],
    ["OpenAPI", 1]
  ],
  "Delivery": [
    ["Docker", 2]
  ]
}
```

| Value | Level | Suggested review question |
|---|---|---|
| 0 | Proficient | Can I build, explain and debug this independently? |
| 1 | Intermediate | Can I use this in a project with occasional help? |
| 2 | Learning | Am I still working through guided examples? |

The first three groups follow the order in the JSON file. Reorder entire groups to change the initial list. Filtering searches all groups. The starting totals are 25, 28 and 4. If you change the totals, update the expected values in scripts/verify.py before running the release-specific browser checks.

## Experience, certification and education

- **src/data/experience.json** holds a list of roles. Duplicate a complete object and put the newest first. Edit title, organization, location, dates, details and tools. Each details string becomes a bullet. Replace Present with an end date to remove the Current marker.
- **src/data/certifications.json** holds a list of credentials. Edit name, issuer, code and status. After earning a credential, enter the issue and expiration labels in issued and expires. Set url to a public verification page to reveal the Verify link. Leave unknown fields as empty strings.
- **src/data/education.json** holds one school, degree, dates and location. Update expected graduation when it changes. Multiple schools require changing the object into a list and looping over it in index.astro.
- Refresh public/resume.pdf separately. Review phone numbers, email, dates and claims before making a PDF public.

---

# 11 / Contact, analytics and domain

## Contact options

The public address comes from src/data/profile.json. With formEndpoint empty, the visitor fills out a form, opens an email draft and chooses whether to send it. An email app must be configured. The visible address is the fallback.

For direct delivery, create a public HTTPS endpoint with a form provider. Configure the allowed site origin, recipient, spam protection and server-side limits. Paste the endpoint URL into formEndpoint. The handler in index.astro sends a POST with FormData and requests JSON. The service must permit browser requests and return a successful HTTP status on acceptance.

The form requires name, email, subject and message. Maximum lengths are 80, 200, 100 and 1,500 characters. The hidden _gotcha field should remain empty. With a configured endpoint, submit a harmless test to your own inbox and verify delivery and error handling. Keep secret credentials on a server.

## Optional analytics

In GitHub open Settings → Secrets and variables → Actions → Variables. Add PUBLIC_UMAMI_SRC for your provider’s script URL and PUBLIC_UMAMI_ID for the site ID. Run the workflow again. Both values are public. Check a page view in the provider dashboard. Remove the variables and rebuild to disable tracking. Review any disclosure obligations before enabling it.

## Optional custom domain

1. Verify the staging site first. Record the existing host, DNS records and domain configuration. Keep working email records intact. Verify domain ownership through GitHub before cutover.
2. When ready, set the custom domain in repository Settings → Pages. Use the current GitHub guidance below to configure the appropriate DNS records for your domain. A domain already assigned to another site needs a planned transfer.
3. Once the domain resolves and its certificate is available, enable HTTPS and rerun the workflow. Inspect the canonical URL, RSS links, social image and sitemap. Confirm both the chosen address and any redirect.

**Official GitHub references**

- [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Managing a custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

---

# 12 / Maintenance and recovery

## A repeatable change

From your existing local repository, start on main with a clean working tree. Change the branch name for every update. Edit files between the checkout and build commands.

```sh
git switch main
git pull --ff-only
git switch -c add-validation-post
npm ci
npm run dev
# Stop the local server with Ctrl+C after editing.
npm run build
npm run preview
# Stop preview after checking the changed pages.
git add src/content/blog/request-validation.md
git diff --cached
git commit -m "Publish request validation article"
git push -u origin add-validation-post
```

Add any new images or other changed files to the same commit. On GitHub open a pull request, check the build, merge and check the deployment. A pull request builds the source without publishing a preview URL. Use a local preview for visual review.

## Troubleshooting

| Symptom | Action |
|---|---|
| Build fails | Open Actions → failed run → build. Read the first error. Check JSON commas, YAML spacing, dates, URL format and image filename case. |
| No workflow appears | Verify .github/workflows/pages.yml is at the repository root and Actions is enabled. Confirm the branch is main. |
| CSS or images missing | Check Pages settings and the configured base URL. Use path() from src/lib.ts for internal links. Rebuild after changing the domain. |
| Project absent or in the neutral gallery | Check draft, projectType spelling and the file location. Remove the leading # from any template field you want to activate. |
| Blog post absent | Check draft and the archive filters. Clear search and check later pages. Run a fresh build for search changes. |
| Same old page | Compare the deployed commit with main. Wait for the publish job, then refresh in a private tab. |

**Rollback** · Use Revert on the merged pull request, merge the reversal and watch Actions. For a single ordinary commit use git revert followed by its commit ID on a clean updated branch, then push that branch for review. For dependency updates, commit package.json and package-lock.json together and repeat the browser checks.
