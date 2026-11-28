# E-mail — current state and planned migration

**Not migrated.** E-mail stays at Interneto Vizija (IV) until a separate owner-approved operation (planned for the
weekend after 2026-11-27).

## Current e-mail (IV), verified 2026-11-27
| Item | Value |
|---|---|
| IV plan | "Svetainei" (hosting + e-mail), server **Anona**, IP 79.98.24.85, **paid until 2026-12-17** |
| MX | `10 anona.serveriai.lt.`, `20 mx-backup.serveriai.lt.` |
| SPF | `@ TXT "v=spf1 a mx ptr redirect=spf.serveriai.lt"` (redirect covers IV ranges incl. 79.98.24.0/21) |
| DKIM | `x._domainkey` TXT (IV key, selector `x`), `_domainkey TXT "o=~;"` |
| DMARC | none |
| Client host names | `mail`, `webmail`, `smtp`, `imap`, `pop`, `autodiscover`, `autoconfig` … all resolve through the wildcard `* A 79.98.24.85` (IV) |
| Public address on the website | `info@stonava.lt` |

## Why the website switch does not touch e-mail
- MX points to `anona.serveriai.lt` (a host name of IV), not to `stonava.lt`, so moving `@` to Hostinger does not
  move mail delivery.
- The wildcard `*` still points to IV, so `mail.stonava.lt`/`webmail.stonava.lt` keep working for mail clients.
- SPF: the `redirect=spf.serveriai.lt` authorises IV's sending servers independently of `@`; the `a` mechanism now
  additionally authorises 92.112.182.80 (harmless, Hostinger does not send stonava.lt mail).
- DKIM/`_domainkey` unchanged.

**Caution found during the deployment:** IV's zone editor pre-fills `@ MX 10 stonava.lt.` and a different SPF —
saving those defaults would have sent mail to the Hostinger web server. The saved zone uses the live values above.
Any future zone edit must re-check MX/SPF/DKIM against `backups/dns/` (Git-ignored).

## Weekend migration — checklist (owner approval needed for each switch)
1. IV DirectAdmin: list mailboxes, aliases, forwarders, sizes (Hostinger free plan: 1 GB per mailbox).
2. Hostinger: hPanel → El. paštas for stonava.lt; verify the domain with the ownership TXT (IV zone).
3. Create mailboxes (owner sets passwords), import via hPanel IMAP import from `anona.serveriai.lt:993`.
4. One IV zone save: MX → `mx1.hostinger.com` (5) / `mx2.hostinger.com` (10); one SPF
   `v=spf1 include:_spf.mail.hostinger.com ~all`; Hostinger DKIM CNAMEs; then `_dmarc` `v=DMARC1; p=none; …`;
   `autodiscover`/`autoconfig` CNAMEs; remove IV DKIM after IV stops sending.
5. Second import pass, test both directions (SPF/DKIM/DMARC pass), update mail clients.
6. **Deadline:** IV plan ends 2026-12-17 — migrate before, or extend the IV plan.
Reference procedure: AutomobiliuNuoma24 `docs/HOSTINGER.md` §2d (read-only reference).

## Migration log — `info@stonava.lt` IV → Hostinger (2026-11-28, owner-approved)
Only `info@` is migrated; the second IV mailbox stays on IV. No passwords are stored anywhere in the repo.
1. **Ownership:** Hostinger TXT `@ "5d41ca0d63d904bd9918a8e46c890650"` (entered by the owner) — visible on ns1–ns4,
   8.8.8.8, 1.1.1.1, 9.9.9.9 at 07:09 UTC.
2. **Plan:** "Starter Business Email Free Trial" (12 months, €0), 1 GB per mailbox, valid to 2027-11-28. Owner's choice;
   after the trial Hostinger charges the yearly Starter plan unless auto-renewal is switched off (owner to decide).
   1 GB is ~75 % full after import and cannot be extended on this plan → watch usage.
3. **Mailbox:** `info@stonava.lt` created by the owner (password set by the owner).
4. **Import:** hPanel → El. pašto perkėlimas, source `info@stonava.lt` @ `anona.serveriai.lt` (IMAP SSL 993, owner typed
   the password), status "Atlikta" 2026-11-28 09:25 (Vilnius). Hostinger usage 760.35 MB (IV ≈ 752 MB).
