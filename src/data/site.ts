// Content of the homepage. Every fact comes from veon/client.json (ids in comments); nothing is invented.
// Case photos: the image of each case page on the client's site (seo/data/crawl.json), one per case.
import veles from "../assets/cases/veles.jpg";
import agro from "../assets/cases/agro.jpg";
import sofia from "../assets/cases/sofia.jpg";
import medical from "../assets/cases/medical.jpg";
import maf from "../assets/cases/maf.jpg";
import green from "../assets/cases/green.jpg";
import home5 from "../assets/cases/home5.jpg";
import flat20 from "../assets/cases/flat20.jpg";
import flat5 from "../assets/cases/flat5.jpg";
import type { ImageMetadata } from "astro";

export type Segment = "flat" | "house" | "business";

export const SEGMENTS: { id: Segment; name: string; range: string; min: number; max: number }[] = [
  // ranges are taken from the cases below (C-016…C-024)
  { id: "flat", name: "Квартира", range: "5+5 і 5+20 кВт", min: 5, max: 5 },
  { id: "house", name: "Будинок", range: "5–30 кВт", min: 5, max: 30 },
  { id: "business", name: "Бізнес", range: "35–164 кВт", min: 35, max: 164 },
];

/** Axis of the scale: the largest object, ВЕЛЕС 164 kW (C-021, C-025). */
export const AXIS_MAX = 164;

export const SEGMENT_LABEL: Record<Segment, string> = { flat: "Квартира", house: "Будинок", business: "Бізнес" };

export interface Case {
  id: string;
  segment: Segment;
  name: string;
  kind: string;
  kw: number;
  kwLabel: string;
  city?: string;
  details?: string;
  photo?: ImageMetadata;
  photoAlt?: string;
}

export const CASES: Case[] = [
  { id: "veles", segment: "business", name: "Завод «ВЕЛЕС»", kind: "виробник торгового обладнання", kw: 164, kwLabel: "164",
    details: "Економія 180 000 грн, окупність 4 роки, генерація 163 925 кВт·год на рік", photo: veles,
    photoAlt: "Поле сонячних панелей на тлі промислового майданчика" }, // C-021, C-025
  { id: "sofia", segment: "business", name: "ТРЦ Sofia Mall", kind: "торгово-розважальний центр", kw: 50, kwLabel: "50",
    details: "Економія 430 000 грн, окупність 2,2 року, генерація 57 877 кВт·год на рік", photo: sofia,
    photoAlt: "Фасад торгово-розважального центру Sofia Mall" }, // C-024
  { id: "agro", segment: "business", name: "Завод «Агросфера»", kind: "доробка насіння", kw: 50, kwLabel: "50",
    photo: agro, photoAlt: "Ряди сонячних панелей на полі" }, // C-016: економія не опублікована
  { id: "medical", segment: "business", name: "MEDICAL PLAZA", kind: "медичний центр", kw: 45, kwLabel: "45", city: "Дніпро",
    details: "Економія 205 000 грн, окупність 4,7 року, генерація 54 000 кВт·год на рік", photo: medical,
    photoAlt: "Будівля медичного центру MEDICAL PLAZA у Дніпрі" }, // C-022
  { id: "maf", segment: "business", name: "МАФи", kind: "кіоски, малі архітектурні форми", kw: 35, kwLabel: "35",
    details: "Економія 410 200 грн, окупність 1,4 року, генерація 35 400 кВт·год на рік",
    photo: maf, photoAlt: "Сонячні панелі на даху кіосків" }, // C-017
  { id: "green", segment: "house", name: "Приватний будинок", kind: "під «зелений тариф»", kw: 30, kwLabel: "30",
    details: "Економія 205 000 грн, окупність 4,7 року, генерація 37 570 кВт·год на рік",
    photo: green, photoAlt: "Сонячні панелі на даху приватного будинку" }, // C-018
  { id: "home5", segment: "house", name: "Приватний будинок", kind: "під власні потреби", kw: 5, kwLabel: "5",
    details: "Гібридний інвертор Livoltek 6 кВт, акумулятор Livoltek 5 кВт·год, панелі Trina 455 Вт",
    photo: home5, photoAlt: "Сонячні панелі на червоному даху будинку" }, // C-023
  { id: "flat20", segment: "flat", name: "Квартира", kind: "настінна система Livoltek All-In-One ESS", kw: 5, kwLabel: "5+20",
    details: "Інвертор 5 кВт і акумулятор 20 кВт·год",
    photo: flat20, photoAlt: "Настінна система Livoltek з акумуляторними модулями в квартирі" }, // C-019
  { id: "flat5", segment: "flat", name: "Квартира", kind: "настінна система Livoltek All-In-One ESS", kw: 5, kwLabel: "5+5",
    details: "Інвертор 5 кВт і акумулятор 5 кВт·год",
    photo: flat5, photoAlt: "Настінна система Livoltek у коридорі квартири" }, // C-020
];

