# Security Specification — Jimskay Academic Hub

## 1. Core Data Invariants
1. **Strict RBAC Lookup**: Roles (`admin`, `lecturer`, `student`) are never trusted from client-written profile fields alone. Elevated access is checked against `/admins/{uid}`, `/lecturers/{uid}`, or the verified bootstrapped admin email (`email == 'jimohjamihu6@gmail.com' && email_verified == true`).
2. **PII Isolation**: `/users/{userId}` holds email and academic profile data and is readable only by the document owner or an admin. Public discussion posts store only `authorName` and `authorRole`, never email addresses.
3. **Immutable Ownership & Timestamps**: Owner/author UIDs cannot be altered on update. `createdAt` and `updatedAt` must match `request.time`.
4. **Content Publication Gate**: Unverified or draft questions and topics are readable only by lecturers and admins; students can only list `status == 'published'` items.
5. **Document ID Hardening**: All single-document operations validate `id` matches `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
6. **Past-Paper Separation**: Authentic past examination records live in `/pastPapers`, strictly distinct from original practice questions in `/questions`.
7. **Project-File Storage Boundary**: Uploaded lecture slides and documents are stored on disk inside `/public/uploads/` via Express `multer` (not Firebase Storage) with strict MIME/extension allowlists, 20 MB caps, sanitized filenames, and resolved path-prefix confinement checks.
8. **Server-Authoritative Examinations**: CBT exam timing, answer autosave, duplicate submission prevention, and official scoring execute inside `/api/exams/*` on the Express server.

## 2. The Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Self-Assigned Admin Role**: Student creates `/users/{uid}` with `role: "admin"`.
2. **Role Escalation Update**: Student updates `/users/{uid}` changing `role` from `"student"` to `"lecturer"`.
3. **Unverified Admin Email Spoof**: User with `email: "jimohjamihu6@gmail.com"` and `email_verified: false` writes to `/platformSettings/global`.
4. **Cross-User PII Read**: Authenticated student A calls `get` on `/users/{studentBUid}`.
5. **Blanket User List Scrape**: Student calls `list` on `/users`.
6. **Ghost Field Shadow Update**: User updates `/users/{uid}` injecting `{ isVerified: true, credits: 9999 }`.
7. **Draft Question Leak**: Student lists `/questions` where `status == 'draft'`.
8. **Client-Forged Timestamp**: User creates `/discussions/{id}` with `createdAt` set to a past year instead of `request.time`.
9. **ID Poisoning**: Attacker writes `/flashcards/{1500-char-invalid-id}` containing slashes or spaces.
10. **Exam Attempt Tampering**: Student updates an already-submitted `/examAttempts/{id}` changing `percentage` to `100`.
11. **Unauthorized Course Creation**: Student attempts to create `/courses/MTH999`.
12. **Audit Log Forgery/Deletion**: Non-admin reads, creates, or deletes `/auditLogs/{id}`.
