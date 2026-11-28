import type { Lang } from '../config/site';

/**
 * Privacy notice — describes the site exactly as built (see docs/PRIVACY-NOTES.md for the facts behind each
 * statement and the points that need the owner's / a lawyer's confirmation before publication).
 * Placeholders {company}, {code}, {vat}, {email}, {phone} are filled from src/config/site.ts.
 */
export type PrivacyText = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; p: string[] }[];
  back: string;
};

const UPDATED = '2026-11-27';

export const privacy: Record<Lang, PrivacyText> = {
  lt: {
    metaTitle: 'Privatumo politika — STONAVA',
    metaDescription: 'Kaip STONAVA svetainė tvarko užklausų formos duomenis, kokių slapukų nenaudoja ir kokias teises turite.',
    title: 'Privatumo politika',
    updated: `Atnaujinta ${UPDATED}`,
    intro: 'Ši svetainė sukurta taip, kad apie lankytojus rinktų kuo mažiau duomenų. Žemiau aprašyta, kokius duomenis gauname, kai pateikiate užklausą, ir kaip juos naudojame.',
    sections: [
      { h: 'Duomenų valdytojas', p: ['{company}, įmonės kodas {code}, PVM mokėtojo kodas {vat}.', 'Kontaktai privatumo klausimais: {email}, tel. {phone}.'] },
      { h: 'Kokius duomenis gauname', p: ['Kai pateikiate užklausą formoje: vardą, telefono numerį ir el. pašto adresą, pasirinktą darbų sritį, žinutės tekstą ir svetainės kalbą.', 'Kai patys rašote el. paštu ar skambinate – tai, ką pateikiate tame laiške ar pokalbyje.'] },
      { h: 'Kam juos naudojame', p: ['Tik tam, kad atsakytume į jūsų užklausą, aptartume darbus ir, jei to pageidaujate, parengtume pasiūlymą. Teisinis pagrindas – veiksmai jūsų prašymu prieš sudarant sutartį (BDAR 6 straipsnio 1 dalies b punktas).', 'Duomenų nenaudojame reklamai, neprofiliuojame ir neparduodame.'] },
      { h: 'Kaip veikia užklausų forma', p: ['Formos duomenys perduodami šifruotu ryšiu (HTTPS) ir išsiunčiami el. laišku į {email}. Svetainės serveryje užklausų turinys nesaugomas.', 'Apsaugai nuo piktnaudžiavimo serveris trumpam įsimena iš IP adreso apskaičiuotą neatkuriamą maišos (hash) reikšmę – iki 24 valandų, kad ribotų užklausų dažnį. Techniniame žurnale fiksuojamas tik laikas, rezultatas (pvz., „išsiųsta“), kalba ir sutrumpinta maišos reikšmė; žurnalai automatiškai ištrinami po 6 mėnesių.'] },
      { h: 'Kiek laiko saugome', p: ['Užklausų laiškus saugome tiek, kiek reikia atsakyti į užklausą ir aptarti darbus. Jei sudaroma sutartis, susirašinėjimas saugomas tiek, kiek būtina sutarčiai vykdyti ir teisės aktų reikalavimams įgyvendinti.'] },
      { h: 'Kas gali matyti duomenis', p: ['Svetainės prieglobos paslaugų teikėjas (Hostinger) ir el. pašto paslaugų teikėjas, kurių serveriais duomenys perduodami ir saugomi. Jie veikia kaip duomenų tvarkytojai ir duomenų savo tikslais nenaudoja.', 'Kitiems asmenims duomenys perduodami tik tada, kai to reikalauja teisės aktai.'] },
      { h: 'Slapukai ir sekimas', p: ['Svetainė nenaudoja slapukų, analitikos ar reklaminių sekiklių, o šriftai ir paveikslėliai pateikiami iš tos pačios svetainės be trečiųjų šalių užklausų.', 'Jūsų naršyklės vietinėje atmintyje (localStorage) saugomas tik paskutinio apsilankymo laikas – kad įžanginė logotipo animacija būtų rodoma tik pirmą kartą ir vėl praėjus 5 darbo dienoms be apsilankymo. Tai nėra slapukas, jis nesiunčiamas į serverį ir neidentifikuoja jūsų; jį galite ištrinti naršyklės nustatymuose.', 'Kaip ir bet kuri svetainė, prieglobos serveris saugumo ir veikimo tikslais registruoja techninius užklausų įrašus (IP adresą, laiką, atidarytą puslapį) pagal prieglobos paslaugų teikėjo taisykles.'] },
      { h: 'Jūsų teisės', p: ['Turite teisę susipažinti su savo duomenimis, juos ištaisyti, ištrinti, apriboti jų tvarkymą, nesutikti su tvarkymu ir prašyti juos perkelti. Kreipkitės {email}.', 'Jei manote, kad duomenys tvarkomi netinkamai, galite pateikti skundą Valstybinei duomenų apsaugos inspekcijai (vdai.lrv.lt).'] },
    ],
    back: 'Grįžti į pradžią',
  },
  en: {
    metaTitle: 'Privacy policy — STONAVA',
    metaDescription: 'How the STONAVA website handles enquiry form data, which cookies it does not use and what rights you have.',
    title: 'Privacy policy',
    updated: `Updated ${UPDATED}`,
    intro: 'This website is built to collect as little data about visitors as possible. Below is what we receive when you send an enquiry and how we use it.',
    sections: [
      { h: 'Data controller', p: ['{company}, company code {code}, VAT number {vat}.', 'Privacy contact: {email}, phone {phone}.'] },
      { h: 'What data we receive', p: ['When you send the enquiry form: your name, phone number and e-mail address, the selected type of work, your message and the website language.', 'When you e-mail or call us directly: whatever you provide in that message or call.'] },
      { h: 'What we use it for', p: ['Only to answer your enquiry, discuss the work and, if you wish, prepare an offer. Legal basis: steps taken at your request before entering into a contract (Article 6(1)(b) GDPR).', 'We do not use the data for advertising, do not profile you and do not sell data.'] },
      { h: 'How the enquiry form works', p: ['Form data is transmitted over an encrypted connection (HTTPS) and sent by e-mail to {email}. The content of enquiries is not stored on the website server.', 'To prevent abuse, the server briefly keeps a non-reversible hash derived from your IP address — for up to 24 hours, to limit how often enquiries can be sent. The technical log records only the time, the result (e.g. "sent"), the language and a shortened hash; logs are deleted automatically after 6 months.'] },
      { h: 'How long we keep data', p: ['We keep enquiry e-mails for as long as needed to answer the enquiry and discuss the work. If a contract is concluded, the correspondence is kept as long as necessary to perform the contract and comply with legal requirements.'] },
      { h: 'Who can see the data', p: ['The website hosting provider (Hostinger) and the e-mail service provider whose servers transmit and store the data. They act as processors and do not use the data for their own purposes.', 'Data is disclosed to others only where required by law.'] },
      { h: 'Cookies and tracking', p: ['The website uses no cookies, analytics or advertising trackers; fonts and images are served from this website without third-party requests.', 'Your browser’s local storage (localStorage) keeps only the time of your last visit, so that the intro logo animation is shown on your first visit and again only after 5 working days without a visit. It is not a cookie, is never sent to the server and does not identify you; you can delete it in your browser settings.', 'Like any website, the hosting server records technical request logs (IP address, time, page requested) for security and operation, under the hosting provider\'s rules.'] },
      { h: 'Your rights', p: ['You have the right to access, rectify and erase your data, to restrict or object to its processing and to data portability. Contact {email}.', 'If you believe your data is handled improperly, you may lodge a complaint with the State Data Protection Inspectorate of Lithuania (vdai.lrv.lt).'] },
    ],
    back: 'Back to home',
  },
  ru: {
    metaTitle: 'Политика конфиденциальности — STONAVA',
    metaDescription: 'Как сайт STONAVA обрабатывает данные формы запроса, какие cookie не используются и какие у вас права.',
    title: 'Политика конфиденциальности',
    updated: `Обновлено ${UPDATED}`,
    intro: 'Этот сайт устроен так, чтобы собирать о посетителях как можно меньше данных. Ниже описано, какие данные мы получаем, когда вы отправляете запрос, и как мы их используем.',
    sections: [
      { h: 'Оператор данных', p: ['{company}, код предприятия {code}, код плательщика НДС {vat}.', 'Контакты по вопросам конфиденциальности: {email}, тел. {phone}.'] },
      { h: 'Какие данные мы получаем', p: ['При отправке формы запроса: имя, номер телефона и адрес эл. почты, выбранный вид работ, текст сообщения и язык сайта.', 'Если вы пишете или звоните нам напрямую — то, что вы сообщаете в письме или разговоре.'] },
      { h: 'Для чего мы их используем', p: ['Только чтобы ответить на ваш запрос, обсудить работы и, при желании, подготовить предложение. Правовое основание — действия по вашему запросу до заключения договора (ст. 6(1)(b) GDPR).', 'Мы не используем данные для рекламы, не составляем профили и не продаём данные.'] },
      { h: 'Как работает форма запроса', p: ['Данные формы передаются по зашифрованному соединению (HTTPS) и отправляются письмом на {email}. Содержание запросов на сервере сайта не хранится.', 'Для защиты от злоупотреблений сервер кратковременно хранит необратимое хеш-значение, вычисленное из IP-адреса, — до 24 часов, чтобы ограничить частоту запросов. В техническом журнале фиксируются только время, результат (например, «отправлено»), язык и сокращённый хеш; журналы автоматически удаляются через 6 месяцев.'] },
      { h: 'Как долго мы храним данные', p: ['Письма с запросами мы храним столько, сколько нужно, чтобы ответить на запрос и обсудить работы. Если заключается договор, переписка хранится столько, сколько необходимо для исполнения договора и требований законодательства.'] },
      { h: 'Кто может видеть данные', p: ['Поставщик хостинга сайта (Hostinger) и поставщик услуг электронной почты, через серверы которых данные передаются и хранятся. Они действуют как обработчики данных и не используют их в собственных целях.', 'Другим лицам данные передаются только в случаях, предусмотренных законом.'] },
      { h: 'Cookie и отслеживание', p: ['Сайт не использует cookie, аналитику и рекламные трекеры; шрифты и изображения загружаются с этого же сайта без запросов к третьим сторонам.', 'В локальном хранилище вашего браузера (localStorage) сохраняется только время последнего посещения, чтобы вступительная анимация логотипа показывалась только при первом посещении и снова — лишь после 5 рабочих дней без посещения. Это не cookie, оно не передаётся на сервер и не идентифицирует вас; его можно удалить в настройках браузера.', 'Как и любой сайт, сервер хостинга ведёт технические журналы запросов (IP-адрес, время, открытая страница) в целях безопасности и работы по правилам поставщика хостинга.'] },
      { h: 'Ваши права', p: ['Вы имеете право ознакомиться со своими данными, исправить и удалить их, ограничить обработку, возразить против неё и потребовать переноса данных. Пишите на {email}.', 'Если вы считаете, что данные обрабатываются ненадлежащим образом, вы можете подать жалобу в Государственную инспекцию по защите данных Литвы (vdai.lrv.lt).'] },
    ],
    back: 'На главную',
  },
};
