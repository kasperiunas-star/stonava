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
