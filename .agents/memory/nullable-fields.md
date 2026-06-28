---
name: Nullable UserProfile fields
description: Fields that changed from required to nullable after registration wizard refactor
---

## DB Schema
- firstName: text("first_name").notNull().default("") — allows Step 1 to skip it
- lastName: text("last_name").notNull().default("")

## OpenAPI / Generated Types
- UserProfile: firstName and lastName typed as string | null
- When passing to HTML attributes (alt, title) that expect string | undefined, use: `field ?? undefined`
- When displaying, safe to use: `{user.firstName} {user.lastName}` (renders empty string if null)

**Why:** Registration wizard collects firstName/lastName in Step 2, not Step 1. Account is created at Step 1 with defaults.