export const CONTACTS = [
  // company.contacts
  { city: "Київ", phone: "+380 67 294 73 75", tel: "+380672947375", address: "вул. Кирилівська, 37",
    map: "https://www.google.com/maps/search/?api=1&query=%D0%9A%D0%B8%D1%97%D0%B2%2C+%D0%B2%D1%83%D0%BB.+%D0%9A%D0%B8%D1%80%D0%B8%D0%BB%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%2C+37" },
  { city: "Дніпро", phone: "+380 67 304 16 16", tel: "+380673041616", address: "вул. Набережна Заводська, 44",
    map: "https://www.google.com/maps/search/?api=1&query=%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE%2C+%D0%B2%D1%83%D0%BB.+%D0%9D%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0+%D0%97%D0%B0%D0%B2%D0%BE%D0%B4%D1%81%D1%8C%D0%BA%D0%B0%2C+44" },
] as const;

export const HOURS = "Пн–Пт 9:00–18:00";

export const SOCIALS = [
  // socials[] / C-012
  { name: "Facebook", url: "https://www.facebook.com/soltech.com.ua" },
  { name: "Instagram", url: "https://www.instagram.com/soltech_ua/" },
  { name: "TikTok", url: "https://www.tiktok.com/@soltech_ua" },
];

export const NAV = [
  { href: "#cases", label: "Об'єкти" },
  { href: "#solutions", label: "Рішення" },
  { href: "#process", label: "Як працюємо" },
  { href: "#financing", label: "Фінансування" },
  { href: "#catalog", label: "Обладнання" },
  { href: "#contacts", label: "Контакти" },
];

export const FUTURE_SECTIONS = ["Для бізнесу", "Для дому", "Каталог", "Кейси", "Блог"];

export const SOLUTIONS: { segment: Segment; lines: { title: string; text: string }[]; equipment: { term: string; items: string }[] }[] = [
  { segment: "business",
    lines: [
      { title: "Сонячні електростанції для бізнесу «під ключ»", text: "Аудит, проєкт, монтаж і запуск — як на заводі «ВЕЛЕС», у ТРЦ Sofia Mall і MEDICAL PLAZA." },
      { title: "Резервне живлення для бізнесу та підприємств", text: "Установки зберігання енергії (УЗЕ) і гібридні інвертори для підприємств." },
    ],
    equipment: [
      { term: "Гібридні інвертори", items: "Livoltek HP3-30KT2, Deye SUN-20K" },
      { term: "Установки зберігання енергії", items: "Livoltek BES-P125X261E, BES-H60X120" },
      { term: "Зарядні станції для електромобілів", items: "Livoltek 7.3 kW AC, MotionFast DC MF 82" },
    ] },
  { segment: "house",
    lines: [
      { title: "Сонячні електростанції для дому «під ключ»", text: "Гібридні станції 10, 25 і 30 кВт — для власних потреб або під «зелений тариф»." },
      { title: "Резервне живлення для дому", text: "«Павербанк» для будинку: інвертор і акумулятори тримають світло під час відключень." },
    ],
    equipment: [
      { term: "Гібридні станції", items: "10, 25, 30 кВт" },
      { term: "Акумулятори", items: "Deye BOS-G Pro 5,12 кВт·год, Livoltek BHF-B51100 5,12 кВт·год" },
      { term: "Комплекти резервного живлення", items: "Solis 6 кВт + BYD, APEX ESS 11 кВт / 11 кВт·год" },
    ] },
  { segment: "flat",
    lines: [
      { title: "Настінна система для квартири", text: "Livoltek All-In-One ESS: інвертор 5 кВт і акумулятор 5 або 20 кВт·год — без даху." },
      { title: "Резервне живлення / «павербанк»", text: "Компактний комплект, щоб квартира залишалась зі світлом під час відключень." },
    ],
    equipment: [
      { term: "Гібридні інвертори", items: "Livoltek All-In-One / ESS" },
      { term: "Акумулятори", items: "Livoltek BHF-B51100 5,12 кВт·год" },
      { term: "Комплекти", items: "Marstek Venus E 3.0" },
    ] },
];

export const STEPS = [
  // C-005, C-003, C-004
  { n: "01", title: "Планування та аудит" },
  { n: "02", title: "Підбір обладнання" },
  { n: "03", title: "Проєктна документація" },
  { n: "04", title: "Доставка, монтаж і запуск", note: "15+ монтажних бригад" },
  { n: "05", title: "Сервіс та обслуговування", note: "Сервісна підтримка 24/7 після будівництва" },
];

export const BANKS = ["Приватбанк", "Укрсиббанк", "ПУМБ", "Ощадбанк", "А-банк", "ОТП Банк"]; // C-006

export const CATALOG = [
  // C-008, products_services
  { name: "Гібридні інвертори", brands: "Livoltek, Deye" },
  { name: "Сонячні електростанції", brands: "Гібридні комплекти 10, 25, 30 кВт" },
  { name: "Резервне живлення", brands: "Marstek, Solis + BYD, APEX" },
  { name: "Установки зберігання енергії", brands: "Livoltek" },
  { name: "Зарядні станції для електромобіля", brands: "Livoltek" },
];

export const FUTURE_NOTE = "Розділ у розробці";
