# Vespera

Vespera is an anonymous-confession and private-message PWA starter built with React, TypeScript, Firebase Authentication, Firestore, and Cloud Functions.

## Included
- Email/password sign-up and sign-in
- Public confession feed with pending moderation state
- Anonymous inbox links and server-validated message submission
- Reactions, reporting, saved confessions, and user profile basics
- Admin moderation page (requires a trusted Firebase custom claim)
- Firestore rules, Cloud Functions, PWA manifest/service worker
- Violet/rose visual system with dark-first styling

## Setup
1. Create a Firebase project and enable **Email/Password** Authentication.
2. Create a Firestore database.
3. Copy `.env.example` to `.env` and fill in your Firebase web app config.
4. Install dependencies: `npm install`
5. Run locally: `npm run dev`
6. Deploy rules/functions/hosting: install Firebase CLI, run `firebase login`, `firebase use --add`, then `firebase deploy`.

## Admin access
Do not make a user an admin by editing a client-readable Firestore field. Assign a Firebase custom claim from a trusted Admin SDK environment, for example:
`admin.auth().setCustomUserClaims(uid, { admin: true })`.
Then ask the user to sign out and back in. The Admin page and privileged Firestore rules check this claim.

## Important production checklist
- Configure Firebase App Check and abuse monitoring.
- Configure billing/quotas and alerting.
- Add your own privacy policy, community guidelines, support contact, and age-appropriate moderation workflow.
- Review moderation keywords and escalation procedures with human moderators. Automated text checks are only a first filter.
- Add custom app icons in `public/icons/` (the starter includes simple SVG placeholders).
- Test all rules using the Firebase Emulator Suite before launch.
- Consider a retention policy and a process for responding to reports and urgent safety concerns.

This is a starter implementation, not a guarantee of production security. The server-side message function and restrictive rules are intentional; do not replace them with direct client writes.
