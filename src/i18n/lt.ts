/** Lithuanian — default language and source of truth for the dictionary shape. */
const lt = {
  meta: {
    title: 'STONAVA — statybos, remonto ir apdailos darbai',
    description:
      'STONAVA atlieka statybos, remonto ir apdailos darbus butuose, individualiuose namuose ir komercinėse patalpose — nuo nedidelių atnaujinimų iki didesnių projektų.',
    ogAlt: 'STONAVA logotipas ir šiuolaikinis namas vakaro šviesoje',
    notFoundTitle: 'Puslapis nerastas — STONAVA',
  },
  a11y: {
    skipToContent: 'Pereiti prie turinio',
    mainNav: 'Pagrindinė navigacija',
    openMenu: 'Atidaryti meniu',
    closeMenu: 'Uždaryti meniu',
    language: 'Kalba',
    home: 'STONAVA — pradžia',
    scrollDown: 'Slinkti žemyn',
    skipIntro: 'Praleisti animaciją',
    backToTop: 'Į puslapio viršų',
  },
  nav: {
    about: 'Apie mus',
    services: 'Paslaugos',
    work: 'Darbai',
    contact: 'Kontaktai',
  },
  hero: {
    titleLead: 'Statome. Atnaujiname.',
    titleAccent: 'Kuriame.',
    lead: 'Statybos, remonto ir apdailos darbai – nuo nedidelių atnaujinimų iki didesnių projektų.',
    cta: 'Aptarkime jūsų projektą',
  },
  about: {
    eyebrow: 'Apie STONAVA',
    title: 'Statyba, remontas ir apdaila – vienose rankose.',
    body: [
      'STONAVA – statybos, remonto ir apdailos darbų įmonė. Dirbame su butais, individualiais namais ir komercinėmis patalpomis.',
      'Imamės ir nedidelių darbų – vonios, virtuvės ar grindų atnaujinimo, – ir didesnių projektų. Prieš pradėdami aiškiai sutariame, ką darome, kiek tai kainuos ir kada baigsime.',
    ],
    imageAlt: 'Meistras kloja laminuotas grindis šviesiame kambaryje (iliustracija)',
    audienceTitle: 'Su kuo dirbame',
    audience: [
      { icon: 'apartment', label: 'Butai' },
      { icon: 'construction', label: 'Individualūs namai' },
      { icon: 'commercial', label: 'Komercinės patalpos' },
    ],
  },
  services: {
    eyebrow: 'Paslaugos',
    title: 'Trys darbų kryptys',
    lead: 'Galite kreiptis dėl vieno darbo arba viso projekto – nuo pamatų iki paskutinės grindjuostės.',
    items: [
      {
        id: 'statyba',
        icon: 'construction',
        title: 'Statyba',
        text: 'Individualių namų ir kitų pastatų statybos darbai – mūras, konstrukcijos, stogas.',
        scope: ['Individualių namų statyba', 'Mūro ir stogo konstrukcijos', 'Rekonstrukcija ir priestatai'],
        imageAlt: 'Statomas mūrinis vienaukštis namas su medinėmis stogo gegnėmis (iliustracija)',
      },
      {
        id: 'remontas',
        icon: 'renovation',
        title: 'Remontas',
        text: 'Butų, namų ir patalpų remontas – nuo vieno kambario iki viso būsto.',
        scope: ['Butų ir namų remontas', 'Vonios ir virtuvės atnaujinimas', 'Dalinis ir kapitalinis remontas'],
        imageAlt: 'Remontuojamas buto kambarys: gipso kartono sienos, įrankiai ir medžiagos (iliustracija)',
      },
      {
        id: 'apdaila',
        icon: 'finishing',
        title: 'Apdaila',
        text: 'Vidaus ir išorės apdaila, kuri užbaigia erdvę ir ilgai atrodo tvarkingai.',
        scope: ['Sienos ir lubos', 'Grindys ir plytelės', 'Fasadai ir klinkeris'],
        imageAlt: 'Atnaujinta buto svetainė su medžio apdaila ir šilta šviesa (iliustracija)',
      },
    ],
  },
  work: {
    eyebrow: 'Darbai iš arti',
    title: 'Nuo plytelių iki stogo',
    note: 'Rodomos iliustracijos, ne atliktų STONAVA darbų nuotraukos. Tikrų objektų nuotraukas paskelbsime netrukus.',
    illustration: 'Iliustracija',
    items: [
      { id: 'tiles', title: 'Grindų plytelės', alt: 'Meistras kloja dideles grindų plyteles (iliustracija)' },
      { id: 'bathroom', title: 'Vonios kambarys', alt: 'Atnaujintas vonios kambarys su dušu ir medžio spalvos baldais (iliustracija)' },
      { id: 'clinker', title: 'Klinkerio apdaila', alt: 'Namo fasadas dengiamas klinkerio plytelėmis (iliustracija)' },
      { id: 'kitchen', title: 'Virtuvė', alt: 'Antracito spalvos virtuvė su valgomojo stalu (iliustracija)' },
      { id: 'roof', title: 'Stogo dengimas', alt: 'Meistrai dengia namo stogą čerpėmis (iliustracija)' },
      { id: 'facade', title: 'Fasado šiltinimas', alt: 'Vienaukščio namo fasado šiltinimo darbai su pastoliais (iliustracija)' },
    ],
  },
  process: {
    eyebrow: 'Kaip dirbame',
    title: 'Nuo pirmo pokalbio iki sutvarkyto objekto',
    steps: [
      { icon: 'message', title: 'Pokalbis', text: 'Papasakojate, ką planuojate. Jei reikia, susitariame dėl objekto apžiūros.' },
      { icon: 'estimate', title: 'Sąmata', text: 'Parengiame darbų apimtį, sąmatą ir preliminarius terminus.' },
      { icon: 'clipboard-check', title: 'Darbai', text: 'Dirbame pagal suderintą planą ir informuojame apie eigą.' },
      { icon: 'shield-check', title: 'Perdavimas', text: 'Kartu peržiūrime atliktus darbus ir perduodame objektą.' },
    ],
  },
  contact: {
    eyebrow: 'Kontaktai',
    title: 'Aptarkime jūsų projektą',
    lead: 'Trumpai aprašykite, ką planuojate – net jei tai tik idėja. Susisieksime ir aptarsime tolesnius žingsnius.',
    details: {
      phone: 'Telefonas',
      email: 'El. paštas',
      company: 'Įmonė',
      code: 'Įm. k.',
      vat: 'PVM k.',
      pending: 'Netrukus',
    },
    form: {
      name: 'Vardas',
      contact: 'Telefonas arba el. paštas',
      service: 'Darbų sritis',
      serviceAny: 'Dar nežinau',
      serviceOther: 'Kita',
      message: 'Trumpai apie projektą',
      messageHint: 'Kas, kur, apytikslė apimtis ir pageidaujami terminai',
      submit: 'Siųsti užklausą',
      submitMail: 'Paruošti el. laišką',
      mailSubject: 'Užklausa iš stonava.lt',
      sending: 'Siunčiama…',
      required: 'Privalomas laukas',
      privacy: 'Pateiktus duomenis naudosime tik atsakydami į šią užklausą.',
      errors: {
        name: 'Įveskite vardą.',
        contact: 'Įveskite telefono numerį arba el. pašto adresą.',
        message: 'Parašykite bent trumpą žinutę (ne mažiau kaip 10 simbolių).',
        summary: 'Patikrinkite pažymėtus laukus.',
      },
      status: {
        success: 'Ačiū! Užklausa išsiųsta. Susisieksime artimiausiu metu.',
        error: 'Nepavyko išsiųsti užklausos. Bandykite dar kartą vėliau.',
        mailto:
          'Atidarėme jūsų el. pašto programą su paruoštu laišku – belieka jį išsiųsti. Jei programa neatsidarė, rašykite adresu info@stonava.lt arba skambinkite.',
        notConfigured:
          'Užklausų siuntimas dar neprijungtas, todėl jūsų žinutė niekur neišsiųsta ir neišsaugota. Forma veiks paskelbus svetainę.',
      },
    },
  },
  footer: {
    tagline: 'Statybos, remonto ir apdailos darbai.',
    navTitle: 'Navigacija',
    companyTitle: 'Įmonė',
    privacyTitle: 'Privatumas',
    privacy:
      'Svetainėje nenaudojami slapukai, analitika ar reklaminiai sekikliai. Duomenų valdytojas – UAB STONAVA. Jūsų užklausoje pateiktus duomenis naudojame tik atsakydami į ją; klausimus dėl duomenų siųskite info@stonava.lt.',
    rights: 'Visos teisės saugomos.',
    illustrations: 'Svetainės nuotraukos yra iliustracijos, ne atliktų STONAVA darbų nuotraukos.',
  },
  notFound: {
    code: '404',
    title: 'Puslapis nerastas',
    text: 'Puslapis, kurio ieškote, neegzistuoja arba buvo perkeltas.',
    back: 'Grįžti į pradžią',
  },
};

export type Dictionary = typeof lt;
export default lt;
