# Product notes & interview walkthrough

## Problem hypothesis
First-time operations hires are often expected to handle everything at once. A small hiring toolkit can make commitments visible and reduce the time needed to draft consistent, job-related hiring materials. This is a hypothesis, not a validated customer claim.

## Intended users
A founding team, a first operations hire, or a hiring manager in a small development infrastructure company.

## A 90-second demo
1. Open the overview. Explain the fictional 12-person baseline and one recorded hire. Point out follow-ups due today or overdue.
2. Go to the pipeline, filter to Platform Engineer, add a fictional candidate or change a stage. Explain that humans set every candidate stage.
3. Open Interview kits, select Platform Engineer, and generate a role-specific framework. Point out consistent questions and the blank human scorecard.
4. Open Onboarding, generate a 30/60/90 plan, then open Communications and draft an interview invitation.
5. Show Copy AI prompt. The prompt omits the selected candidate's name; role context must still be non-sensitive. Explain why templates are the default and why AI is optional.

## Validation
- Automated regression tests cover counts, stage changes, filter combinations, CSV escaping and formula protection, all draft types, prompt privacy, and API text extraction.
- All unit tests passed in the build workspace.
- The browser smoke test is included but has not completed: Chromium's executable was unavailable in the workspace. Verify locally before sharing.
- No API request was sent; live behavior requires an enabled model, API account and network access.
- No real applicant information was used.

## Decisions to discuss
The user experience starts from the operator's next action, not AI for its own sake. The first product question is whether a small, structured workflow saves time or prevents missed follow-ups. Browser persistence makes the demo frictionless; it is not a replacement for a shared system. An actual company requires privacy, security, administrative control and review by appropriate specialists before using real applicants' information.

## Suggested interview language (adapt to your own experience)
"I built First 50 as an AI-assisted product prototype to explore a problem I recognize in early-stage organizations: how to create repeatable hiring processes without slowing down founders. I selected the use cases and would test the workflow with operators before extending it. I used AI to help implement the prototype, and I can explain the architecture, tests and limitations. I kept candidate decisions human-led and made AI-generated content reviewable."

Be precise about who did what: this prototype was implemented with ChatGPT/Codex assistance; do not claim unaided software engineering or user validation. Review the code and actually run the demo before sharing your own statements about testing or learning.
