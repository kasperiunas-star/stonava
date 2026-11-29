import type { Lang } from '../config/site';
import type { ServiceId } from '../config/servicePages';

/**
 * Service page texts (LT/EN/RU). Built only from facts already on the site (service scopes, the 4-step process,
 * the service area confirmed by the owner on 2026-11-28: Vilnius and surroundings). No years, project counts,
 * guarantees, prices or certificates — see CLAUDE.md "No invented facts". The owner may refine the wording.
 */
export interface ServicePageText {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  scopeTitle: string;
  scope: string[];
  priceTitle: string;
  priceIntro: string;
  price: string[];
  prepare: string[];
  ctaTitle: string;
}

export interface ServicePagesCommon {
  home: string;
  services: string;
  cta: string;
  call: string;
  others: string;
  more: string;
  processTitle: string;
  process: string[];
  prepareTitle: string;
  whereTitle: string;
  where: string;
  ctaText: string;
  areaName: string;
}

export const servicePagesCommon: Record<Lang, ServicePagesCommon> = {
  lt: {
    home: 'Pradžia',
    services: 'Paslaugos',
    cta: 'Aptarti projektą',
    call: 'Paskambinti',
    others: 'Kitos paslaugos',
    more: 'Plačiau',
    processTitle: 'Kaip vyksta darbai',
    process: [
      'Pokalbis – papasakojate, ką planuojate. Jei reikia, susitariame dėl objekto apžiūros.',
      'Sąmata – parengiame darbų apimtį, sąmatą ir preliminarius terminus.',
      'Darbai – dirbame pagal suderintą planą ir informuojame apie eigą.',
      'Perdavimas – kartu peržiūrime atliktus darbus ir perduodame objektą.',
    ],
    prepareTitle: 'Ką paruošti pirmam pokalbiui',
    whereTitle: 'Kur dirbame',
    where: 'Dirbame Vilniuje ir apylinkėse. Jei jūsų objektas yra kitur, parašykite – aptarsime galimybes.',
    ctaText: 'Trumpai aprašykite, ką planuojate – net jei tai tik idėja. Susisieksime ir aptarsime tolesnius žingsnius.',
    areaName: 'Vilnius',
  },
  en: {
    home: 'Home',
    services: 'Services',
    cta: 'Discuss your project',
    call: 'Call us',
    others: 'Other services',
    more: 'Learn more',
    processTitle: 'How the work goes',
    process: [
      'Conversation – you tell us what you are planning. If needed, we arrange a site visit.',
      'Estimate – we prepare the scope of work, an estimate and a preliminary schedule.',
      'Works – we follow the agreed plan and keep you informed about progress.',
      'Handover – we review the completed works together and hand over the site.',
    ],
    prepareTitle: 'What to prepare for the first conversation',
    whereTitle: 'Where we work',
    where: 'We work in Vilnius and the surrounding area. If your site is elsewhere, write to us and we will discuss the options.',
    ctaText: 'Briefly describe what you are planning – even if it is just an idea. We will get back to you and discuss the next steps.',
    areaName: 'Vilnius',
  },
  ru: {
    home: 'Главная',
    services: 'Услуги',
    cta: 'Обсудить проект',
    call: 'Позвонить',
    others: 'Другие услуги',
    more: 'Подробнее',
    processTitle: 'Как проходят работы',
    process: [
      'Разговор – вы рассказываете, что планируете. При необходимости договариваемся об осмотре объекта.',
      'Смета – готовим объём работ, смету и предварительные сроки.',
      'Работы – работаем по согласованному плану и сообщаем о ходе работ.',
      'Сдача – вместе осматриваем выполненные работы и передаём объект.',
    ],
    prepareTitle: 'Что подготовить к первому разговору',
    whereTitle: 'Где мы работаем',
    where: 'Работаем в Вильнюсе и окрестностях. Если ваш объект находится в другом месте, напишите – обсудим возможности.',
    ctaText: 'Коротко опишите, что вы планируете – даже если это пока только идея. Мы свяжемся с вами и обсудим дальнейшие шаги.',
    areaName: 'Вильнюс',
  },
};

