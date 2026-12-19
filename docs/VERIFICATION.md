# 13 / Release verification

**Local test scope · December 19, 2026**  
Version 3.3 includes two public project descriptions and no published posts. Blog links return when a post is published.

| Check | Scope |
|---|---|
| Builds | Domain root and /portfolio/ repository prefix. Check internal links and expected files. |
| Responsive layout | Five HTML files including the direct archive URL and 404. Check 320, 390, 768, 1024 and 1440 CSS pixels for horizontal overflow. |
| Projects | Verify three group headings, project navigation, architecture steps, five summaries and project detail links. |
| Publishing | Verify no article items in RSS, no sample article routes, no blog navigation and no Live demo buttons. |
| Skills | Confirm 25 proficient, 28 intermediate and 4 learning entries. |
| Contact and identity | Manually review the public address, employment details and résumé before launch. |

## Repeat the checks

Run npm run build first. For the optional browser checks install Python and use these commands at the project root. The script expects the supplied entries and level counts. Change its assertions after adding your first post or changing the projects.

```sh
python -m pip install playwright
python -m playwright install chromium
python scripts/verify.py
```

For a local subpath check set `$env:SITE_URL="https://techwithamair.github.io/portfolio/"` in PowerShell, rebuild and run `python scripts/verify.py portfolio`. Remove the override with `Remove-Item Env:SITE_URL` before building for the root.

**Still to verify after launch** · Live Actions permissions, DNS, HTTPS, external links, real-device touch and assistive technology, clipboard and share permissions, mail delivery and optional analytics. No live deployment or external form submission was performed.
