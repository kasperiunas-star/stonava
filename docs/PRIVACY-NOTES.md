# Privacy page — facts behind each statement and points for owner/legal review

Page: `/privatumas/`, `/en/privacy/`, `/ru/privacy/` (text in `src/i18n/privacy.ts`). Not legal advice.

| Statement | Basis in the implementation | Review |
|---|---|---|
| Controller UAB STONAVA, code, VAT, e-mail, phone | `src/config/site.ts` (verified, docs/COMPANY-INFORMATION.md) | **Owner:** add the registered address? (GDPR Art. 13 requires identity and contact details; the address is not published on the site today) |
| Data collected by the form | `src/sections/Contact.tsx`, `deploy/inquiry/handler.php` | — |
| Legal basis Art. 6(1)(b) — steps before a contract at the person's request | purpose = answering enquiries | **Legal confirmation recommended** |
| Content not stored on the web server; sent by e-mail | handler sends via SMTP, stores only rate-limit hash (24 h), idempotency key (15 min), log lines without personal data | — |
| Logs deleted after 6 months | `inq_log()` retention | — |
| Retention of enquiry e-mails "as long as needed …" | no concrete period defined by the company | **Owner:** set a concrete period (e.g. 12 months after the last contact if no contract) |
| Processors: Hostinger, e-mail provider | hosting = Hostinger; mail = Interneto Vizija today, Hostinger after migration | **Owner:** data processing terms of both providers accepted in the accounts (standard ToS) |
| No cookies, analytics, trackers; fonts/images self-hosted | verified: no third-party requests in Lighthouse/network checks | keep true when adding anything |
| localStorage: time of last visit only (intro at most once per 24 h) | `stonava-last-visit` written by the gate in index.html and by main.tsx; no identifier, not sent to the server | — (strictly functional; no consent banner needed in our assessment — owner/legal may confirm) |
| Hosting access logs under provider rules | Hostinger standard logs, retention not set by us | **Owner/hosting:** optional — check retention in hPanel |
| Rights + complaint to VDAI | GDPR Art. 15–21, 77 | — |
