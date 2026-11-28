# info@stonava.lt perkėlimas į Hostinger (2026-11-28)

- Hostinger: Starter Business Email Free Trial (1 GB, iki 2027-11-28), dėžutė info@stonava.lt.
- Importas iš IV (anona.serveriai.lt): 332 laiškai = 332, visi aplankai sutampa (Sent Messages ir Deleted Messages sujungti į Sent/Trash).
- DNS (IV zona): MX → mx1/mx2.hostinger.com, SPF su Hostinger + IV include, 3 Hostinger DKIM CNAME. Svetainės įrašai nepakeisti, DMARC nepridėtas.
- IV dėžutė ir planas palikti (iki 2026-12-17). Liko: galutinis sinchronizavimas, siuntimo/gavimo testas.
- Išsamiai: docs/EMAIL-MIGRATION.md.

## DMARC (2026-11-28)
- Pridėtas `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:info@stonava.lt` (tik stebėjimas). Priežastis: savų laiškų patekimas į šlamštą (`dmarc=none`). Kiti įrašai nekeisti.
