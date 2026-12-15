# First 50
### A human-led hiring toolkit for the first 50 team members.

First 50 is a working portfolio prototype inspired by the challenges of growing a developer infrastructure startup. Its fictional company, Meridian Labs, starts with 12 employees and three planned hiring roles. Instead of introducing complex enterprise HR software, the tool makes the next action clear and helps a founder or first operations hire standardize the experience.

## Live demo
Once published on GitHub Pages, add the repository's website URL here. No API key or account is required for the demo.

## What works
- **Overview:** headcount progress, active candidates, interview and offer counts, and due follow-ups.
- **Pipeline:** create roles and candidates, manually change stages, edit or remove records, search/filter and export a CSV of the filtered view.
- **Interview kits:** role-based questions, consistent interview structure, work sample and a human-completed evidence scorecard.
- **Onboarding plans:** role-related 30/60/90-day milestones, owners and check-ins.
- **Candidate communications:** editable outreach, interview invitation, status, offer follow-up and closure messages.
- **AI-assisted drafting:** downloadable/copyable prompts with role details, placeholders and guardrails; optional local OpenAI integration for drafting.
- **Persistence:** browser-local demo records and draft text survive a reload. Reset restores the sample records.

All sample records are fictional. This is not an applicant tracking system for real personal data.

## Run locally
Requires Python 3.10+ or another static web server. No dependencies are needed for templates.

```bash
python3 server.py
```

Open http://127.0.0.1:8000. The Python server is optional; for template-only mode use `python3 -m http.server 8000 --bind 127.0.0.1`.

You can also open the separately supplied standalone HTML demo. The project source uses ES modules, so serving the repository over HTTP is recommended instead of double-clicking index.html.

## Optional OpenAI drafting
The default mode uses deterministic templates; it is not secretly calling a language model. The AI prompt can be copied into an assistant you already use. Alternatively, configure the local server with your own API key and a model enabled on your API account:

```bash
export OPENAI_API_KEY="your API key"
export OPENAI_MODEL="your enabled model ID"
python3 server.py
```

Use a terminal session you control. Keep the key out of GitHub, screenshots and browser code. The server reads environment variables only, not .env files. The local web interface shows **Refine with AI** if both environment variables are set. Clicking it asks for confirmation before sending the role details, template and additional instructions. Names from the candidate selector are not included in the prompt. Do not put personal or confidential details into role fields or instructions. Outputs must be checked by a person; no emails are sent and no hiring decisions are automated. API usage may incur costs.

The server binds only to localhost and serves an explicit list of public frontend files. It is intentionally not production-ready. API implementation is based on the [OpenAI Responses API text generation guide](https://developers.openai.com/api/docs/guides/text). This integration was checked against the documented request/response shape and unit-tested for response extraction, but has not made a live API request.

## Architecture

| Component | Purpose |
|---|---|
| index.html / styles.css | Responsive dashboard and accessible form controls |
| app.js | Navigation, UI state, role & candidate CRUD, editable drafts, export |
| core.js | Fictional data, pure metric/filter/export functions, template and prompt generators |
| server.py | Optional same-origin localhost Responses API proxy; API key stays server-side |
| tests/ | Core regression tests, proxy response extraction tests, optional browser smoke script |
| .github/workflows/test.yml | CI configuration to run tests on pushes or pull requests |

A static architecture is deliberately chosen: no dependencies, no database service, fast setup, and easy deployment to GitHub Pages. Browser storage is scoped to the browser and origin, not shared between team members. The local AI proxy cannot run on GitHub Pages. A hosted demo therefore uses template/prompt mode.

## Test

Requires Node.js 18+ and Python 3.10+.

```bash
npm test
python3 -m unittest discover -s tests -p 'test_*.py'
```

Optional browser smoke test (requires Playwright and its Chromium browser, and a running localhost server):
```bash
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser_smoke.py
```

The unit tests pass locally; browser automation could not run in the build environment because Chromium's binary was missing. Manual visual and browser workflow verification remain recommended before sharing.

## Product decisions
- **Prioritize actionability:** a candidate record needs a stage, owner, next step and follow-up date—not a long profile.
- **Consistency before sophistication:** same questions and evidence anchors for a role; the interviewer completes the scorecard.
- **Treat candidates respectfully:** keep status updates timely and communication editable.
- **Separate drafting from deciding:** AI drafts materials and improves workflows, but never ranks candidates or recommends who should be hired.
- **Use fake data:** minimize privacy risk and make the public demo reproducible.

## Roadmap
1. Validate the hiring workflow with two or three startup operators; measure time to first useful draft and overdue follow-ups.
2. Add role close/reopen and headcount planning, interview debrief and onboarding checklists.
3. Add opt-in shared storage, authentication, audit history, access controls, retention, and secure deployment before considering real records.
4. Add integration with calendar and ATS tools only after validating the underlying workflow.

## About this project
Built as an AI-assisted exploration of how an experienced startup operator can use software and AI to turn repetitive hiring work into clear, human-centered systems. The code is intentionally transparent and small enough to walk through in an interview. AI-assisted development and template/AI boundaries are documented in [Product notes](docs/product-notes.md). No production use or hiring outcomes are claimed.
