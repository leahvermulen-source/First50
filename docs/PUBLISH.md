# Publish First 50 on GitHub

## Easiest route on a Mac: GitHub Desktop
1. Unzip the First 50 ZIP into a normal folder. The folder containing index.html is the repository root.
2. Sign in to GitHub Desktop and choose File → Add Local Repository. If the folder is not a repository yet, choose the option to create a repository in that folder (or use File → New Repository and copy the contents into it).
3. Review the files. Do not add API keys, real candidate data, or .env.
4. Commit the files with a message like "Initial First 50 hiring toolkit prototype."
5. Publish repository as "first-50". Start private if you want to review first. To share a public portfolio demo, make the repository public only when ready.

## Public demo via GitHub Pages
For a public repository:
1. Open the repository in GitHub. Go to Settings → Pages.
2. Under Build and deployment, choose Deploy from a branch.
3. Select main and / (root), then Save.
4. When deployment finishes, use the URL shown by GitHub Pages. Update README's Live demo section with that actual URL.
GitHub Pages serves the template-only frontend; the optional API proxy is a local-only feature.

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Sharing the work
Before sending the founders a link, personally verify that the dashboard, filters, edits, drafts and reset behave correctly and that no real candidate information is present.

Suggested application note:
"Your description of the role inspired me to explore a practical challenge facing an early-stage founder: building repeatable hiring processes without unnecessary overhead. With AI-assisted development, I built First 50, a small hiring toolkit that combines candidate tracking, interview frameworks, onboarding plans and editable communications. It is a prototype built with fictional data, not a production ATS, but it reflects how I approach ambiguous problems: identify a need, build a solution, test it and iterate."