5. **Verification (IV Roundcube vs Hostinger webmail API), 2026-11-28 ~09:50 Vilnius:**
   | IV folder | IV | Hostinger folder | Hostinger |
   |---|---|---|---|
   | INBOX | 213 | INBOX | 214 (213 + 1 Hostinger welcome) |
   | Sent | 26 | Sent | 110 (= 26 + 84 merged) |
   | Sent Messages (unsubscribed) | 84 | ↑ | |
   | Trash | 0 | Trash | 9 (= 0 + 9 merged) |
   | Deleted Messages (unsubscribed) | 9 | ↑ | |
   | Drafts / INBOX.spam | 0 / 0 | Drafts / Junk, INBOX.INBOX(.spam) | 0 / 0 (empty folders created by the import) |
   Total 332 = 332. Oldest INBOX message 2026-06-30, newest 2026-11-28; attachments present (125 of 152 INBOX conversations).
6. **DNS switch** (IV manual zone, saved ~07:55 UTC; snapshot `backups/dns/stonava.lt-zone-before-mx-20261128-074240.txt*`):
   - MX: `10 anona.serveriai.lt.` / `20 mx-backup.serveriai.lt.` → `5 mx1.hostinger.com.` / `10 mx2.hostinger.com.`
   - SPF (still one record): `v=spf1 a mx ptr redirect=spf.serveriai.lt` →
     `v=spf1 include:_spf.mail.hostinger.com include:spf.serveriai.lt ~all` (IV include kept for the transition)
   - DKIM added: `hostingermail-{a,b,c}._domainkey CNAME hostingermail-{a,b,c}.dkim.mail.hostinger.com.`
     (IV `x._domainkey` and `_domainkey` kept)
   - Unchanged: `@`/`www` A 92.112.182.80, `*` A 79.98.24.85, Google/Hostinger TXT, nameservers, DNSSEC. DMARC not added
     (Hostinger suggests `v=DMARC1; p=none` — owner decision).
7. **Rollback:** restore the MX and SPF rows from `…-074240.txt.iv-editor.txt` in the IV zone editor and delete the three
   `hostingermail-*` rows (empty value). Mail that reached Hostinger meanwhile stays there (re-import back if needed).
8. **Still open:** final IMAP sync after propagation (catches mail delivered to IV during the TTL window; owner types
   the IV password again); send/receive test; Hostinger domain status; then mail clients → Hostinger
   (`imap.hostinger.com` 993 / `smtp.hostinger.com` 465); remove `include:spf.serveriai.lt` once IV no longer sends;
   keep IV mailbox/plan until the owner confirms nothing is missing (IV plan ends 2026-12-17).

### `rokas@stonava.lt` (same day, owner request after the MX switch)
The MX switch covered the whole domain, so `rokas@` (second IV mailbox) had to follow — created on Hostinger at ~10:10
Vilnius (owner set the password), i.e. ~10 min after MX reached ns1–ns4/Google (08:14 UTC); mail sent to rokas@ in that
window may have been bounced back to senders (lesson: list *all* mailboxes before an MX switch).
Import from `anona.serveriai.lt` (owner typed the IV password) "Atlikta" 2026-11-28 10:19 Vilnius. Verification:
| Folder | IV | Hostinger |
|---|---|---|
| INBOX | 105 (393 MB) | 106 (105 + 1 Hostinger welcome) |
| Drafts | 7 (133 MB) | 7 |
| Sent | 25 (68 MB) | 25 |
| Trash | 4 (2 MB) | 4 |
| spam | 0 | 0 |
Total 141 = 141 (+ welcome); Hostinger 597.5 MB / 1 GB; dates 2026-07-31 … 2026-11-28.

### Enquiry form after the migration (v1.1.2)
SMTP smtp.hostinger.com:465 as info@stonava.lt; recipients info@ + rokas@ (config.php 'to' list on the server, written by
`deploy/inquiry/setup-mail.sh`, password typed by the owner, never in Git). The SPF record already includes Hostinger.
Live since 2026-11-28 08:48 UTC — test + real enquiry delivered to both inboxes.
