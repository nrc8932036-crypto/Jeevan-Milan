---
name: Registration Wizard Architecture
description: How the 7-step registration wizard works and key design decisions
---

## Flow
- Step 1: Account (email, password, phone, gender) → POST /auth/register → JWT login → proceed
- Steps 2-7: PATCH /users/me with step data + registrationStep field
- Step 7 completes with isProfileComplete: true

## Draft Saving
- localStorage key: `jm_registration_draft` (WizardDraft shape)
- Also saved to API via PATCH /users/me on "Save Draft" click
- On mount: loads draft + checks user.registrationStep to resume

## Files
- Wizard page: artifacts/jeevan-milan/src/pages/auth/RegisterWizard.tsx
- Step components: artifacts/jeevan-milan/src/components/registration/Step{1-7}*.tsx
- ProgressBar: artifacts/jeevan-milan/src/components/registration/ProgressBar.tsx

**Why:** Step-by-step PATCH avoids losing data if user abandons mid-flow; localStorage provides offline draft fallback.
