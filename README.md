# STONAVA — svetainė / website (v1.0.1)

Statybos, remonto ir apdailos įmonės STONAVA vieno puslapio svetainė (LT / EN / RU) su patvirtinta
MONOLITH logotipo animacija.

## Paleidimas
```bash
npm install
npm run dev        # http://localhost:5173
```
WebStorm: viršuje pasirinkite **„STONAVA: npm run dev“** ir spauskite ▶ (konfigūracijos yra
`.idea/runConfigurations/`). Produkcinė peržiūra: `npm run build` ir `npm run preview` → http://localhost:4173.

Naudingi adresai: `/?intro=on` – parodyti animaciją dar kartą, `/?intro=off` – statinis HERO.
`/en/`, `/ru/` – kalbos.

## Struktūra ir dokumentacija
- `src/` – programos kodas, `public/` – optimizuoti vaizdai, `design/` – šaltinių meniniai failai.
- `docs/` – architektūra, dizaino sistema, animacija, turtų sąrašas, įmonės duomenys, diegimas,
  savininko užduotys; `docs/review/v1.0.1/` – ekrano nuotraukos ir animacijos įrašai.
- `pakeitimai/` – pakeitimų žurnalas.

**Produkcija:** https://www.stonava.lt (Hostinger). Diegimas: `bash deploy/deploy.sh` (žr. `docs/DEPLOYMENT.md`,
`docs/HOSTINGER.md`, `docs/DNS.md`). El. paštas lieka IV iki atskiros migracijos (`docs/EMAIL-MIGRATION.md`).
