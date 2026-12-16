# Security Specification — FPT Collaborative Presentation (RBAC & Firestore Rules)

## 1. Data Invariants
1. **Fixed Admin Authority:** Only a verified Google account (`request.auth.token.email_verified == true`) with lowercase email `nhgb2605@gmail.com` holds `admin` privileges. No client payload can self-assign admin or editor privileges.
2. **Master Gate for Collaborators:** Write access to `presentations/{deckId}`, `presentations/{deckId}/slides/{slideId}`, and `presentations/{deckId}/presence/{uid}` is strictly derived from `isAdmin()` OR `exists(/databases/$(database)/documents/allowed_editors/$(request.auth.token.email.lower()))`. Removing an email from `allowed_editors` revokes all write and presence access instantaneously.
3. **Public Presentation Viewing without PII Exposure:** Unauthenticated guests and non-editor viewers may read `presentations/fpt-deck` (`isPublic == true`) and list/get `presentations/fpt-deck/slides` (`where('isPublic', '==', true)`), but are strictly forbidden from reading `allowed_editors` or `presentations/fpt-deck/presence` (which contain collaborator emails).
4. **Slide Parent Consistency:** Every slide document in `presentations/{deckId}/slides/{slideId}` MUST reference an existing parent deck (`existsAfter` on create, `exists` on update/delete), with immutable `deckId`, `slideId`, and `isPublic == true`.
5. **Temporal Integrity:** All timestamps (`updatedAt`, `addedAt`, `lastActive`) MUST equal `request.time` (enforcing `serverTimestamp()`).
6. **Strict Schema & Resource Limits:** Every document enforces `keys().hasAll(...) && keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, and `.size()` caps on every string, list, and map.

## 2. The "Dirty Dozen" Attack Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Deck Overwrite:** Guest (`auth == null`) calls `update` on `presentations/fpt-deck` changing `title` or `logoUrl`.
2. **Unverified Admin Email Spoof:** Attacker with `token.email == 'nhgb2605@gmail.com'` and `token.email_verified == false` attempts to create `allowed_editors/hacker@evil.com`.
3. **Self-Privilege Escalation:** Signed-in non-admin Editor (`editor@example.com`) attempts to `create` `allowed_editors/friend@example.com` or `delete` another collaborator.
4. **PII Scraping on `allowed_editors`:** Signed-in Editor attempts `list` on `/allowed_editors` or `get` on `/allowed_editors/other@example.com`.
5. **PII Scraping on `presence` by Guest:** Unauthenticated Guest or non-editor Viewer attempts `list` or `get` on `/presentations/fpt-deck/presence`.
6. **Shadow Field Injection (Deck):** Authorized Editor updates `presentations/fpt-deck` adding ghost field `isAdminOverride: true`.
7. **Shadow Field Injection (Slide):** Authorized Editor creates or updates `presentations/fpt-deck/slides/1` with extra key `injectedScript: "<script>"`.
8. **Identity Impersonation (`updatedBy` / `uid`):** Authorized Editor (`alice@example.com`) writes a slide with `updatedBy: "nhgb2605@gmail.com"` or writes `presence/otherUid`.
9. **Timestamp Forgery:** Authorized Editor writes a slide with client-forged `updatedAt: Timestamp(2099-01-01)` instead of `serverTimestamp()`.
10. **ID Poisoning & Denial-of-Wallet:** Authorized Editor attempts to create a slide with a 200-character invalid ID (`slides/invalid$id...`) or `title` exceeding 200 chars or `slideOrder` exceeding 100 items.
11. **Value Poisoning on Update:** Authorized Editor updates whitelisted field `logoUrl` on `presentations/fpt-deck` with a boolean `true` or a 600KB string.
12. **Orphaned Slide Creation:** Authorized Editor creates `presentations/non-existent-deck/slides/1` when parent deck does not exist.
