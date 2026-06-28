---
name: Photo Upload Pattern
description: How profile photo upload works end-to-end
---

## Backend
- Route: POST /api/users/me/photo (requireAuth + multer middleware)
- Files saved to: artifacts/api-server/uploads/ (created on startup if missing)
- Served as static at: /api/uploads/* (configured in app.ts)
- Multer limits: 5MB max, image/* mimetype only
- photoUrl format stored in DB: /api/uploads/{timestamp}-{random}.{ext}

## Frontend (Step7Photo.tsx)
- react-easy-crop for circular crop UI
- getCroppedImg() uses HTML5 Canvas to produce a JPEG blob
- Upload via custom fetch (not codegen hook) with FormData
- Token from localStorage.getItem("jm_token")

**Why:** Multipart upload not well-supported by Orval codegen; custom fetch is simpler and more flexible.