export const servicePages: Record<Lang, Record<ServiceId, ServicePageText>> = {
  lt: {
    statyba: {
      metaTitle: 'Namų statyba Vilniuje – mūras, stogai, priestatai | STONAVA',
      metaDescription:
        'Individualių namų statyba, mūro ir stogo konstrukcijos, rekonstrukcija ir priestatai Vilniuje ir apylinkėse. Aptarkime jūsų projektą – STONAVA.',
      h1: 'Statybos darbai Vilniuje ir apylinkėse',
      intro:
        'STONAVA atlieka individualių namų ir kitų pastatų statybos darbus: mūrą, konstrukcijas, stogą, rekonstrukcijas ir priestatus. Galite kreiptis dėl viso statinio arba atskiro etapo – aptarsime, ko reikia būtent jūsų objektui.',
      scopeTitle: 'Ką atliekame',
      scope: [
        'Individualių namų statyba – nuo pamatų ir sienų iki stogo.',
        'Mūro darbai – laikančiosios sienos ir pertvaros.',
        'Stogo konstrukcijos ir stogo dengimas.',
        'Esamų pastatų rekonstrukcija.',
        'Priestatai prie esamų namų.',
      ],
      priceTitle: 'Kas lemia statybos kainą',
      priceIntro: 'Kiekvienas objektas skirtingas, todėl kainą įvardijame tik susipažinę su projektu ir parengę sąmatą. Daugiausia įtakos turi:',
      price: [
        'pastato dydis ir konstrukcijų sudėtingumas;',
        'pasirinktos medžiagos – mūras, stogo danga, šiltinimas;',
        'sklypo sąlygos ir privažiavimas;',
        'darbų etapai, kuriuos atliekame, ir pageidaujami terminai.',
      ],
      prepare: [
        'turimą projektą ar eskizą, jei jis jau yra;',
        'sklypo ar esamo pastato nuotraukas;',
        'pageidaujamą darbų pradžią ir svarbiausius terminus;',
        'klausimus, kuriuos norite aptarti.',
      ],
      ctaTitle: 'Aptarkime jūsų statybų projektą',
    },
    remontas: {
      metaTitle: 'Butų ir namų remontas Vilniuje – vonios, virtuvės | STONAVA',
      metaDescription:
        'Kompleksinis butų ir namų remontas Vilniuje ir apylinkėse: vonios ir virtuvės, dalinis ir kapitalinis remontas – nuo paruošiamųjų darbų iki apdailos. STONAVA.',
      h1: 'Butų ir namų remontas Vilniuje',
      intro:
        'Atliekame kompleksinį butų, namų ir komercinių patalpų remontą – nuo paruošiamųjų darbų iki galutinės apdailos. Pradedame nuo pokalbio ir, jei reikia, apžiūros, kad darbų apimtis ir sąmata atitiktų jūsų lūkesčius.',
      scopeTitle: 'Ką atliekame',
      scope: [
        'Butų ir namų remontas – kambariai, koridoriai, visas būstas.',
        'Vonios kambario atnaujinimas – nuo sienų ir grindų paruošimo iki plytelių ir apdailos.',
        'Virtuvės atnaujinimas – sienos, grindys ir apdaila.',
        'Dalinis remontas, kai reikia atnaujinti tik dalį patalpų.',
        'Kapitalinis remontas, kai būstas atnaujinamas iš esmės.',
      ],
      priceTitle: 'Kas lemia remonto kainą',
      priceIntro: 'Tikslią kainą pateikiame susipažinę su patalpomis ir parengę sąmatą. Daugiausia įtakos turi:',
      price: [
        'patalpų plotas ir esama būklė;',
        'darbų apimtis – dalinis ar kapitalinis remontas;',
        'pasirinktos apdailos medžiagos;',
        'ar būste gyvenama remonto metu ir pageidaujami terminai.',
      ],
      prepare: [
        'patalpų nuotraukas ir apytikslius matmenis;',
        'ką norite pakeisti, o ką palikti;',
        'pavyzdžius ar nuotraukas, kas jums patinka;',
        'pageidaujamą darbų pradžią.',
      ],
      ctaTitle: 'Aptarkime jūsų remontą',
    },
    apdaila: {
      metaTitle: 'Apdailos darbai Vilniuje – plytelės, fasadai | STONAVA',
      metaDescription:
        'Vidaus ir išorės apdailos darbai Vilniuje ir apylinkėse: sienos ir lubos, grindys ir plytelės, fasadai ir klinkeris. Aptarkime jūsų objektą – STONAVA.',
      h1: 'Vidaus ir išorės apdaila Vilniuje',
      intro:
        'Apdaila užbaigia erdvę – nuo jos priklauso, kaip patalpos ir pastatas atrodys ilgus metus. Atliekame vidaus ir išorės apdailos darbus: sienas ir lubas, grindis ir plyteles, fasadus ir klinkerį.',
      scopeTitle: 'Ką atliekame',
      scope: [
        'Sienų ir lubų apdaila – paviršių paruošimas ir baigiamieji darbai.',
        'Grindų įrengimas ir plytelių klojimas – vonios, virtuvės ir kitos patalpos.',
        'Fasadų šiltinimas ir apdaila.',
        'Klinkerio apdaila – fasadai ir cokoliai.',
      ],
      priceTitle: 'Kas lemia apdailos kainą',
      priceIntro: 'Kainą įvardijame įvertinę paviršius ir parengę sąmatą. Daugiausia įtakos turi:',
      price: [
        'paviršių plotas ir jų būklė;',
        'pasirinktos medžiagos – plytelių, klinkerio ar dažų rūšis;',
        'paviršių paruošimo apimtis;',
        'fasadų darbams – sezonas ir pageidaujami terminai.',
      ],
      prepare: [
        'patalpų ar fasado nuotraukas;',
        'apytikslį plotą (m²);',
        'pasirinktas ar pageidaujamas medžiagas, jei jau žinote;',
        'pageidaujamą darbų pradžią.',
      ],
      ctaTitle: 'Aptarkime apdailos darbus',
    },
  },
  en: {
    statyba: {
      metaTitle: 'House construction in Vilnius – masonry, roofs | STONAVA',
      metaDescription:
        'Private house construction, masonry and roof structures, reconstruction and extensions in Vilnius and the surrounding area. Let’s discuss your project – STONAVA.',
      h1: 'Construction works in Vilnius and the surrounding area',
      intro:
        'STONAVA carries out construction works for private houses and other buildings: masonry, structures, roofs, reconstruction and extensions. You can contact us about the whole building or a single stage – we will discuss what your site actually needs.',
      scopeTitle: 'What we do',
      scope: [
        'Private house construction – from foundations and walls to the roof.',
        'Masonry – load-bearing walls and partitions.',
        'Roof structures and roofing.',
        'Reconstruction of existing buildings.',
        'Extensions to existing houses.',
      ],
      priceTitle: 'What determines the construction price',
      priceIntro: 'Every site is different, so we give a price only after reviewing the project and preparing an estimate. The main factors are:',
      price: [
        'the size of the building and the complexity of the structures;',
        'the chosen materials – masonry, roofing, insulation;',
        'site conditions and access;',
        'the stages we carry out and the requested schedule.',
      ],
      prepare: [
        'your design or sketch, if you already have one;',
        'photos of the plot or the existing building;',
        'the preferred start date and key deadlines;',
        'the questions you would like to discuss.',
      ],
      ctaTitle: 'Let’s discuss your construction project',
    },
    remontas: {
      metaTitle: 'Apartment and house renovation in Vilnius | STONAVA',
      metaDescription:
        'Comprehensive apartment and house renovation in Vilnius: bathrooms and kitchens, partial and full renovation – from preparation to the final finish. STONAVA.',
      h1: 'Apartment and house renovation in Vilnius',
      intro:
        'We carry out comprehensive renovation of apartments, houses and commercial premises – from preparatory works to the final finish. We start with a conversation and, if needed, a site visit, so that the scope and the estimate match your expectations.',
      scopeTitle: 'What we do',
      scope: [
        'Apartment and house renovation – rooms, hallways, the whole home.',
        'Bathroom renovation – from preparing walls and floors to tiling and finishing.',
        'Kitchen renovation – walls, floors and finishing.',
        'Partial renovation when only some rooms need updating.',
        'Full renovation when the home is renewed from the ground up.',
      ],
      priceTitle: 'What determines the renovation price',
      priceIntro: 'We give an exact price after seeing the premises and preparing an estimate. The main factors are:',
      price: [
        'the floor area and the current condition;',
        'the scope – partial or full renovation;',
        'the chosen finishing materials;',
        'whether the home is lived in during the works, and the requested schedule.',
      ],
      prepare: [
        'photos of the rooms and approximate dimensions;',
        'what you want to change and what to keep;',
        'examples or photos of what you like;',
        'the preferred start date.',
      ],
      ctaTitle: 'Let’s discuss your renovation',
    },
    apdaila: {
      metaTitle: 'Interior and facade finishing in Vilnius | STONAVA',
      metaDescription:
        'Interior and exterior finishing works in Vilnius and the surrounding area: walls and ceilings, floors and tiles, facades and clinker. STONAVA.',
      h1: 'Interior and exterior finishing in Vilnius',
      intro:
        'Finishing completes a space – it determines how rooms and buildings look for years. We carry out interior and exterior finishing works: walls and ceilings, floors and tiles, facades and clinker.',
      scopeTitle: 'What we do',
      scope: [
        'Wall and ceiling finishing – surface preparation and final works.',
        'Floors and tiling – bathrooms, kitchens and other rooms.',
        'Facade insulation and finishing.',
        'Clinker finishing – facades and plinths.',
      ],
      priceTitle: 'What determines the finishing price',
      priceIntro: 'We give a price after assessing the surfaces and preparing an estimate. The main factors are:',
      price: [
        'the surface area and its condition;',
        'the chosen materials – type of tiles, clinker or paint;',
        'the amount of surface preparation;',
        'for facade works – the season and the requested schedule.',
      ],
      prepare: [
        'photos of the rooms or the facade;',
        'the approximate area (m²);',
        'chosen or preferred materials, if you already know them;',
        'the preferred start date.',
      ],
      ctaTitle: 'Let’s discuss your finishing works',
    },
  },
  ru: {
    statyba: {
      metaTitle: 'Строительство домов в Вильнюсе – кладка, кровля | STONAVA',
      metaDescription:
        'Строительство частных домов, кладка и кровельные конструкции, реконструкция и пристройки в Вильнюсе и окрестностях. Обсудим ваш проект – STONAVA.',
      h1: 'Строительные работы в Вильнюсе и окрестностях',
      intro:
        'STONAVA выполняет строительные работы для частных домов и других зданий: кладку, конструкции, кровлю, реконструкцию и пристройки. Можно обратиться по всему объекту или по отдельному этапу – обсудим, что нужно именно вашему объекту.',
      scopeTitle: 'Что мы выполняем',
      scope: [
        'Строительство частных домов – от фундамента и стен до кровли.',
        'Кладочные работы – несущие стены и перегородки.',
        'Кровельные конструкции и кровельное покрытие.',
        'Реконструкция существующих зданий.',
        'Пристройки к существующим домам.',
      ],
      priceTitle: 'От чего зависит стоимость строительства',
      priceIntro: 'Каждый объект индивидуален, поэтому цену называем только после знакомства с проектом и составления сметы. Больше всего влияют:',
      price: [
        'размер здания и сложность конструкций;',
        'выбранные материалы – кладка, кровельное покрытие, утепление;',
        'условия участка и подъезд;',
        'этапы, которые мы выполняем, и желаемые сроки.',
      ],
      prepare: [
        'имеющийся проект или эскиз, если он уже есть;',
        'фотографии участка или существующего здания;',
        'желаемое начало работ и ключевые сроки;',
        'вопросы, которые вы хотите обсудить.',
      ],
      ctaTitle: 'Обсудим ваш строительный проект',
    },
    remontas: {
      metaTitle: 'Ремонт квартир и домов в Вильнюсе – ванные, кухни | STONAVA',
      metaDescription:
        'Комплексный ремонт квартир и домов в Вильнюсе и окрестностях: ванные и кухни, частичный и капитальный ремонт – от подготовительных работ до финишной отделки. STONAVA.',
      h1: 'Ремонт квартир и домов в Вильнюсе',
      intro:
        'Выполняем комплексный ремонт квартир, домов и коммерческих помещений – от подготовительных работ до финишной отделки. Начинаем с разговора и, при необходимости, осмотра, чтобы объём работ и смета соответствовали вашим ожиданиям.',
      scopeTitle: 'Что мы выполняем',
      scope: [
        'Ремонт квартир и домов – комнаты, коридоры, всё жильё.',
        'Ремонт ванной комнаты – от подготовки стен и пола до плитки и отделки.',
        'Ремонт кухни – стены, пол и отделка.',
        'Частичный ремонт, когда нужно обновить только часть помещений.',
        'Капитальный ремонт, когда жильё обновляется полностью.',
      ],
      priceTitle: 'От чего зависит стоимость ремонта',
      priceIntro: 'Точную цену называем после осмотра помещений и составления сметы. Больше всего влияют:',
      price: [
        'площадь помещений и их текущее состояние;',
        'объём работ – частичный или капитальный ремонт;',
        'выбранные отделочные материалы;',
        'живут ли в жилье во время ремонта, и желаемые сроки.',
      ],
      prepare: [
        'фотографии помещений и примерные размеры;',
        'что вы хотите изменить, а что оставить;',
        'примеры или фото того, что вам нравится;',
        'желаемое начало работ.',
      ],
      ctaTitle: 'Обсудим ваш ремонт',
    },
    apdaila: {
      metaTitle: 'Отделочные работы в Вильнюсе – плитка, фасады | STONAVA',
      metaDescription:
        'Внутренние и наружные отделочные работы в Вильнюсе и окрестностях: стены и потолки, полы и плитка, фасады и клинкер. Обсудим ваш объект – STONAVA.',
      h1: 'Внутренняя и наружная отделка в Вильнюсе',
      intro:
        'Отделка завершает пространство – от неё зависит, как помещения и здание будут выглядеть многие годы. Выполняем внутренние и наружные отделочные работы: стены и потолки, полы и плитку, фасады и клинкер.',
      scopeTitle: 'Что мы выполняем',
      scope: [
        'Отделка стен и потолков – подготовка поверхностей и финишные работы.',
        'Устройство полов и укладка плитки – ванные, кухни и другие помещения.',
        'Утепление и отделка фасадов.',
        'Клинкерная отделка – фасады и цоколи.',
      ],
      priceTitle: 'От чего зависит стоимость отделки',
      priceIntro: 'Цену называем после оценки поверхностей и составления сметы. Больше всего влияют:',
      price: [
        'площадь поверхностей и их состояние;',
        'выбранные материалы – вид плитки, клинкера или краски;',
        'объём подготовки поверхностей;',
        'для фасадных работ – сезон и желаемые сроки.',
      ],
      prepare: [
        'фотографии помещений или фасада;',
        'примерную площадь (м²);',
        'выбранные или желаемые материалы, если вы уже знаете;',
        'желаемое начало работ.',
      ],
      ctaTitle: 'Обсудим отделочные работы',
    },
  },
};
