/* Darslikdagi qolgan topshiriqlar (rasm, sxema, jumboq, og‘zaki) va qo‘shimcha mustahkamlash.
   Har bir blok: ADD(qism, dars, [topshiriqlar]). Javoblar tests/verify.js bilan tekshiriladi. */
const ADD = (part, n, tasks) => {
  const c = CHAPTERS.find(ch => ch.part === part && ch.lessons.some(l => l.n === n)); if (!c) return;
  const l = c.lessons.find(x => x.n === n); const ci = l.tasks.findIndex(t => t.cipherSpec);
  if (ci >= 0) l.tasks.splice(ci, 0, ...tasks); else l.tasks.push(...tasks);
};
const PK = (n, uz, ru, items, ok, skill = 'logic', extra = {}) => ({ type: 'pick', q: L(uz, ru), items, ok, skill, ex: N(n), ...extra });
const svgT = (x, y, t, cls = 'lbl') => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${t}</text>`;

/* ================= I QISM ================= */
ADD(1, 1, [
  PK(1, 'Qaysi sonlar yaxlit o‘nliklar (faqat o‘nliklardan iborat)?', 'Какие числа — круглые десятки?', [28, 30, 37, 43, 52, 60, 64, 70, 73, 79, 80, 90, 95], [1, 5, 7, 10, 11], 'pv'),
  Q(1, '79 soniga qo‘shni ikki sonning yig‘indisini toping.', 'Найди сумму двух соседей числа 79.', 158, 'add100'),
  X(5, '(19 + 34) − 14', 'add100'), X(5, '82 − 15 − 25', 'add100'), X(5, '23 + 49 + 17', 'add100'), X(5, '100 − 14 − 16', 'add100'),
  OW(5, 'Javoblarni kamayish tartibida bosing va daryo bo‘yidagi chakalakzor nomini biling.', 'Нажимай ответы в порядке убывания и узнай, как называются речные заросли.', [['A', 39], ['Y', 27], ['Q', 42], ['T', 89], ['O‘', 70]], 'desc', L('To‘qay — daryo sohilidagi qalin chakalakzor o‘rmon.', 'Тугай — густые заросли по берегам рек.')),
  CH(9, 'Qaysi yozuvda amal belgilari va qavslar to‘g‘ri qo‘yilgan: 81 □ 6 □ 3 = 9?', 'Где знаки и скобки поставлены верно: 81 □ 6 □ 3 = 9?', ['81 − 6 · 3', '81 : (6 + 3)', '(81 − 6) : 3', '81 : 6 + 3'], 1, 'order'),
  CH(9, 'Qaysi yozuv to‘g‘ri: 35 □ 5 □ 7 = 0?', 'Какая запись верна: 35 □ 5 □ 7 = 0?', ['35 + 5 − 7', '(35 − 5) · 7', '35 − 5 · 7', '35 : 5 + 7'], 2, 'order'),
  Q(10, 'Raqamni toping: u doira ichida ham, kvadrat ichida ham bor; uchburchak ichida yo‘q; 5 dan katta.', 'Найди цифру: она есть и в круге, и в квадрате; её нет в треугольнике; она больше 5.', 7, 'logic', { vis: { k: 'svg', w: 420, hh: 150, s: `<rect x="20" y="15" width="110" height="110" fill="#E4F3FF" stroke="#3EA6F5" stroke-width="3"/>${svgT(48, 48, 3)}${svgT(84, 46, 4)}${svgT(66, 80, 5)}${svgT(108, 80, 7)}${svgT(44, 112, 6)}${svgT(90, 112, 8)}<circle cx="215" cy="70" r="56" fill="#ECF9E4" stroke="#4CB944" stroke-width="3"/>${svgT(196, 56, 2)}${svgT(234, 56, 5)}${svgT(196, 96, 7)}${svgT(234, 96, 4)}<path d="M345 12 L410 128 L280 128Z" fill="#FFF5D1" stroke="#E6A100" stroke-width="3"/>${svgT(345, 70, 1)}${svgT(312, 116, 3)}${svgT(345, 116, 5)}${svgT(378, 116, 6)}` } }),
  X(12, '33 + 48', 'add100'), X(12, '80 − 43', 'add100'), X(12, '81 : 9', 'divtab'), X(12, '24 : 8', 'divtab'),
]);
ADD(1, 2, [
  Q(1, '6, 7, 2 raqamli uchta kartochkadan nechta turli uch xonali son tuzish mumkin (har bir kartochka bir marta)?', 'Сколько разных трёхзначных чисел можно составить из карточек 6, 7, 2 (каждая один раз)?', 6, 'logic'),
  Q(1, '4, 8, 0 raqamli kartochkalardan nechta turli uch xonali son tuzish mumkin?', 'Сколько разных трёхзначных чисел можно составить из карточек 4, 8, 0?', 4, 'logic', { hint: L('Uch xonali son 0 bilan boshlanmaydi.', 'Трёхзначное число не начинается с 0.') }),
  Q(1, '3, 9, 5 kartochkalaridan tuzilgan eng katta uch xonali sonni yozing.', 'Запиши самое большое трёхзначное число из карточек 3, 9, 5.', 953, 'pv'),
  PK(6, 'Favvora hovuzlari shakllari. Qaysilari ko‘pburchak?', 'Формы бассейнов фонтанов. Какие из них — многоугольники?', [L('doira', 'круг'), L('uchburchak', 'треугольник'), L('to‘g‘ri to‘rtburchak', 'прямоугольник'), L('kvadrat', 'квадрат'), L('oltiburchak', 'шестиугольник')], [1, 2, 3, 4], 'logic'),
]);
ADD(1, 3, [
  X(6, '(4 + 5) · (8 − 1) − 8', 'order'), X(6, '9 + (6 · 8 − (7 + 9))', 'order'), X(6, '81 − (42 : 7 + 56 : 8)', 'order'),
  Q(7, 'Har bir uyada 5 ta qushcha bor. 7 ta uyada nechta qushcha bor?', 'В каждом гнезде 5 птенцов. Сколько птенцов в 7 гнёздах?', 35, 'word'),
  Q(7, '6 ta tuya uchun 18 chelak suv keltirildi. Har bir tuyaga qanchadan suv to‘g‘ri keladi?', 'Для 6 верблюдов принесли 18 вёдер воды. Сколько вёдер приходится на каждого?', 3, 'word'),
  Q(7, 'O‘tgan asrda qo‘riqxonada 20 ta oq tirnoqli ayiq yashagan. Hozir ularning soni 2 marta kamaydi. Ayiqlar soni qanchaga kamaygan?', 'В прошлом веке в заповеднике жило 20 белокоготных медведей. Сейчас их стало в 2 раза меньше. На сколько уменьшилось число медведей?', 10, 'word'),
  Q(7, 'Parvarishxonada 7 ta katta jayron va ulardan 3 marta ko‘p jayron bolalari bor. Jami nechta jayron bor?', 'В питомнике 7 взрослых джейранов, а детёнышей в 3 раза больше. Сколько всего джейранов?', 28, 'word'),
  X(11, '6 · 7 − 13', 'order'), X(11, '(56 − 44) : 3', 'order'), X(11, '45 : 5 + 64', 'order'), X(11, '81 : (17 − 8)', 'order'), X(11, '27 : 9 + 18 : 6', 'order'), X(11, '(25 + 24) : 7', 'order'),
]);
ADD(1, 4, [
  Q(3, 'AB kesmaning uzunligi 3 cm 5 mm. Bu necha millimetr?', 'Длина отрезка AB — 3 см 5 мм. Сколько это миллиметров?', 35, 'length', { unit: mm, vis: { k: 'segs', list: [35], unit: 'mm' } }),
  OR(3, [35, 42, 38], 'asc', { q: L('Kesmalar: AB = 35 mm, CD = 42 mm, MK = 38 mm. Uzunliklarini ortib borish tartibida bosing.', 'Отрезки: AB = 35 мм, CD = 42 мм, MK = 38 мм. Нажимай длины в порядке возрастания.') }),
  Q(7, 'Xaritadagi yo‘nalish 3 ta kesmadan iborat: 4 cm, 3 cm va 6 cm. Yo‘nalishning xaritadagi uzunligi necha santimetr?', 'Маршрут на карте состоит из трёх отрезков: 4 см, 3 см и 6 см. Какова длина маршрута на карте в сантиметрах?', 13, 'length', { unit: cm, vis: { k: 'svg', w: 420, hh: 110, s: '<polyline points="20,80 150,40 240,90 400,30" fill="none" stroke="#C8283A" stroke-width="5" stroke-linejoin="round"/><circle cx="20" cy="80" r="7" fill="#C8283A"/><circle cx="150" cy="40" r="7" fill="#C8283A"/><circle cx="240" cy="90" r="7" fill="#C8283A"/><circle cx="400" cy="30" r="7" fill="#C8283A"/>' + svgT(80, 48, '4 cm', 'lbl sm') + svgT(190, 86, '3 cm', 'lbl sm') + svgT(330, 82, '6 cm', 'lbl sm') } }),
  Q(7, 'Xaritadagi 1 cm joy 100 m masofani bildiradi. 13 cm li yo‘nalishning haqiqiy uzunligi necha metr?', 'На карте 1 см обозначает 100 м. Какова настоящая длина маршрута в 13 см (в метрах)?', 1300, 'length', { unit: mtr }),
]);
ADD(1, 5, [
  PK(1, 'Eng kichigidan boshlab har bir keyingi son oldingisidan 2 marta katta bo‘ladigan zanjirga kiradigan sonlarni belgilang.', 'Отметь числа цепочки, где, начиная с наименьшего, каждое следующее в 2 раза больше.', [2, 6, 8, 12, 9, 4, 32, 16, 18], [0, 2, 5, 6, 7], 'tab'),
  PK(1, 'Endi har bir keyingi son 3 marta katta: 2 dan boshlanadigan zanjir sonlarini belgilang.', 'Теперь каждое следующее в 3 раза больше: отметь числа цепочки, начиная с 2.', [2, 6, 8, 12, 9, 4, 32, 16, 18], [0, 1, 8], 'tab'),
  Q(8, 'Gultuvaklar: 5, 3, 7, 2, 6 ta gulli. Ular xoch shaklidagi javonga qo‘yiladi: ustunning tepasida 4 gulli tuvak turibdi. Ustun (4 ta tuvak) va qator (3 ta tuvak) bo‘ylab 15 tadan gul bo‘lishi kerak. Ustun va qator kesishgan joyga nechta gulli tuvak qo‘yiladi?', 'Горшки с 5, 3, 7, 2, 6 цветками ставят на полку-крест: вверху столбца уже стоит горшок с 4 цветками. В столбце (4 горшка) и в ряду (3 горшка) должно быть по 15 цветков. Горшок со сколькими цветками стоит на пересечении?', 3, 'logic', { hint: L('Ustunda: 4 + uchta tuvak = 15, ya’ni uchta tuvakda 11 ta gul. Qatorda uchta tuvakda 15 ta gul.', 'В столбце: 4 + три горшка = 15, то есть в трёх горшках 11 цветков. В ряду в трёх горшках 15.') }),
]);
ADD(1, 6, [
  Q(2, 'Har bir katta kub — 1 000. Modelda 3 ta kub bor. Bu qaysi son?', 'Каждый большой куб — 1 000. В модели 3 куба. Какое это число?', 3000, 'thousands', { vis: { k: 'blocks', n: 3000 } }),
  Q(2, 'Modelda 5 ta mingli kub bor. Sonni yozing.', 'В модели 5 кубов-тысяч. Запиши число.', 5000, 'thousands', { vis: { k: 'blocks', n: 5000 } }),
  Q(2, 'Modelda 7 ta mingli kub bor. Sonni yozing.', 'В модели 7 кубов-тысяч. Запиши число.', 7000, 'thousands', { vis: { k: 'blocks', n: 7000 } }),
  CH(8, 'Muntazam ko‘pburchak tomoni a cm. Qaysi shaklning perimetri noto‘g‘ri yozilgan?', 'Сторона правильного многоугольника a см. У какой фигуры периметр записан неверно?', [L('beshburchak: P = a · 5', 'пятиугольник: P = a · 5'), L('oltiburchak: P = a · 6', 'шестиугольник: P = a · 6'), L('kvadrat: P = a · 4', 'квадрат: P = a · 4'), L('romb (4 tomon): P = a · 8', 'ромб (4 стороны): P = a · 8'), L('uchburchak: P = a · 3', 'треугольник: P = a · 3')], 3, 'perim'),
]);
ADD(1, 7, [
  PK(1, 'Ikki xonali sonlarni belgilang.', 'Отметь двузначные числа.', [76, 894, 3, 17, 225, 5], [0, 3], 'pv'),
  PK(1, 'Uch xonali sonlarni belgilang.', 'Отметь трёхзначные числа.', [76, 894, 3, 17, 225, 5], [1, 4], 'pv'),
  Q(2, '85 161 sonida nechta xona (raqam) bor?', 'Сколько разрядов (цифр) в числе 85 161?', 5, 'pv'),
  Q(2, '968 372 sonida nechta xona bor?', 'Сколько разрядов в числе 968 372?', 6, 'pv'),
  PK(2, 'Olti xonali sonlarni belgilang.', 'Отметь шестизначные числа.', [968372, 85161, 3220, 407235, 42812, 5603], [0, 3], 'pv'),
]);
ADD(1, 8, [
  Q(1, '0, 5, 8 raqamlaridan raqamlarni takrorlamay nechta uch xonali son tuzish mumkin?', 'Сколько трёхзначных чисел можно составить из цифр 0, 5, 8 без повторения?', 4, 'logic', { hint: L('Son 0 bilan boshlana olmaydi: 508, 580, 805, 850.', 'Число не может начинаться с 0: 508, 580, 805, 850.') }),
  Q(1, '0, 5, 8 raqamlaridan (takrorlamay) tuzilgan eng katta uch xonali sonni yozing.', 'Запиши самое большое трёхзначное число из цифр 0, 5, 8 (без повторения).', 850, 'pv'),
  Q(1, '580 sonida nechta to‘liq o‘nlik bor?', 'Сколько полных десятков в числе 580?', 58, 'pv'),
  Q(8, 'Rasmlar qatori: 1, 2, 3, 4, 5 raqamlari o‘zining ko‘zgudagi aksi bilan birlashtirilgan. Keyingi rasmda qaysi raqam bo‘ladi?', 'Ряд рисунков: цифры 1, 2, 3, 4, 5, соединённые со своим зеркальным отражением. Какая цифра будет на следующем рисунке?', 6, 'logic'),
]);
ADD(1, 9, [
  Q(1, '“Bir yuz qirq” sonini raqamlar bilan yozing.', 'Запиши цифрами число «сто сорок».', 140, 'readwrite'),
  Q(1, '“Ikki yuz sakkiz” sonini raqamlar bilan yozing.', 'Запиши цифрами число «двести восемь».', 208, 'readwrite'),
  CH(1, '208 sonida qaysi xona birliklari yo‘q?', 'Единиц какого разряда нет в числе 208?', [L('birlar', 'единиц'), L('o‘nlar', 'десятков'), L('yuzlar', 'сотен')], 1, 'pv'),
  Q(2, 'Jadvaldagi sonni yozing: yuz minglar — 1, o‘n minglar — 0, minglar — 3, yuzlar — 4, o‘nlar — 6, birlar — 0.', 'Запиши число из таблицы: сотни тысяч — 1, десятки тысяч — 0, тысячи — 3, сотни — 4, десятки — 6, единицы — 0.', 103460, 'readwrite'),
  Q(2, 'Jadvaldagi sonni yozing: yuz minglar — 8, o‘n minglar — 0, minglar — 0, yuzlar — 5, o‘nlar — 9, birlar — 3.', 'Запиши число из таблицы: сотни тысяч — 8, десятки тысяч — 0, тысячи — 0, сотни — 5, десятки — 9, единицы — 3.', 800593, 'readwrite'),
  Q(2, '24 561 sonida minglar xonasida qaysi raqam turibdi?', 'Какая цифра стоит в разряде тысяч в числе 24 561?', 4, 'pv'),
]);
ADD(1, 10, [
  CH(2, '740 520 soni qanday o‘qiladi?', 'Как читается число 740 520?', [L('yetmish to‘rt ming besh yuz yigirma', 'семьдесят четыре тысячи пятьсот двадцать'), L('yetti yuz qirq ming besh yuz yigirma', 'семьсот сорок тысяч пятьсот двадцать'), L('yetti yuz to‘rt ming besh yuz yigirma', 'семьсот четыре тысячи пятьсот двадцать'), L('yetti million qirq ming besh yuz yigirma', 'семь миллионов сорок тысяч пятьсот двадцать')], 1, 'readwrite'),
  PK(2, 'Minglar sinfi bor (1 000 dan katta yoki teng) sonlarni belgilang.', 'Отметь числа, в которых есть класс тысяч (не меньше 1 000).', [123000, 300, 29000, 680, 1900, 81, 13000], [0, 2, 4, 6], 'pv'),
  Q(2, '“Yigirma to‘qqiz ming” sonini raqamlar bilan yozing.', 'Запиши цифрами: «двадцать девять тысяч».', 29000, 'readwrite'),
]);
const NAVOIY = { k: 'table', rows: [[L('shahar', 'город'), L('aholi (nafar)', 'население (чел.)')], ['Navoiy', 166500], ['Zarafshon', 90400], ['G‘ozg‘on', 9300], ['Uchquduq', 34800], ['Nurota', 51700]] };
ADD(1, 11, [
  CH(1, 'Jadvalga ko‘ra qaysi shaharda aholi eng ko‘p?', 'В каком городе по таблице больше всего жителей?', ['Zarafshon', 'Navoiy', 'Nurota', 'Uchquduq'], 1, 'compare', { vis: NAVOIY }),
  Q(1, 'Zarafshon va G‘ozg‘on shaharlarida jami necha nafar aholi yashaydi?', 'Сколько всего жителей в Зарафшане и Газгане?', 99700, 'addbig', { vis: NAVOIY }),
  Q(1, 'Nurotada Uchquduqdagidan necha nafar ko‘p aholi yashaydi?', 'На сколько жителей в Нурате больше, чем в Учкудуке?', 16900, 'subbig', { vis: NAVOIY }),
  Q(6, '4, 6, 7 raqamlaridan (raqamlar takrorlanishi mumkin) nechta turli uch xonali son tuzish mumkin?', 'Сколько разных трёхзначных чисел можно составить из цифр 4, 6, 7 (цифры могут повторяться)?', 27, 'logic', { hint: L('Har bir xonaga 3 xil raqam qo‘yish mumkin: 3 · 3 · 3.', 'В каждый разряд можно поставить 3 цифры: 3 · 3 · 3.') }),
  CH(6, 'Shu sonlar orasida qaysilari ko‘proq: juft sonlarmi yoki toq sonlarmi?', 'Каких чисел среди них больше: чётных или нечётных?', [L('juft sonlar (18 ta)', 'чётных (18)'), L('toq sonlar (18 ta)', 'нечётных (18)'), L('teng', 'поровну')], 0, 'logic'),
  Q(8, '26 ta minglik va 7 ta birlikdan iborat sonni yozing.', 'Запиши число: 26 тысяч и 7 единиц.', 26007, 'readwrite'),
  Q(8, '405 ta minglik va 13 ta birlikdan iborat sonni yozing.', 'Запиши число: 405 тысяч и 13 единиц.', 405013, 'readwrite'),
  Q(8, '19 ta minglik va 42 ta birlikdan iborat sonni yozing.', 'Запиши число: 19 тысяч и 42 единицы.', 19042, 'readwrite'),
  Q(8, '238 ta minglik va 401 ta birlikdan iborat sonni yozing.', 'Запиши число: 238 тысяч и 401 единица.', 238401, 'readwrite'),
]);
const UZMAP = { k: 'svg', w: 440, hh: 170, s: '<polyline points="30,30 190,120 215,150 245,120 310,70 410,90" fill="none" stroke="#C8283A" stroke-width="4"/>' + [[30, 30, 'Nukus', 0, -10], [190, 120, 'Buxoro', -34, 18], [215, 150, 'Qarshi', 0, 18], [245, 120, 'Samarqand', 52, 16], [310, 70, 'Toshkent', -6, -10], [410, 90, 'Andijon', -6, 20]].map(([x, y, n, dx, dy]) => `<circle cx="${x}" cy="${y}" r="6" fill="#C8283A"/><text x="${x + dx}" y="${y + dy}" text-anchor="middle" class="cn">${n}</text>`).join('') + svgT(118, 66, 540, 'lbl sm') + svgT(190, 146, 150, 'lbl sm') + svgT(246, 146, 135, 'lbl sm') + svgT(268, 88, 264, 'lbl sm') + svgT(364, 72, 258, 'lbl sm') };
ADD(1, 12, [
  Q(1, 'Grafik modelda qaysi son tasvirlangan?', 'Какое число показано на модели?', 2236, 'thousands', { vis: { k: 'blocks', n: 2236 } }),
  Q(1, 'Bu modelda qaysi son tasvirlangan?', 'Какое число показано на этой модели?', 1313, 'thousands', { vis: { k: 'blocks', n: 1313 } }),
  CM(1, 2236, 1313),
  Q(7, 'Nukusdan Qarshigacha Buxoro orqali yo‘l necha kilometr?', 'Сколько километров от Нукуса до Карши через Бухару?', 690, 'add1000', { vis: UZMAP }),
  Q(7, 'Qarshidan Andijongacha Samarqand va Toshkent orqali yo‘l necha kilometr?', 'Сколько километров от Карши до Андижана через Самарканд и Ташкент?', 657, 'add1000', { vis: UZMAP }),
  Q(7, 'Toshkentdan Buxorogacha Samarqand va Qarshi orqali yo‘l necha kilometr?', 'Сколько километров от Ташкента до Бухары через Самарканд и Карши?', 549, 'add1000', { vis: UZMAP }),
]);
const TRAP = { k: 'svg', w: 300, hh: 190, mw: 320, s: '<path d="M90 25 H210 L260 160 H40Z" fill="none" stroke="#2E7D4F" stroke-width="3"/>' + [[90, 25, 'A'], [150, 25, ''], [210, 25, 'B'], [235, 92, ''], [260, 160, 2], [187, 160, ''], [113, 160, ''], [40, 160, 3], [65, 92, 8]].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="17" fill="${typeof t === 'number' ? '#fff' : t ? '#F3ECFF' : '#fff'}" stroke="#2E7D4F" stroke-width="3"/>${t !== '' ? svgT(x, y + 7, t, 'lbl sm') : ''}`).join('') };
ADD(1, 13, [
  CMR(9, '32*', '99*', '<', 'compare'), CMR(9, '28 3**', '27 ***', '>', 'compare'), CMR(9, '7 65*', '76 5**', '<', 'compare'), CMR(9, '9**', '1* ***', '<', 'compare'),
  CH(9, 'Yulduzchali sonlardan qaysi juftlikni taqqoslab bo‘lmaydi?', 'Какую пару чисел со звёздочками сравнить нельзя?', ['32* va 99*', '3* 9** va 4* ***', '6 27* va 6 270', '7 65* va 76 5**'], 2, 'compare'),
  Q(10, 'Doirachalarga 0 dan 8 gacha sonlar shunday qo‘yiladiki, to‘rtburchakning har bir tomoni bo‘ylab yig‘indi 12 bo‘ladi. A doirachaga qaysi son yoziladi?', 'В кружки ставят числа от 0 до 8 так, чтобы сумма вдоль каждой стороны была 12. Какое число в кружке A?', 1, 'logic', { vis: TRAP, hint: L('Chap tomon: A + 8 + 3 = 12.', 'Левая сторона: A + 8 + 3 = 12.') }),
  Q(10, 'Shu jumboqda B doirachaga qaysi son yoziladi? (Har bir son bir marta ishlatiladi.)', 'Какое число в кружке B в этой головоломке? (Каждое число используется один раз.)', 6, 'logic', { vis: TRAP, hint: L('Pastki tomonda 3 + ? + ? + 2 = 12, ya’ni 0 va 7. O‘ng tomonda B + ? + 2 = 12.', 'Внизу 3 + ? + ? + 2 = 12, то есть 0 и 7. Справа B + ? + 2 = 12.') }),
  CM(11, '72 : 8 + 495', '807 − 328', 'order'), CM(11, '678 + 32 : 4', '705 − 2 · 9', 'order'), CM(11, '319 − 3 · 7', 282, 'order'), CM(11, '144 + 63 : 9', '109 + 5 · 5', 'order'),
  Q(12, 'Sayyohlar guruhida 28 nafar erkak bor, ayollar esa erkaklarga nisbatan 4 marta kam. Ayollar erkaklardan necha nafar kam?', 'В группе туристов 28 мужчин, а женщин в 4 раза меньше. На сколько женщин меньше, чем мужчин?', 21, 'word'),
]);
ADD(1, 14, [
  Q(9, 'Bitta kichik bochkadagi karamni tuzlash uchun 3 oshqoshiq tuz kerak. Shunday 5 ta bochka uchun necha oshqoshiq tuz kerak bo‘ladi?', 'Чтобы засолить капусту в одном бочонке, нужно 3 столовые ложки соли. Сколько ложек соли нужно на 5 таких бочонков?', 15, 'word'),
]);
ADD(1, 15, [
  Q(1, 'Qarshi ko‘prigi 1583-yilda qurilgan. 1 583 sonida yuzlar xonasida qaysi raqam turibdi?', 'Каршинский мост построен в 1583 году. Какая цифра стоит в разряде сотен числа 1 583?', 5, 'pv'),
  Q(1, 'Ko‘prik uzunligi 122 metr. 122 = 100 + □ + 2. □ o‘rnidagi sonni yozing.', 'Длина моста 122 метра. 122 = 100 + □ + 2. Запиши число вместо □.', 20, 'expand'),
  X(3, '50 000 + 4 000 + 20 + 1', 'expand'), X(3, '90 000 + 400 + 10', 'expand'), X(3, '800 000 + 30 000 + 900 + 2', 'expand'), X(3, '100 000 + 90 000 + 3 000 + 600 + 7', 'expand'),
  CH(3, '90 410 sonida qaysi xona birliklari yo‘q?', 'Единиц каких разрядов нет в числе 90 410?', [L('minglar va birlar', 'тысяч и единиц'), L('yuzlar va o‘nlar', 'сотен и десятков'), L('faqat birlar', 'только единиц'), L('o‘n minglar', 'десятков тысяч')], 0, 'pv'),
]);
const MSQ = rows => ({ k: 'svg', w: 240, hh: 180, mw: 240, s: rows.map((r, y) => r.map((c, x) => `<rect x="${30 + x * 60}" y="${6 + y * 56}" width="60" height="56" fill="${c === '?' ? '#F3ECFF' : '#fff'}" stroke="#4CB944" stroke-width="2"/>${svgT(60 + x * 60, 41 + y * 56, c, 'lbl sm')}`).join('')).join('') });
ADD(1, 16, [
  Q(1, 'Modelda 2 333 soni tasvirlangan. Unga 1 436 ni qo‘shing.', 'На модели число 2 333. Прибавь к нему 1 436.', 3769, 'addbig', { vis: { k: 'blocks', n: 2333 } }),
  Q(6, 'Sehrli kvadrat: har bir qator, ustun va diagonal bo‘yicha yig‘indi bir xil. Bu yig‘indi nechaga teng?', 'Магический квадрат: суммы в каждой строке, столбце и диагонали равны. Чему равна эта сумма?', 924, 'add1000', { vis: MSQ([[336, '?', 224], ['?', '?', 420], [392, '?', 280]]), hint: L('O‘ng ustunda uchala son ham ma’lum.', 'В правом столбце известны все три числа.') }),
  Q(6, 'Shu sehrli kvadratning (yig‘indi 924) markazidagi sonni toping.', 'Найди число в центре этого магического квадрата (сумма 924).', 308, 'add1000', { vis: MSQ([[336, '?', 224], ['?', 'A', 420], [392, '?', 280]]) }),
  Q(6, 'Sehrli kvadratning markazidagi sonni toping.', 'Найди число в центре магического квадрата.', 286, 'add1000', { vis: MSQ([[299, '?', '?'], [234, 'A', 338], [325, 260, '?']]), hint: L('Chap ustun yig‘indisi: 299 + 234 + 325.', 'Сумма левого столбца: 299 + 234 + 325.') }),
  Q(6, 'Sehrli kvadratning markazidagi sonni toping.', 'Найди число в центре магического квадрата.', 234, 'add1000', { vis: MSQ([['?', 252, '?'], [198, 'A', '?'], [261, 216, 225]]), hint: L('Pastki qator yig‘indisi: 261 + 216 + 225.', 'Сумма нижней строки: 261 + 216 + 225.') }),
]);
ADD(1, 17, [
  CH(7, 'Sanatoriyga n ta avtobus va m ta taksi keldi. Har avtobusda 35, har taksida 11 yo‘lovchi. Jami yo‘lovchilar sonini qaysi ifoda bildiradi?', 'В санаторий приехали n автобусов и m такси. В автобусе 35, в такси 11 пассажиров. Какое выражение показывает, сколько всего пассажиров?', ['35 · n + 11 · m', '(35 + 11) · n · m', '35 · m + 11 · n', '35 + n + 11 + m'], 0, 'word'),
  CH(7, 'Sanatoriyda a ta ikki o‘rinli va b ta to‘rt o‘rinli xona bor. Jami necha kishi joylashadi?', 'В санатории a двухместных и b четырёхместных комнат. Сколько человек можно разместить?', ['a + b + 6', '4 · a + 2 · b', '2 · a + 4 · b', '(a + b) · 2'], 2, 'word'),
  Q(7, 'Oshxonada 5 ta 6 o‘rinli va 8 ta 4 o‘rinli stol bor. Bir vaqtda necha kishi ovqatlana oladi?', 'В столовой 5 шестиместных и 8 четырёхместных столов. Сколько человек могут обедать одновременно?', 62, 'word'),
  Q(8, 'L harfining yuzini kataklarda toping.', 'Найди площадь буквы L в клетках.', 7, 'logic', { vis: { k: 'grid', rows: [['A..', 'A..', 'A..', 'A..', 'AAA'], ['BBBBB', '..B..', '..B..', '..B..', '..B..'], ['C..C', 'C..C', 'CCCC', 'C..C', 'C..C']], label: ['L', 'T', 'H'] } }),
  Q(8, 'H harfining yuzini kataklarda toping.', 'Найди площадь буквы H в клетках.', 12, 'logic', { vis: { k: 'grid', rows: [['A..', 'A..', 'A..', 'A..', 'AAA'], ['BBBBB', '..B..', '..B..', '..B..', '..B..'], ['C..C', 'C..C', 'CCCC', 'C..C', 'C..C']], label: ['L', 'T', 'H'] } }),
  CH(8, 'Qaysi harfning yuzi eng kichik?', 'У какой буквы площадь самая маленькая?', ['L', 'T', 'H'], 0, 'logic', { vis: { k: 'grid', rows: [['A..', 'A..', 'A..', 'A..', 'AAA'], ['BBBBB', '..B..', '..B..', '..B..', '..B..'], ['C..C', 'C..C', 'CCCC', 'C..C', 'C..C']], label: ['L', 'T', 'H'] } }),
]);
const RAIN = { k: 'chart', step: 5, max: 30, unit: L('mm', 'мм'), data: [[L('yanvar', 'январь'), 20], [L('mart', 'март'), 30], [L('avgust', 'август'), 5], [L('noyabr', 'ноябрь'), 25]] };
ADD(1, 18, [
  Q(1, 'Qonuniyatni toping: 1, 12, 123, 1 234, 12 345, … Keyingi sonni yozing.', 'Найди закономерность: 1, 12, 123, 1 234, 12 345, … Запиши следующее число.', 123456, 'logic'),
  Q(1, 'Qonuniyatni toping: 9, 90, 908, 9 080, 90 807, … Keyingi sonni yozing.', 'Найди закономерность: 9, 90, 908, 9 080, 90 807, … Запиши следующее число.', 908070, 'logic'),
  Q(1, 'Qonuniyatni toping: 13, 35, 57, 79, 911, 1 113, … Keyingi sonni yozing.', 'Найди закономерность: 13, 35, 57, 79, 911, 1 113, … Запиши следующее число.', 1315, 'logic', { hint: L('Ketma-ket toq sonlar juftlab yozilgan: 1-3, 3-5, 5-7, …', 'Подряд записаны пары соседних нечётных чисел: 1-3, 3-5, 5-7, …') }),
  Q(2, '“Olti ming ellik yetti” sonini raqamlar bilan yozing.', 'Запиши цифрами: «шесть тысяч пятьдесят семь».', 6057, 'readwrite'),
  Q(2, '“Sakson bir ming bir yuz o‘ttiz” sonini raqamlar bilan yozing.', 'Запиши цифрами: «восемьдесят одна тысяча сто тридцать».', 81130, 'readwrite'),
  Q(2, '“Uch ming yetti” sonini raqamlar bilan yozing.', 'Запиши цифрами: «три тысячи семь».', 3007, 'readwrite'),
  X(2, '80 000 + 1 000 + 100 + 30', 'expand'),
  CH(7, 'Diagramma bo‘yicha qaysi oyda yog‘ingarchilik eng kam bo‘lgan?', 'В каком месяце по диаграмме выпало меньше всего осадков?', [L('yanvar', 'январь'), L('mart', 'март'), L('avgust', 'август'), L('noyabr', 'ноябрь')], 2, 'logic', { vis: RAIN }),
  CH(7, 'Qaysi oyda yog‘ingarchilik eng ko‘p bo‘lgan?', 'В каком месяце осадков было больше всего?', [L('yanvar', 'январь'), L('mart', 'март'), L('avgust', 'август'), L('noyabr', 'ноябрь')], 1, 'logic', { vis: RAIN }),
  Q(7, 'Shu to‘rt oyda jami necha millimetr yog‘ingarchilik yog‘gan?', 'Сколько всего миллиметров осадков выпало за эти четыре месяца?', 80, 'add100', { unit: mm, vis: RAIN }),
  CH(8, 'Sol 65 kg gacha ko‘taradi. Jasur 30 kg, Akmal 32 kg, Sardor 36 kg. Qaysi ikki bola solga birga chiqa oladi?', 'Плот выдерживает до 65 кг. Жасур 30 кг, Акмаль 32 кг, Сардор 36 кг. Какие два мальчика могут плыть вместе?', [L('Jasur va Sardor', 'Жасур и Сардор'), L('Akmal va Sardor', 'Акмаль и Сардор'), L('Jasur va Akmal', 'Жасур и Акмаль'), L('hech qaysi ikkitasi', 'никакие двое')], 2, 'logic'),
  Q(8, 'Uchala bola narigi qirg‘oqqa o‘tishi uchun sol daryoni kamida necha marta kesib o‘tadi?', 'Сколько раз (самое меньшее) плот пересечёт реку, чтобы все трое переправились?', 5, 'logic', { hint: L('Jasur va Akmal o‘tadi → Jasur qaytadi → Sardor o‘tadi → Akmal qaytadi → Jasur va Akmal o‘tadi.', 'Жасур и Акмаль плывут → Жасур возвращается → Сардор плывёт → Акмаль возвращается → Жасур и Акмаль плывут.') }),
]);
ADD(1, 19, [
  Q(1, 'Modelda 3 548 soni tasvirlangan. Undan 1 225 ni ayiring.', 'На модели число 3 548. Вычти из него 1 225.', 2323, 'subbig', { vis: { k: 'blocks', n: 3548 } }),
  X(7, '1 224 + 2 178 − 1 335', 'addbig'), X(7, '5 620 − 797 + 2 670', 'subbig'), X(7, '3 · 8 : 4', 'order'), X(7, '45 : 5 · 7', 'order'),
]);
const N20 = [3206, 1599, 4001, 8000, 9005, 7500, 3000, 8365, 9999];
ADD(1, 20, [
  PK(1, 'Minglar xonasida 8 raqami turgan sonlarni belgilang.', 'Отметь числа, у которых в разряде тысяч стоит 8.', N20, [3, 7], 'pv'),
  PK(1, 'Yozuvida 0 raqami bor sonlarni belgilang.', 'Отметь числа, в записи которых есть цифра 0.', N20, [0, 2, 3, 4, 5, 6], 'pv'),
  PK(1, 'Yaxlit minglarni belgilang.', 'Отметь круглые тысячи.', N20, [3, 6], 'round'),
  PK(1, 'Yaxlit minglikka qo‘shni (undan 1 ta kam yoki ko‘p) sonlarni belgilang.', 'Отметь числа, соседние с круглыми тысячами (на 1 меньше или больше).', N20, [2, 8], 'round'),
  Q(8, 'Xaritada Toshkentdan O‘shgacha yo‘l siniq chiziq bilan chizilgan: 5 cm, 3 cm, 2 cm, 4 cm va 6 cm. Siniq chiziq uzunligi necha santimetr?', 'На карте дорога от Ташкента до Оша — ломаная: 5 см, 3 см, 2 см, 4 см и 6 см. Какова длина ломаной в сантиметрах?', 20, 'length', { unit: cm, vis: { k: 'svg', w: 440, hh: 120, s: '<polyline points="15,30 130,95 175,25 195,80 295,40 425,85" fill="none" stroke="#24304A" stroke-width="3"/>' + [[15, 30], [130, 95], [175, 25], [195, 80], [295, 40], [425, 85]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#24304A"/>`).join('') + svgT(60, 80, '5 cm', 'cn') + svgT(140, 50, '3 cm', 'cn') + svgT(202, 50, '2 cm', 'cn') + svgT(250, 78, '4 cm', 'cn') + svgT(368, 50, '6 cm', 'cn') + svgT(38, 18, 'Toshkent', 'cn') + svgT(415, 108, 'O‘sh', 'cn') } }),
  Q(8, 'Xaritadagi 1 cm haqiqatda 20 km ni bildiradi. 20 cm li yo‘lning haqiqiy uzunligi necha kilometr?', 'На карте 1 см — это 20 км. Какова настоящая длина дороги в 20 см (в километрах)?', 400, 'mulround'),
]);
const NAQSH = { k: 'grid', cell: 24, rows: ['EEEEEEE', 'ECCCCCE', 'ECBBBCE', 'ECCCCCE', 'EEEEEEE'], colors: { E: '#7A3FE0', C: '#FF8FC0', B: '#4CB944' } };
ADD(1, 21, [
  CH(4, 'Naqshda qaysi rang eng katta yuzni egallaydi?', 'Какой цвет занимает в узоре самую большую площадь?', [L('binafsha', 'фиолетовый'), L('pushti', 'розовый'), L('yashil', 'зелёный')], 0, 'logic', { vis: NAQSH }),
  Q(4, 'Pushti kataklar yashil kataklardan nechtaga ko‘p?', 'На сколько розовых клеток больше, чем зелёных?', 9, 'logic', { vis: NAQSH }),
  Q(4, 'Naqshning umumiy yuzini kataklarda toping.', 'Найди общую площадь узора в клетках.', 35, 'logic', { vis: NAQSH }),
  Q(8, 'Naqsh kvadrat va beshburchaklardan iborat, jami uchlari 37 ta. Agar beshburchaklar 5 ta bo‘lsa, kvadratlar nechta?', 'Узор состоит из квадратов и пятиугольников, всего у них 37 вершин. Если пятиугольников 5, сколько квадратов?', 3, 'logic'),
  Q(8, 'Shu masalaning nechta turli yechimi bor (kvadratlar va beshburchaklar soni)?', 'Сколько разных решений у этой задачи (число квадратов и пятиугольников)?', 2, 'logic', { hint: L('4 · k + 5 · b = 37: b = 1, k = 8 yoki b = 5, k = 3.', '4 · к + 5 · п = 37: п = 1, к = 8 или п = 5, к = 3.') }),
]);
ADD(1, 22, [
  CH(1, 'Qo‘shishning guruhlash xossasi: (a + b) + c = ?', 'Сочетательное свойство сложения: (a + b) + c = ?', ['a + (b + c)', 'a − (b + c)', '(a + b) · c', 'a + b − c'], 0, 'addbig'),
  CH(1, 'Sondan yig‘indini ayirish: a − (b + c) = ?', 'Вычитание суммы из числа: a − (b + c) = ?', ['a − b + c', 'a + b − c', 'a − b − c', '(a − b) + c'], 2, 'subbig'),
  X(1, '(2 700 + 600) + 400', 'addbig'), X(1, '3 500 − (500 + 900)', 'subbig'),
  Q(6, 'Bir xil qutilar burchakka taxlangan: pastki qatlamda 6 ta, o‘rta qatlamda 3 ta, tepada 1 ta. Jami nechta quti ishlatilgan?', 'Одинаковые коробки сложены в углу: в нижнем слое 6, в среднем 3, наверху 1. Сколько всего коробок?', 10, 'logic'),
]);
ADD(1, 23, [
  Q(1, '80 999 sonidan keyin keladigan sonni yozing.', 'Запиши число, следующее за 80 999.', 81000, 'readwrite'),
  Q(1, '500 000 sonidan oldin keladigan sonni yozing.', 'Запиши число, предшествующее 500 000.', 499999, 'readwrite'),
  Q(1, '73 509 sonidan keyin keladigan sonni yozing.', 'Запиши число, следующее за 73 509.', 73510, 'readwrite'),
  CH(1, '5 360 sonida qaysi xona birliklari yo‘q?', 'Единиц какого разряда нет в числе 5 360?', [L('birlar', 'единиц'), L('o‘nlar', 'десятков'), L('yuzlar', 'сотен'), L('minglar', 'тысяч')], 0, 'pv'),
  TM(8, 'Sayyohlar 9:20 da yo‘lga chiqib, 13:40 da dam olishga to‘xtashdi. Dam olishgacha qancha vaqt yurishgan?', 'Туристы вышли в 9:20 и в 13:40 остановились на привал. Сколько времени они шли до привала?', [4, 20]),
  TM(8, 'Bir soat dam olib, 14:40 da yana yo‘lga tushishdi va 18:55 da lagerga yetib kelishdi. Dam olishdan keyin qancha vaqt yurishgan?', 'Отдохнув час, в 14:40 они пошли дальше и в 18:55 пришли в лагерь. Сколько времени они шли после привала?', [4, 15]),
]);
ADD(1, 26, [
  Q(6, 'Jasurning jamg‘armasida qancha pul bor?', 'Сколько денег в копилке у Жасура?', 25000, 'money', { unit: som, vis: { k: 'money', notes: [[10000, 2], [1000, 5]] } }),
  Q(6, 'Sardorning jamg‘armasida qancha pul bor?', 'Сколько денег в копилке у Сардора?', 132000, 'money', { unit: som, vis: { k: 'money', notes: [[100000, 1], [10000, 3], [1000, 2]] } }),
  Q(6, 'Akmalning jamg‘armasida qancha pul bor?', 'Сколько денег в копилке у Акмаля?', 210000, 'money', { unit: som, vis: { k: 'money', notes: [[100000, 2], [10000, 1]] } }),
  Q(7, '3 ta albom va 1 quti bo‘yoq 52 000 so‘m, 2 ta albom va 1 quti bo‘yoq 40 000 so‘m turadi. Bitta albom necha so‘m?', '3 альбома и 1 коробка красок стоят 52 000 сумов, а 2 альбома и 1 коробка красок — 40 000 сумов. Сколько стоит один альбом?', 12000, 'money', { unit: som, hint: L('Ikki xaridning farqi — aynan bitta albom.', 'Разница двух покупок — ровно один альбом.') }),
  Q(7, 'Shu shartlarda bitta albom va bir quti bo‘yoq birgalikda necha so‘m turadi?', 'Сколько при этих условиях стоят вместе один альбом и одна коробка красок?', 28000, 'money', { unit: som }),
]);
const ALG27 = { k: 'svg', w: 420, hh: 150, s: '<path d="M210 30 L270 52 L210 74 L150 52Z" fill="#FFF5D1" stroke="#E6A100" stroke-width="2"/>' + svgT(210, 58, 'x < 900 ?', 'cn') + '<path d="M150 52 H80 V80 M270 52 H340 V80 M80 126 V140 H180 M340 126 V140 H240" fill="none" stroke="#6B7A99" stroke-width="2"/>' + svgT(100, 44, 'ha', 'cn') + svgT(320, 44, 'yo‘q', 'cn') + '<rect x="40" y="80" width="80" height="22" rx="5" fill="#E4F3FF"/><rect x="40" y="104" width="80" height="22" rx="5" fill="#E4F3FF"/><rect x="300" y="80" width="80" height="22" rx="5" fill="#FFE4EF"/><rect x="300" y="104" width="80" height="22" rx="5" fill="#FFE4EF"/><rect x="180" y="128" width="60" height="22" rx="5" fill="#F3ECFF"/>' + svgT(80, 96, '+ 124', 'cn') + svgT(80, 120, '· 100', 'cn') + svgT(340, 96, '− 657', 'cn') + svgT(340, 120, '· 10', 'cn') + svgT(210, 144, 'y', 'cn') + svgT(210, 16, 'x', 'cn') };
ADD(1, 27, [
  Q(5, 'Algoritm bo‘yicha x = 254 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 254.', 37800, 'mul10', { vis: ALG27 }),
  Q(5, 'Algoritm bo‘yicha x = 816 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 816.', 94000, 'mul10', { vis: ALG27 }),
  Q(5, 'Algoritm bo‘yicha x = 942 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 942.', 2850, 'mul10', { vis: ALG27 }),
  Q(5, 'Algoritm bo‘yicha x = 1 006 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 1 006.', 3490, 'mul10', { vis: ALG27 }),
  Q(6, 'Madinaning jamg‘armasida 1 000 so‘mlikdan 38 ta, 10 000 so‘mlikdan 12 ta va 100 000 so‘mlikdan 7 ta kupyura bor. Jami qancha pul yig‘ilgan?', 'В копилке Мадины 38 купюр по 1 000, 12 купюр по 10 000 и 7 купюр по 100 000 сумов. Сколько всего денег?', 858000, 'money', { unit: som, vis: { k: 'chart', step: 5, max: 40, data: [[L('1 000', '1 000'), 38], [L('10 000', '10 000'), 12], [L('100 000', '100 000'), 7]] } }),
  Q(7, 'Ona tufli uchun 3 ta 100 000 so‘mlik, 3 ta 10 000 so‘mlik va 4 ta 1 000 so‘mlik kupyura to‘ladi. Tufli necha so‘m turadi?', 'За туфли мама отдала 3 купюры по 100 000, 3 по 10 000 и 4 по 1 000 сумов. Сколько стоят туфли?', 334000, 'money', { unit: som, vis: { k: 'money', notes: [[100000, 3], [10000, 3], [1000, 4]] } }),
]);
ADD(1, 28, [
  X(1, '78 · 10', 'mul10'), X(1, '32 · 100', 'mul10'), X(1, '129 · 10', 'mul10'), X(1, '11 · 1 000', 'mul10'),
  X(1, '780 : 10', 'div10'), X(1, '3 200 : 100', 'div10'), X(1, '11 000 : 1 000', 'div10'),
  Q(5, '10 ta koptok solingan quti 96 000 so‘m turadi. Bitta koptok necha so‘m?', 'Коробка с 10 мячами стоит 96 000 сумов. Сколько стоит один мяч?', 9600, 'div10', { unit: som }),
  Q(5, '100 ta xaltachali choy solingan quti 37 000 so‘m turadi. Bitta xaltacha necha so‘m?', 'Коробка со 100 пакетиками чая стоит 37 000 сумов. Сколько стоит один пакетик?', 370, 'div10', { unit: som }),
  Q(5, '1 000 ta qog‘oz qisqich solingan quti 75 000 so‘m turadi. Bitta qisqich necha so‘m?', 'Коробка с 1 000 скрепок стоит 75 000 сумов. Сколько стоит одна скрепка?', 75, 'div10', { unit: som }),
]);
const SHOPS = { k: 'grid', cell: 18, rows: [['AAAAA...', 'AAAAA...', 'AAAAA...', 'AAAAAAAA', 'AAAAAAAA', 'AAAAAAAA', 'AAAAAAAA', 'AAAAAAAA'], ['BBBBBBBBB', 'BBBBBBBBB', '.BBBBBBB.', '.BBBBBBB.', '.BBBBBBB.', '.BBBBBBB.', '.BBBBBBB.', '.BBBBBBB.']], label: ['1', '2'] };
const RULE9 = { k: 'svg', w: 420, hh: 110, s: [[6, 4, 2, 7], [5, 1, 5, 3], [4, 3, 6, 9], [8, 6, 4, 8], [7, 2, '?', 4]].map(([t, a, b, d], i) => { const x = 45 + i * 82; return `<rect x="${x - 14}" y="4" width="28" height="26" rx="5" fill="#fff" stroke="#3EA6F5" stroke-width="2"/><rect x="${x - 30}" y="36" width="60" height="30" rx="5" fill="${b === '?' ? '#F3ECFF' : '#fff'}" stroke="#3EA6F5" stroke-width="2"/><rect x="${x - 14}" y="72" width="28" height="26" rx="5" fill="#fff" stroke="#3EA6F5" stroke-width="2"/>` + svgT(x, 24, t, 'lbl sm') + svgT(x - 13, 58, a, 'lbl sm') + svgT(x + 13, 58, b, 'lbl sm') + svgT(x, 92, d, 'lbl sm'); }).join('') };
ADD(1, 28, [
  Q(8, '1-do‘kon sxemasining yuzini kataklarda toping.', 'Найди площадь схемы 1-го магазина в клетках.', 55, 'logic', { vis: SHOPS }),
  Q(8, '2-do‘kon sxemasining yuzini kataklarda toping.', 'Найди площадь схемы 2-го магазина в клетках.', 60, 'logic', { vis: SHOPS }),
  CH(8, 'Qaysi do‘konning yuzi katta?', 'У какого магазина площадь больше?', [L('1-do‘kon', '1-й магазин'), L('2-do‘kon', '2-й магазин'), L('teng', 'равны')], 1, 'logic', { vis: SHOPS }),
  Q(9, 'Qonuniyatni toping: so‘roq belgisi o‘rnida qanday raqam bo‘lishi kerak?', 'Найди закономерность: какая цифра должна быть вместо знака вопроса?', 8, 'logic', { vis: RULE9, hint: L('Tepadagi va pastdagi sonni ko‘paytiring: 6 · 7 = 42.', 'Перемножь верхнее и нижнее числа: 6 · 7 = 42.') }),
]);
const SHOP29 = { k: 'chart', step: 2000, max: 22000, unit: som, data: [[L('sut', 'молоко'), 16000], [L('yog‘', 'масло'), 22000], [L('qalampir', 'перец'), 20000], [L('olma', 'яблоки'), 18000], [L('uzum', 'виноград'), 8000]] };
ADD(1, 29, [
  X(1, '6 000 : 10', 'div10'), X(1, '6 · 1 000', 'mul10'), X(1, '600 : 100', 'div10'), X(1, '600 : 10', 'div10'),
  CH(1, 'Mevalar kartochkasida: papayya — 6, mango — 60, guava — 600, lichi — 6 000. “6 000 : 10” ifodasi qaysi mevaga mos?', 'На карточках: папайя — 6, манго — 60, гуава — 600, личи — 6 000. Какому фрукту соответствует «6 000 : 10»?', [L('papayya', 'папайя'), L('mango', 'манго'), L('guava', 'гуава'), L('lichi', 'личи')], 2, 'div10'),
  Q(6, 'Kvadrat shaklidagi qutining tomoni uzunligi 10 cm. Uning perimetrini toping.', 'Сторона квадратной коробки 10 см. Найди её периметр.', 40, 'perim', { unit: cm, vis: { k: 'rect', a: 10, b: 10 } }),
  CH(8, 'Diagrammaga qarang. Qaysi mahsulot eng arzon?', 'Посмотри на диаграмму. Какой товар самый дешёвый?', [L('sut', 'молоко'), L('yog‘', 'масло'), L('olma', 'яблоки'), L('uzum', 'виноград')], 3, 'money', { vis: SHOP29 }),
  CH(8, 'Qaysi mahsulot eng qimmat?', 'Какой товар самый дорогой?', [L('sut', 'молоко'), L('yog‘', 'масло'), L('qalampir', 'перец'), L('olma', 'яблоки')], 1, 'money', { vis: SHOP29 }),
  Q(8, 'Diagramma bo‘yicha beshala mahsulot xaridining umumiy narxini toping.', 'По диаграмме найди общую стоимость покупки всех пяти товаров.', 84000, 'money', { unit: som, vis: SHOP29 }),
]);
ADD(1, 30, [
  X(6, '(43 + 57) · 28', 'assoc'), X(6, '(5 · 2) · 9', 'assoc'), X(6, '54 · (1 276 − 276)', 'assoc'), X(6, '562 · (70 : 7)', 'assoc'),
  X(10, '2 · 10', 'mul10'), X(10, '734 · 10', 'mul10'), X(10, '3 · 100', 'mul10'), X(10, '22 · 100', 'mul10'), X(10, '5 · (6 · 2)', 'assoc'), X(10, '(9 · 2) · 5', 'assoc'),
]);
ADD(1, 31, [
  Q(7, 'Servizda jami 65 ta predmet bor: 22 ta piyola, 25 ta likopcha, qolganlari — kosalar va choynaklar, ular teng miqdorda. Kosalar nechta?', 'В сервизе 65 предметов: 22 пиалы, 25 тарелок, остальные — косы и чайники, их поровну. Сколько кос?', 9, 'word', { vis: { k: 'scheme', rows: [{ name: '', parts: [['22', 22], ['25', 25], ['?', 9], ['?', 9]] }], brace: 65 } }),
  X(8, '(1 022 − 935) · (27 + 73)', 'order'), X(8, '(1 274 − 574) : (41 + 59)', 'order'),
  Q(9, 'Bitta choynak va 4 ta piyola 54 000 so‘m, bitta choynak va 2 ta vaza 50 000 so‘m turadi. Bitta choynak, ikkita piyola va bitta vazadan iborat to‘plam necha so‘m turadi?', 'Чайник и 4 пиалы стоят 54 000 сумов, а чайник и 2 вазы — 50 000 сумов. Сколько стоит набор из чайника, двух пиал и одной вазы?', 52000, 'money', { unit: som, hint: L('Ikkala xaridni qo‘shing — bu aynan ikkita shunday to‘plam.', 'Сложи обе покупки — это ровно два таких набора.') }),
]);
ADD(1, 32, [
  EQ(4, '1 113 − □ = 676', 437, 'eq'), EQ(4, '1 113 + □ = 1 241', 128, 'eq'), EQ(4, '1 460 − □ = 567', 893, 'eq'), EQ(4, '1 460 + □ = 4 223', 2763, 'eq'),
  TM(6, 'Sardor uy vazifasini 15:35 da boshlab, 16:45 da tugatdi. U vazifani qancha vaqtda bajargan?', 'Сардор начал делать уроки в 15:35 и закончил в 16:45. За какое время он их сделал?', [1, 10], { vis: { k: 'clock', times: ['15:35', '16:45'], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] } }),
  TM(6, 'Jasur uy vazifasini 16:10 da boshlab, 17:25 da tugatdi. U vazifani qancha vaqtda bajargan?', 'Жасур начал делать уроки в 16:10 и закончил в 17:25. За какое время он их сделал?', [1, 15], { vis: { k: 'clock', times: ['16:10', '17:25'], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] } }),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 347 + 2*8 = 615.', 'Найди цифру вместо звёздочки: 347 + 2*8 = 615.', 6, 'addbig'),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 9*2 − 275 = 627.', 'Найди цифру вместо звёздочки: 9*2 − 275 = 627.', 0, 'subbig'),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 1 8*5 + 1 978 = 3 843.', 'Найди цифру вместо звёздочки: 1 8*5 + 1 978 = 3 843.', 6, 'addbig'),
]);
ADD(1, 33, [
  Q(1, 'Rasmda qancha pul bor?', 'Сколько денег на рисунке?', 200000, 'money', { unit: som, vis: { k: 'money', notes: [[100000, 2]] } }),
  Q(1, 'Rasmda qancha pul bor?', 'Сколько денег на рисунке?', 50000, 'money', { unit: som, vis: { k: 'money', notes: [[10000, 5]] } }),
  Q(1, 'Rasmda qancha pul bor?', 'Сколько денег на рисунке?', 200000, 'money', { unit: som, vis: { k: 'money', notes: [[50000, 4]] } }),
  X(5, '80 + 630 + 70 + 720', 'add1000'), X(5, '123 + 289 + 177 + 11', 'add1000'), X(5, '(1 670 + 380) − 670', 'addbig'), X(5, '(405 + 597) − 97', 'addbig'), X(5, '700 − 142 − 158', 'add1000'), X(5, '630 − 180 − 220', 'add1000'),
  CH(9, '1 2 3 4 5 6 7 8 9 raqamlari orasiga 3 ta belgi qo‘yildi. Qaysi ifodaning qiymati 100 ga teng?', 'Между цифрами 1 2 3 4 5 6 7 8 9 поставили 3 знака. Значение какого выражения равно 100?', ['123 + 45 − 67 − 89', '123 − 45 − 67 + 89', '12 + 345 − 67 − 89', '123 − 4 − 5 − 6789'], 1, 'logic'),
]);
const BREAKF = { k: 'table', rows: [[L('nonushta', 'завтрак'), L('o‘quvchilar', 'учеников')], [L('kolbasali quymoq', 'омлет с колбасой'), 66], [L('buterbrod', 'бутерброд'), 15], [L('bo‘tqa', 'каша'), 22], [L('tvorog', 'творог'), 32], [L('sariyog‘li bulochka', 'булочка с маслом'), 27]] };
ADD(1, 34, [
  CH(1, '70 000 sonida 7 raqami qaysi xonada turibdi?', 'В каком разряде стоит цифра 7 в числе 70 000?', [L('minglar', 'тысяч'), L('o‘n minglar', 'десятков тысяч'), L('yuz minglar', 'сотен тысяч'), L('yuzlar', 'сотен')], 1, 'pv'),
  CH(1, '7 000 sonida 7 raqami qaysi xonada turibdi?', 'В каком разряде стоит цифра 7 в числе 7 000?', [L('minglar', 'тысяч'), L('o‘n minglar', 'десятков тысяч'), L('o‘nlar', 'десятков'), L('yuzlar', 'сотен')], 0, 'pv'),
  Q(1, '70 000 soni 70 sonidan necha marta katta?', 'Во сколько раз число 70 000 больше числа 70?', 1000, 'div10'),
  Q(6, 'So‘rovnoma jadvaliga qarang. Bo‘tqa va buterbrodni birgalikda necha nafar o‘quvchi tanladi?', 'Посмотри на таблицу опроса. Сколько учеников вместе выбрали кашу и бутерброд?', 37, 'word', { vis: BREAKF }),
  CH(6, 'Qaysi taom eng ommabop?', 'Какое блюдо самое популярное?', [L('bo‘tqa', 'каша'), L('tvorog', 'творог'), L('kolbasali quymoq', 'омлет с колбасой'), L('buterbrod', 'бутерброд')], 2, 'compare', { vis: BREAKF }),
  Q(6, 'Aziza jami necha nafar o‘quvchi bilan so‘rovnoma o‘tkazgan?', 'Сколько всего учеников опросила Азиза?', 162, 'add1000', { vis: BREAKF }),
  Q(9, 'Rezavorlar 20 kg. Mevalar rezavorlardan 2 marta ko‘p. Rezavorlar sabzavotlardan 60 kg kam. Jami necha kilogramm mahsulot bor?', 'Ягод 20 кг. Фруктов в 2 раза больше, чем ягод. Ягод на 60 кг меньше, чем овощей. Сколько всего килограммов продуктов?', 140, 'word', { unit: kg, vis: { k: 'scheme', rows: [{ name: L('sabzavot', 'овощи'), parts: [['?', 80]] }, { name: L('meva', 'фрукты'), parts: [['?', 40]] }, { name: L('rezavor', 'ягоды'), parts: [['20', 20]] }], brace: '?' } }),
  CH(10, '5, 1, 2, 0, 6, 8, 4, 9, 3, 7 — sonlar qanday qonuniyat bilan yozilgan?', '5, 1, 2, 0, 6, 8, 4, 9, 3, 7 — по какому правилу записаны числа?', [L('o‘sish tartibida', 'по возрастанию'), L('nomlari alifbo tartibida (besh, bir, ikki, nol…)', 'их узбекские названия идут по алфавиту (besh, bir, ikki, nol…)'), L('juft va toq almashib', 'чётные и нечётные чередуются'), L('har biri oldingisidan 4 ta kam', 'каждое на 4 меньше предыдущего')], 1, 'logic'),
  X(12, '75 · 10', 'mul10'), X(12, '20 · 70', 'mulround'), X(12, '100 · 3', 'mul10'), X(12, '60 · 90', 'mulround'), X(12, '5 · (7 · 2)', 'assoc'), X(12, '(8 · 2) · 5', 'assoc'),
]);
ADD(1, 35, [
  Q(6, '4 m 2 dm 7 cm + 4 m 8 dm 6 cm − 5 m 8 dm 7 cm. Javobni santimetrda yozing.', '4 м 2 дм 7 см + 4 м 8 дм 6 см − 5 м 8 дм 7 см. Запиши ответ в сантиметрах.', 326, 'length', { unit: cm }),
  Q(6, '9 dm 3 cm 1 mm − 6 dm 4 cm 3 mm + 2 dm 1 cm 8 mm. Javobni millimetrda yozing.', '9 дм 3 см 1 мм − 6 дм 4 см 3 мм + 2 дм 1 см 8 мм. Запиши ответ в миллиметрах.', 506, 'length', { unit: mm }),
  Q(8, 'To‘g‘ri chiziqda A, B, C, D nuqtalar ketma-ket joylashgan: AB = 1 cm, BC = 2 cm, CD = 4 cm. AD kesmaning uzunligini toping.', 'На прямой подряд отмечены точки A, B, C, D: AB = 1 см, BC = 2 см, CD = 4 см. Найди длину отрезка AD.', 7, 'length', { unit: cm, vis: { k: 'svg', w: 400, hh: 70, s: '<path d="M30 40 H370" stroke="#e76f51" stroke-width="5"/>' + [[30, 'A'], [78, 'B'], [175, 'C'], [370, 'D']].map(([x, t]) => `<circle cx="${x}" cy="40" r="6" fill="#264653"/>` + svgT(x, 24, t, 'cn')).join('') + svgT(54, 62, '1', 'cn') + svgT(126, 62, '2', 'cn') + svgT(272, 62, '4', 'cn') } }),
  Q(8, 'Agar nuqtalar istalgan tartibda joylashishi mumkin bo‘lsa (AB = 1 cm, BC = 2 cm, CD = 4 cm), AD uchun nechta turli uzunlik hosil bo‘ladi?', 'Если точки могут стоять в любом порядке (AB = 1 см, BC = 2 см, CD = 4 см), сколько разных длин может получиться у AD?', 4, 'logic', { hint: L('7, 5, 3 va 1 cm.', '7, 5, 3 и 1 см.') }),
  Q(9, 'Rasmda jami nechta kvadrat bor? (Katta va kichiklarini ham sanang.)', 'Сколько всего квадратов на рисунке? (Считай и большие, и маленькие.)', 5, 'logic', { vis: { k: 'grid', cell: 40, rows: ['..', '..'] } }),
  Q(9, 'Bu rasmda jami nechta kvadrat bor?', 'А сколько всего квадратов на этом рисунке?', 14, 'logic', { vis: { k: 'grid', cell: 34, rows: ['...', '...', '...'] }, hint: L('1×1 — 9 ta, 2×2 — 4 ta, 3×3 — 1 ta.', '1×1 — 9, 2×2 — 4, 3×3 — 1.') }),
]);
ADD(1, 36, [
  Q(8, 'Bo‘yi 8 cm va eni 4 cm bo‘lgan to‘g‘ri to‘rtburchakning perimetrini toping.', 'Найди периметр прямоугольника длиной 8 см и шириной 4 см.', 24, 'perim', { unit: cm, vis: { k: 'rect', a: 8, b: 4 } }),
  Q(8, 'Shu to‘rtburchakning har bir tomoni 2 marta kamaytirildi. Yangi to‘rtburchakning perimetrini toping.', 'Каждую сторону этого прямоугольника уменьшили в 2 раза. Найди периметр нового прямоугольника.', 12, 'perim', { unit: cm, vis: { k: 'rect', a: 4, b: 2 } }),
  Q(8, 'Birinchi to‘rtburchakning perimetri ikkinchisinikidan necha marta katta?', 'Во сколько раз периметр первого прямоугольника больше периметра второго?', 2, 'perim'),
  X(11, '40 : 2', 'divround'), X(11, '160 : 2', 'divround'), X(11, '420 : 6', 'divround'), X(11, '490 : 7', 'divround'), X(11, '1 800 : 6', 'divround'), X(11, '3 600 : 9', 'divround'), X(11, '9 000 : 3', 'divround'), X(11, '8 000 : 8', 'divround'),
]);
const RUN37 = { k: 'chart', step: 1, max: 7, unit: L('s', 'с'), data: [['Aziza', 6], ['Sardor', 5], ['Madina', 6], ['Umida', 7], ['Jasur', 6], ['Akmal', 6]] };
ADD(1, 37, [
  PK(1, 'Qiymati 80 ga teng bo‘lgan barcha ifodalarni belgilang.', 'Отметь все выражения, значение которых равно 80.', ['6 000 : 3', '20 · 4', '720 : 9', '1 600 : 4', '200 · 2', '50 · 6', '40 · 50'], [1, 2], 'divround'),
  CH(1, 'Qaysi ifoda juftsiz qoldi: 6 000 : 3, 20 · 4, 720 : 9, 1 600 : 4, 200 · 2, 50 · 6, 40 · 50?', 'Какое выражение осталось без пары: 6 000 : 3, 20 · 4, 720 : 9, 1 600 : 4, 200 · 2, 50 · 6, 40 · 50?', ['6 000 : 3', '1 600 : 4', '50 · 6', '40 · 50'], 2, 'mulround'),
  TM(5, 'Suzuvchilar mashg‘uloti soat ko‘rsatgan vaqtda boshlanadi va 2 soat davom etadi. U soat nechada tugaydi?', 'Тренировка пловцов начинается во время, которое показывают часы, и длится 2 часа. Во сколько она закончится?', [12, 10], { vis: { k: 'clock', times: ['10:10'] } }),
  TM(5, 'Kurashchilar mashg‘uloti soat ko‘rsatgan vaqtda boshlanadi va 2 soat davom etadi. U soat nechada tugaydi?', 'Тренировка борцов начинается во время, которое показывают часы, и длится 2 часа. Во сколько она закончится?', [10, 20], { vis: { k: 'clock', times: ['8:20'] } }),
  TM(5, 'Gimnastlar mashg‘uloti soat ko‘rsatgan vaqtda boshlanadi va 2 soat davom etadi. U soat nechada tugaydi?', 'Тренировка гимнастов начинается во время, которое показывают часы, и длится 2 часа. Во сколько она закончится?', [13, 30], { vis: { k: 'clock', times: ['11:30'] } }),
  CH(8, 'Diagrammaga qarang: 30 metrga kim hammadan tez yugurgan?', 'Посмотри на диаграмму: кто быстрее всех пробежал 30 метров?', ['Aziza', 'Sardor', 'Umida', 'Akmal'], 1, 'compare', { vis: RUN37 }),
  CH(8, 'Kim hammadan sekin yugurgan?', 'Кто бежал медленнее всех?', ['Madina', 'Sardor', 'Umida', 'Jasur'], 2, 'compare', { vis: RUN37 }),
  Q(8, 'Necha nafar sportchi 30 metrni rosa 6 sekundda yugurib o‘tgan?', 'Сколько спортсменов пробежали 30 метров ровно за 6 секунд?', 4, 'logic', { vis: RUN37 }),
]);
ADD(1, 38, [
  Q(1, '25 → (+7) → ?', '25 → (+7) → ?', 32, 'add100', { vis: { k: 'chain', start: 25, ops: ['+ 7'] } }),
  Q(1, '130 → (−70) → ?', '130 → (−70) → ?', 60, 'add1000', { vis: { k: 'chain', start: 130, ops: ['− 70'] } }),
  Q(1, '30 → (× 20) → ?', '30 → (× 20) → ?', 600, 'mulround', { vis: { k: 'chain', start: 30, ops: ['· 20'] } }),
  CH(1, '“× 20” amaliga teskari amal qaysi?', 'Какое действие обратно действию «× 20»?', ['+ 20', '− 20', ': 20', '× 2'], 2, 'divround'),
  EQ(5, '500 · □ = 2 000', 4, 'mulround'), EQ(5, '500 : □ = 50', 10, 'divround'), EQ(5, '400 · □ = 3 600', 9, 'mulround'), EQ(5, '400 : □ = 80', 5, 'divround'),
]);
const WATER = { k: 'table', rows: [[L('nimaga', 'на что'), L('litr', 'литров')], [L('idish-tovoq yuvish', 'мытьё посуды'), 63], [L('uyni tozalash', 'уборка дома'), 52], [L('taom tayyorlash', 'приготовление еды'), 23], [L('yuvinish', 'умывание'), 43], [L('gullarni sug‘orish', 'полив цветов'), 14]] };
ADD(1, 39, [
  Q(6, 'Bidonga 2 l suv sig‘adi. Bochkaga bidondan 30 marta, chelakka esa 6 marta ko‘p suv sig‘adi. Uchala idishga jami necha litr suv sig‘adi?', 'В бидон входит 2 л воды. В бочку — в 30 раз больше, а в ведро — в 6 раз больше, чем в бидон. Сколько литров входит во все три ёмкости?', 74, 'word', { unit: lt }),
  CH(7, 'Jadvalga qarang. Eng ko‘p suv nimaga ishlatilgan?', 'Посмотри на таблицу. На что ушло больше всего воды?', [L('yuvinish', 'умывание'), L('idish-tovoq yuvish', 'мытьё посуды'), L('uyni tozalash', 'уборка дома'), L('gullarni sug‘orish', 'полив цветов')], 1, 'compare', { vis: WATER }),
  Q(7, 'Uyni tozalash va idish-tovoq yuvish uchun jami necha litr suv ishlatilgan?', 'Сколько литров воды ушло на уборку дома и мытьё посуды вместе?', 115, 'add1000', { unit: lt, vis: WATER }),
  Q(7, 'Bu oilada bir sutkada jami necha litr suv ishlatilgan?', 'Сколько всего литров воды израсходовала семья за сутки?', 195, 'add1000', { unit: lt, vis: WATER }),
  Q(9, 'Ota (80 kg) va ikki o‘g‘il (50 kg va 45 kg) daryodan o‘tishi kerak. Qayiq 100 kg gacha ko‘taradi. Hammasi narigi qirg‘oqqa o‘tishi uchun qayiq daryoni eng kamida necha marta kesib o‘tadi?', 'Отцу (80 кг) и двум сыновьям (50 кг и 45 кг) нужно переправиться через реку. Лодка выдерживает до 100 кг. Какое наименьшее число раз лодка пересечёт реку, чтобы все переправились?', 5, 'logic', { hint: L('Ikki o‘g‘il o‘tadi → biri qaytadi → ota o‘tadi → ikkinchi o‘g‘il qaytadi → ikki o‘g‘il o‘tadi.', 'Плывут оба сына → один возвращается → плывёт отец → второй сын возвращается → плывут оба сына.') }),
]);
const P40 = { k: 'grid', cell: 20, rows: [['AAAAAAAA', 'AAAAAAAA', 'AAAAAAAA'], ['BBBBB', 'BBBBB', 'BBBBB', 'BBBBB', 'BBBBB']], label: ['1', '2'] };
ADD(1, 40, [
  Q(8, '1-shaklning perimetrini katak tomonlarida toping.', 'Найди периметр 1-й фигуры в сторонах клетки.', 22, 'perim', { vis: P40 }),
  Q(8, '2-shaklning perimetrini katak tomonlarida toping.', 'Найди периметр 2-й фигуры в сторонах клетки.', 20, 'perim', { vis: P40 }),
  CH(8, 'Qaysi shaklning perimetri kattaroq?', 'У какой фигуры периметр больше?', [L('1-shakl', '1-я фигура'), L('2-shakl', '2-я фигура'), L('teng', 'равны')], 0, 'perim', { vis: P40 }),
  CH(8, 'Qaysi shaklning yuzi kattaroq?', 'А у какой фигуры больше площадь?', [L('1-shakl', '1-я фигура'), L('2-shakl', '2-я фигура'), L('teng', 'равны')], 1, 'logic', { vis: P40 }),
]);
ADD(1, 41, [
  X(1, '90 · 30', 'mulround'), EQ(1, '□ · 4 = 200', 50, 'divround'), EQ(1, '70 · □ = 350', 5, 'divround'),
  X(1, '360 : 4', 'divround'), EQ(1, '□ : 10 = 30', 300, 'mul10'), EQ(1, '720 : □ = 8', 90, 'divround'),
  CH(8, 'Qonuniyat: kalish → ishkal. Unda kalit → ?', 'Закономерность: kalish → ishkal. Тогда kalit → ?', ['itkal', 'tilak', 'litka', 'kalti'], 0, 'logic'),
  Q(8, 'Qonuniyat: 12 345 → 45 123. Unda 56 789 → ?', 'Закономерность: 12 345 → 45 123. Тогда 56 789 → ?', 89567, 'logic'),
]);
const PVC = (...d) => ({ k: 'chart', step: 1, max: 9, data: [[L('yuz ming', 'сот. тыс.'), d[0]], [L('o‘n ming', 'дес. тыс.'), d[1]], [L('ming', 'тыс.'), d[2]], [L('yuz', 'сот.'), d[3]], [L('o‘n', 'дес.'), d[4]], [L('bir', 'ед.'), d[5]]] });
ADD(1, 42, [
  Q(1, 'Diagrammada har bir xonadagi birliklar soni ko‘rsatilgan. Bu qaysi son?', 'На диаграмме показано число единиц в каждом разряде. Какое это число?', 880088, 'pv', { vis: PVC(8, 8, 0, 0, 8, 8) }),
  Q(1, 'Bu qaysi son?', 'Какое это число?', 541053, 'pv', { vis: PVC(5, 4, 1, 0, 5, 3) }),
  Q(1, 'Bu qaysi son?', 'Какое это число?', 353657, 'pv', { vis: PVC(3, 5, 3, 6, 5, 7) }),
  OR(1, [880088, 541053, 353657], 'asc'),
  Q(3, 'I do‘konga har birida 20 kg dan 9 ta yashik, II do‘konga har birida 10 kg dan 18 ta yashik keltirildi. Ikkala do‘konga jami necha kilogramm keltirilgan?', 'В I магазин привезли 9 ящиков по 20 кг, во II — 18 ящиков по 10 кг. Сколько всего килограммов привезли в оба магазина?', 360, 'word', { unit: kg, vis: { k: 'table', rows: [['', L('1 yashikda', 'в 1 ящике'), L('yashiklar', 'ящиков'), L('jami', 'всего')], [L('I do‘kon', 'I магазин'), '20 kg', 9, '?'], [L('II do‘kon', 'II магазин'), '10 kg', 18, '?']] } }),
]);
const HOUSE45 = { k: 'grid', cell: 18, rows: [['...FF...', '..FFFF..', '.FFFFFF.', 'FFFFFFFF', '.BBBBBB.', '.BB..BB.', '.BB..BB.'], ['......D.', 'D....DDD', 'DDDDDDD.', '.DDDDD..', '.D...D..', '.DD..DD.']], colors: { D: '#A0674B' }, label: ['1', '2'] };
ADD(1, 45, [
  Q(4, '1-shakl (uycha)ning yuzini kataklarda toping.', 'Найди площадь 1-й фигуры (домика) в клетках.', 34, 'logic', { vis: HOUSE45 }),
  Q(4, '2-shakl (kuchukcha)ning yuzini kataklarda toping.', 'Найди площадь 2-й фигуры (собачки) в клетках.', 23, 'logic', { vis: HOUSE45 }),
  EQ(5, '800 · □ = 1 600', 2, 'mulround'), EQ(5, '800 : □ = 20', 40, 'divround'), EQ(5, '900 · □ = 8 100', 9, 'mulround'), EQ(5, '900 : □ = 90', 10, 'divround'),
  TM(7, 'Do‘konning I smenasi 7:30 da boshlanib, 15:00 da tugaydi. I smena qancha vaqt davom etadi?', 'I смена магазина начинается в 7:30 и заканчивается в 15:00. Сколько длится I смена?', [7, 30], { vis: { k: 'clock', times: ['7:30', '15:00'], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] } }),
  TM(7, 'II smena 15:30 da boshlanib, 22:15 da tugaydi. II smena qancha vaqt davom etadi?', 'II смена начинается в 15:30 и заканчивается в 22:15. Сколько длится II смена?', [6, 45], { vis: { k: 'clock', times: ['15:30', '22:15'], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] } }),
  CH(9, 'Ketma-ket keluvchi 4 ta raqamdan ko‘paytirishga doir to‘g‘ri tenglik tuzing. Qaysi biri to‘g‘ri?', 'Из четырёх идущих подряд цифр составь верное равенство на умножение. Какое верно?', ['23 = 4 · 5', '56 = 7 · 8', '34 = 5 · 6', '67 = 8 · 9'], 1, 'tab'),
  Q(9, 'Shunday tengliklardan nechta tuzish mumkin? (Masalan, 12 = 3 · 4.)', 'Сколько таких равенств можно составить? (Например, 12 = 3 · 4.)', 2, 'logic', { hint: L('12 = 3 · 4 va 56 = 7 · 8.', '12 = 3 · 4 и 56 = 7 · 8.') }),
  Q(4, 'Sentabrda 9 756 nafar sayyoh keldi. 2 945 nafari tog‘larda, 1 783 nafari qadimiy shaharlarda, qolganlari Aydarko‘l bo‘yida dam oldi. Aydarko‘l bo‘yida necha nafar sayyoh dam olgan?', 'В сентябре приехали 9 756 туристов. 2 945 отдыхали в горах, 1 783 — в древних городах, остальные — у озера Айдаркуль. Сколько туристов отдыхало у Айдаркуля?', 5028, 'subbig'),
  X(7, '323 − (802 − 794) · 8 + 195', 'order'), X(7, '(167 + 99 − 185) : 9 + 434', 'order'), X(7, '293 − 7 000 : (87 · 5 + 565)', 'order'),
  Q(9, 'Devonbegi hovuzi sakkizburchak shaklida: ikki tomoni 25 m dan, ikki tomoni 20 m dan va to‘rtta qiya tomoni 11 m dan. Hovuz perimetri bo‘ylab yotqizilgan quvurning uzunligini toping.', 'Хауз Диванбеги имеет форму восьмиугольника: две стороны по 25 м, две по 20 м и четыре скошенные стороны по 11 м. Найди длину трубы, уложенной по периметру хауза.', 134, 'perim', { unit: mtr, vis: { k: 'svg', w: 300, hh: 170, mw: 300, s: '<path d="M90 20 H210 L250 55 V115 L210 150 H90 L50 115 V55Z" fill="#3EA6F5" stroke="#1b4f9c" stroke-width="3"/>' + svgT(150, 14, '25 m', 'cn') + svgT(276, 90, '20 m', 'cn') + svgT(252, 144, '11 m', 'cn') } }),
  COL(12, '2561+3485'), COL(12, '7300-1954'), COL(12, '2818+1819'), COL(12, '9000-1168'),
  CH(12, 'Qaysi amal TO‘G‘RI bajarilgan?', 'Какое действие выполнено ВЕРНО?', ['2 561 + 3 485 = 5 946', '7 300 − 1 954 = 5 346', '2 818 + 1 819 = 4 737', '9 000 − 1 168 = 7 342'], 1, 'subbig'),
  Q(13, 'Maktab uchun har biri 3 000 so‘mdan 90 ta faxriy yorliq va har biri 20 000 so‘mdan 90 ta fotoramka sotib olish kerak. Jami qancha pul to‘lash kerak?', 'Для школы нужно купить 90 грамот по 3 000 сумов и 90 фоторамок по 20 000 сумов. Сколько всего нужно заплатить?', 2070000, 'mulround', { unit: som }),
  CM(14, 80200, 82000), CM(14, 7230, 7235), CM(14, 350000, 53000), CM(14, 11100, 10111),
  X(15, '389 + 376', 'add1000'), X(15, '2 320 + 2 760', 'addbig'), X(15, '6 147 + 1 995', 'addbig'), X(15, '3 013 − 984', 'subbig'), X(15, '8 107 − 3 386', 'subbig'), X(15, '2 280 − 1 987', 'subbig'),
  Q(16, 'Madina 8 metr qizil tasma uchun 40 000 so‘m to‘ladi. Qizil tasmaning 1 metri necha so‘m?', 'За 8 метров красной ленты Мадина заплатила 40 000 сумов. Сколько стоит 1 метр красной ленты?', 5000, 'divround', { unit: som }),
  Q(16, '3 metr oq tasma uchun 27 000 so‘m to‘landi. Oq tasmaning 1 metri necha so‘m?', 'За 3 метра белой ленты заплатили 27 000 сумов. Сколько стоит 1 метр белой ленты?', 9000, 'divround', { unit: som }),
  EQ(17, '(55 + 145) · □ = 1 800', 9, 'eq'), EQ(17, '(4 916 − 1 916) : □ = 60', 50, 'eq'),
  X(18, '245 + 40 · 4', 'order'), X(18, '1 876 − 270 : 30', 'order'), X(18, '(928 − 728) · 6', 'order'), X(18, '(177 + 223) · 7', 'order'),
  Q(19, 'Kvadratning tomoni 400 cm. Perimetrini toping.', 'Сторона квадрата 400 см. Найди периметр.', 1600, 'perim', { unit: cm }),
  Q(19, 'Teng tomonli uchburchakning tomoni 50 cm. Perimetrini toping.', 'Сторона равностороннего треугольника 50 см. Найди периметр.', 150, 'perim', { unit: cm }),
  Q(19, 'Muntazam oltiburchakning tomoni 80 cm. Perimetrini toping.', 'Сторона правильного шестиугольника 80 см. Найди периметр.', 480, 'perim', { unit: cm }),
  CMR(20, 'a · 4 200', 'a · 2 400', '>', 'compare'), CMR(20, '900 : x', '600 : x', '>', 'compare'), CMR(20, '625 · b', 'b · 6 250', '<', 'compare'), CMR(20, 'y : 443', 'y : 43', '<', 'compare'),
]);
/* ===================== II QISM ===================== */
const NUMS21 = [817, 1202, 940, 520, 1055, 2230, 7245, 134];
ADD(2, 1, [
  PK(1, 'Xonalarida nol bo‘lgan barcha sonlarni belgilang.', 'Отметь все числа, в записи которых есть ноль.', NUMS21.map(fmt), [1, 2, 3, 4, 5], 'pv'),
  PK(1, 'Barcha juft sonlarni belgilang.', 'Отметь все чётные числа.', NUMS21.map(fmt), [1, 2, 3, 5, 7], 'logic'),
  PK(1, 'Barcha yaxlit sonlarni belgilang.', 'Отметь все круглые числа.', NUMS21.map(fmt), [2, 3, 5], 'round'),
  Q(6, 'Kvadratning tomoni 4 dm 1 cm. Perimetrini santimetrda toping.', 'Сторона квадрата 4 дм 1 см. Найди периметр в сантиметрах.', 164, 'perim', { unit: cm, vis: { k: 'poly', n: 4, side: '4 dm 1', unit: 'cm' } }),
  Q(6, 'Teng tomonli uchburchakning tomoni 3 dm 7 cm. Perimetrini santimetrda toping.', 'Сторона равностороннего треугольника 3 дм 7 см. Найди периметр в сантиметрах.', 111, 'perim', { unit: cm, vis: { k: 'poly', n: 3, side: '3 dm 7', unit: 'cm' } }),
  Q(6, 'Muntazam oltiburchakning tomoni 2 dm 4 cm. Perimetrini santimetrda toping.', 'Сторона правильного шестиугольника 2 дм 4 см. Найди периметр в сантиметрах.', 144, 'perim', { unit: cm, vis: { k: 'poly', n: 6, side: '2 dm 4', unit: 'cm' } }),
]);
ADD(2, 2, [
  Q(3, 'n = 4 bo‘lsa, (6 + 5) · n ifodaning qiymatini toping.', 'Найди значение выражения (6 + 5) · n при n = 4.', 44, 'mulsum'),
  Q(3, 'x = 9, y = 7 bo‘lsa, (x + y) · 3 ifodaning qiymatini toping.', 'Найди значение выражения (x + y) · 3 при x = 9, y = 7.', 48, 'mulsum'),
  Q(8, '1 yashik pomidor va 3 yashik bodring birgalikda 65 kg, 3 yashik pomidor va 1 yashik bodring esa 75 kg. 2 yashik pomidor va 2 yashik bodringning birgalikdagi massasi qancha?', '1 ящик помидоров и 3 ящика огурцов вместе весят 65 кг, а 3 ящика помидоров и 1 ящик огурцов — 75 кг. Сколько весят вместе 2 ящика помидоров и 2 ящика огурцов?', 70, 'logic', { unit: kg, hint: L('Ikkalasini qo‘shsak: 4 + 4 yashik = 140 kg. Yarmi — 2 + 2 yashik.', 'Сложим оба набора: 4 + 4 ящика = 140 кг. Половина — это 2 + 2 ящика.') }),
]);
ADD(2, 3, [
  Q(6, '3 m 5 dm 8 cm + 2 m 4 dm 3 cm − 1 m 6 dm 5 cm. Javobni santimetrda yozing.', '3 м 5 дм 8 см + 2 м 4 дм 3 см − 1 м 6 дм 5 см. Запиши ответ в сантиметрах.', 436, 'length', { unit: cm }),
  Q(6, '4 dm 6 cm 9 mm + 2 dm 3 cm 7 mm − 3 dm 3 cm 8 mm. Javobni millimetrda yozing.', '4 дм 6 см 9 мм + 2 дм 3 см 7 мм − 3 дм 3 см 8 мм. Запиши ответ в миллиметрах.', 368, 'length', { unit: mm }),
  Q(8, '2 ta ko‘k va 4 ta binafsha likopchaning har birida 3 tadan olma bor. Likopchalarda jami nechta olma bor?', 'На 2 синих и 4 фиолетовых тарелках лежит по 3 яблока. Сколько всего яблок на тарелках?', 18, 'mulsum', { vis: { k: 'groups', n: 18, d: 3, icon: '🍎' } }),
  CH(8, 'Qaysi ikki ifoda shu masalaga mos va qiymati teng?', 'Какие два выражения подходят к этой задаче и равны между собой?', ['2 · 3 + 4 · 3 = (2 + 4) · 3', '2 + 3 · 4 = (2 + 3) · 4', '2 · 4 + 3 = 2 · (4 + 3)', '2 · 3 · 4 = 2 + 3 + 4'], 0, 'mulsum'),
]);
ADD(2, 4, [
  Q(6, 'Binafshalardan 36 ta guldasta tuzildi, atirgullardan esa 4 marta kam. Jami nechta guldasta tuzilgan?', 'Из фиалок составили 36 букетов, а из роз — в 4 раза меньше. Сколько всего букетов составили?', 45, 'word', { vis: { k: 'scheme', rows: [{ name: L('binafsha', 'фиалки'), parts: [['36', 36]] }, { name: L('atirgul', 'розы'), parts: [['?', 9]] }], brace: '?' } }),
  Q(8, 'Bog‘bon kvadrat shaklidagi gulpushta perimetri bo‘ylab 36 ta rayhon ko‘chati ekdi. Burchaklarga ham bittadan ko‘chat ekilgan va har bir tomonda teng miqdorda ko‘chat bor. Har bir tomonda nechta ko‘chat bor?', 'Садовник посадил по периметру квадратной клумбы 36 кустиков базилика. В углах тоже растёт по кустику, и на каждой стороне их поровну. Сколько кустиков на каждой стороне?', 10, 'logic', { hint: L('Burchakdagi ko‘chat ikki tomonga ham tegishli: 4 · 10 − 4 = 36.', 'Угловой кустик относится сразу к двум сторонам: 4 · 10 − 4 = 36.') }),
]);
const ALG25 = { k: 'svg', w: 420, hh: 150, s: '<path d="M210 30 L275 52 L210 74 L145 52Z" fill="#FFF5D1" stroke="#E6A100" stroke-width="2"/>' + svgT(210, 58, 'yaxlit?', 'cn') + '<path d="M145 52 H80 V80 M275 52 H340 V80 M80 126 V140 H180 M340 126 V140 H240" fill="none" stroke="#6B7A99" stroke-width="2"/>' + svgT(100, 44, 'ha', 'cn') + svgT(320, 44, 'yo‘q', 'cn') + '<rect x="40" y="80" width="80" height="22" rx="5" fill="#E4F3FF"/><rect x="40" y="104" width="80" height="22" rx="5" fill="#E4F3FF"/><rect x="300" y="80" width="80" height="22" rx="5" fill="#FFE4EF"/><rect x="300" y="104" width="80" height="22" rx="5" fill="#FFE4EF"/><rect x="180" y="128" width="60" height="22" rx="5" fill="#F3ECFF"/>' + svgT(80, 96, ': 10', 'cn') + svgT(80, 120, '+ 178', 'cn') + svgT(340, 96, '− 145', 'cn') + svgT(340, 120, '· 10', 'cn') + svgT(210, 144, 'y', 'cn') + svgT(210, 16, 'x', 'cn') };
ADD(2, 5, [
  Q(6, 'Algoritm bo‘yicha x = 170 bo‘lganda y ni toping. (Son yaxlit bo‘lsa — chap yo‘l.)', 'Найди y по алгоритму при x = 170. (Если число круглое — левая ветка.)', 195, 'order', { vis: ALG25 }),
  Q(6, 'Algoritm bo‘yicha x = 172 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 172.', 270, 'order', { vis: ALG25 }),
  Q(6, 'Algoritm bo‘yicha x = 193 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 193.', 480, 'order', { vis: ALG25 }),
  Q(6, 'Algoritm bo‘yicha x = 920 bo‘lganda y ni toping.', 'Найди y по алгоритму при x = 920.', 270, 'order', { vis: ALG25 }),
  Q(6, 'x = 170, 172, 193, 920 uchun y ning nechta turli qiymati hosil bo‘ldi?', 'Сколько разных значений y получилось при x = 170, 172, 193, 920?', 3, 'logic'),
  CMR(11, '(20 − 5) · 8', '130', '<', 'muldiff'), CMR(11, '(50 − 3) · 7', '320', '>', 'muldiff'), CMR(11, '(40 + 8) · 6', '268', '>', 'mulsum'), CMR(11, '(90 + 4) · 9', '916', '<', 'mulsum'),
]);
ADD(2, 6, [
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 2 3*5 + 1 275 = 3 660.', 'Найди цифру вместо звёздочки: 2 3*5 + 1 275 = 3 660.', 8, 'addbig'),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 7 2*0 − 5 140 = 2 090.', 'Найди цифру вместо звёздочки: 7 2*0 − 5 140 = 2 090.', 3, 'subbig'),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 9 1*6 − 3 452 = 5 724.', 'Найди цифру вместо звёздочки: 9 1*6 − 3 452 = 5 724.', 7, 'subbig'),
  Q(11, 'Madinaning gerbariysida 37 ta, Azizaning gerbariysida esa undan 19 ta ko‘p barg bor. Qizlarning gerbariylarida jami nechta barg bor?', 'В гербарии Мадины 37 листьев, а у Азизы на 19 больше. Сколько всего листьев в гербариях девочек?', 93, 'word'),
]);
const DRINK = { k: 'chart', step: 10, max: 40, data: [[L('suv', 'вода'), 30], [L('sharbat', 'сок'), 25], [L('limonad', 'лимонад'), 35], [L('choy', 'чай'), 15]] };
ADD(2, 7, [
  Q(5, 'Diagrammaga qarang. Necha nafar o‘quvchi sharbatni tanladi?', 'Посмотри на диаграмму. Сколько учеников выбрали сок?', 25, 'logic', { vis: DRINK }),
  Q(5, 'Limonadni tanlaganlar choyni tanlaganlardan nechta ko‘p?', 'На сколько больше учеников выбрали лимонад, чем чай?', 20, 'logic', { vis: DRINK }),
  Q(5, 'Jami necha nafar o‘quvchi so‘rovdan o‘tgan?', 'Сколько всего учеников участвовало в опросе?', 105, 'add1000', { vis: DRINK }),
  Q(9, '12 litrli kastrulka suvga to‘la. 5 va 8 litrli bo‘sh chelaklar bor. 8 litrli chelakni to‘ldirib, undan 5 litrli chelakka to‘lguncha quyildi. 8 litrli chelakda necha litr suv qoldi?', 'Кастрюля на 12 литров полна воды. Есть пустые вёдра на 5 и 8 литров. Наполнили 8-литровое ведро и отлили из него полное 5-литровое. Сколько литров осталось в 8-литровом ведре?', 3, 'logic', { unit: lt }),
  Q(9, 'Shu idishlar yordamida, suvni to‘kmasdan, kastrulkada rosa 6 litr qoldirish uchun eng kamida necha marta quyish kerak?', 'За какое наименьшее число переливаний с помощью этих ёмкостей можно оставить в кастрюле ровно 6 литров, не выливая воду?', 7, 'logic', { hint: L('12-0-0 → 4-8-0 → 4-3-5 → 9-3-0 → 9-0-3 → 1-8-3 → 1-6-5 → 6-6-0.', '12-0-0 → 4-8-0 → 4-3-5 → 9-3-0 → 9-0-3 → 1-8-3 → 1-6-5 → 6-6-0.') }),
]);
const ROW28 = [67, 36, 35, 14, 23, 17, 42, 81, 49, 22, 45, 30, 56, 28];
ADD(2, 8, [
  PK(1, '7 ga bo‘linadigan barcha sonlarni belgilang.', 'Отметь все числа, которые делятся на 7.', ROW28.map(String), [2, 3, 6, 8, 12, 13], 'divtab', { hint: L('Ularning harflari: T, U, P, R, O, Q — “TUPROQ”.', 'Их буквы: T, U, P, R, O, Q — «TUPROQ» (почва).') }),
  PK(1, '9 ga bo‘linadigan barcha sonlarni belgilang.', 'Отметь все числа, которые делятся на 9.', ROW28.map(String), [1, 7, 10], 'divtab', { hint: L('Ularning harflari: Y, E, R — “YER”.', 'Их буквы: Y, E, R — «YER» (земля).') }),
]);
ADD(2, 9, [
  CH(1, 'Qaysi ifoda ortiqcha (qiymati boshqalaridan farq qiladi)?', 'Какое выражение лишнее (его значение отличается от остальных)?', ['42 + 58', '37 + 63', '74 + 36', '15 + 85'], 2, 'add100'),
  CH(1, 'Qaysi ifoda ortiqcha?', 'Какое выражение лишнее?', ['56 − 19', '78 − 51', '80 − 53', '92 − 65'], 0, 'add100'),
  CH(1, 'Qaysi ifoda ortiqcha?', 'Какое выражение лишнее?', ['8 · 30', '60 · 4', '48 · 5', '40 · 3'], 3, 'mulround'),
  CH(1, 'Qaysi ifoda ortiqcha?', 'Какое выражение лишнее?', ['9 000 : 10', '5 600 : 7', '3 600 : 4', '2 700 : 3'], 1, 'divround'),
  CH(6, 'Dalada a ta moychechak va undan 2 marta ko‘p lolaqizg‘aldoq bor. Jami gullar soni qaysi ifoda bilan topiladi?', 'В поле a ромашек и в 2 раза больше маков. Каким выражением найти общее число цветов?', ['a + 2', 'a + a · 2', 'a · 2', 'a + a : 2'], 1, 'word'),
  CH(6, 'Choy uchun b ta mavrak va undan 3 marta kam yalpiz shoxchasi yig‘ildi. Jami shoxchalar soni qaysi ifoda bilan topiladi?', 'Для чая собрали b веточек шалфея и в 3 раза меньше веточек мяты. Каким выражением найти общее число веточек?', ['b + b · 3', 'b − 3', 'b + b : 3', 'b : 3'], 2, 'word'),
  Q(6, 'a = 15 bo‘lsa, dalada jami nechta moychechak va lolaqizg‘aldoq bor?', 'Сколько всего ромашек и маков в поле, если a = 15?', 45, 'word'),
]);
ADD(2, 10, [
  COL(2, '22*4', 'mul21'), COL(2, '33*2', 'mul21'), COL(2, '22*3', 'mul21'), COL(2, '44*2', 'mul21'), COL(2, '56*7', 'mul21'), COL(2, '65*7', 'mul21'), COL(2, '57*6', 'mul21'), COL(2, '67*5', 'mul21'),
  CMR(6, 'x · 6 · 2', '5 · x · 2', '>', 'assoc'), CMR(6, 'y · 8 · 3', '4 · 6 · y', '=', 'assoc'), CMR(6, '42 · 7 · a', '47 · 8 · a', '<', 'assoc'), CMR(6, '32 · c · 6', 'c · 7 · 31', '<', 'assoc'),
  CH(7, 'Soatlarga qarang. Hayvonot bog‘iga kim hammadan oldin kelgan?', 'Посмотри на часы. Кто пришёл в зоопарк раньше всех?', ['Akmal', 'Umida', 'Jasur', 'Madina'], 0, 'time', { vis: { k: 'clock', times: ['9:30', '10:10', '9:45', '10:20'], labels: ['Akmal', 'Umida', 'Jasur', 'Madina'] } }),
  CH(7, 'Kim hammadan keyin kelgan?', 'Кто пришёл позже всех?', ['Akmal', 'Umida', 'Jasur', 'Madina'], 3, 'time', { vis: { k: 'clock', times: ['9:30', '10:10', '9:45', '10:20'], labels: ['Akmal', 'Umida', 'Jasur', 'Madina'] } }),
  Q(7, 'Jasur (9:45) Akmaldan (9:30) necha minut kech kelgan?', 'На сколько минут Жасур (9:45) пришёл позже Акмаля (9:30)?', 15, 'time'),
]);
ADD(2, 11, [
  EQ(3, '□ · 5 = 4 500', 900, 'divround'), EQ(3, '□ · 6 = 3 600', 600, 'divround'),
  Q(5, 'AB kesmaning uzunligi 9 cm. Agar u 8 marta orttirilsa, uzunligi necha santimetr bo‘ladi?', 'Длина отрезка AB 9 см. Какой станет его длина, если увеличить её в 8 раз?', 72, 'tab', { unit: cm }),
  Q(5, 'CD kesmaning uzunligi 6 cm. Agar u 15 marta orttirilsa, uzunligi necha santimetr bo‘ladi?', 'Длина отрезка CD 6 см. Какой станет его длина, если увеличить её в 15 раз?', 90, 'mul21', { unit: cm }),
  CH(7, 'Bo‘yi 8 cm, eni 4 cm bo‘lgan to‘g‘ri to‘rtburchak tomonlarining o‘rtalari ketma-ket tutashtirildi. Qanday shakl hosil bo‘ldi?', 'Середины сторон прямоугольника 8 см × 4 см последовательно соединили. Какая фигура получилась?', [L('kvadrat', 'квадрат'), L('romb', 'ромб'), L('uchburchak', 'треугольник'), L('to‘g‘ri to‘rtburchak', 'прямоугольник')], 1, 'logic', { vis: { k: 'svg', w: 300, hh: 150, mw: 300, s: '<rect x="30" y="15" width="240" height="120" fill="#FFF5D1" stroke="#E6A100" stroke-width="3"/><path d="M150 15 L270 75 L150 135 L30 75Z" fill="#BDE0FE" stroke="#3a86ff" stroke-width="3"/>' } }),
  Q(9, 'Kvadrat hovuzning burchaklarida 4 ta daraxt o‘sadi. Hovuz shunday kengaytirildiki, u yana kvadrat bo‘lib, daraxtlar yangi tomonlarning o‘rtasida qoldi. Hovuzning yuzi necha marta ortdi?', 'В углах квадратного бассейна растут 4 дерева. Бассейн расширили так, что он остался квадратом, а деревья оказались в серединах новых сторон. Во сколько раз увеличилась площадь бассейна?', 2, 'logic', { vis: { k: 'svg', w: 240, hh: 240, mw: 220, s: '<path d="M120 10 L230 120 L120 230 L10 120Z" fill="#DFF3FF" stroke="#3a86ff" stroke-width="3" stroke-dasharray="8 6"/><rect x="65" y="65" width="110" height="110" fill="#3EA6F5" stroke="#1b4f9c" stroke-width="3"/>' + [[65, 65], [175, 65], [65, 175], [175, 175]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#4CB944"/>`).join('') } }),
]);
ADD(2, 12, [
  Q(8, 'Kaptarlar to‘dasida 24 ta kulrang va oq kaptar bor. Kulrang kaptarlar oq kaptarlardan 3 marta ko‘p. Kulrang kaptarlar oq kaptarlardan nechta ko‘p?', 'В стае 24 серых и белых голубя. Серых в 3 раза больше, чем белых. На сколько серых голубей больше, чем белых?', 12, 'word', { vis: { k: 'scheme', rows: [{ name: L('oq', 'белые'), parts: [['?', 6]] }, { name: L('kulrang', 'серые'), parts: [['?', 6], ['?', 6], ['?', 6]] }], brace: 24 } }),
]);
ADD(2, 13, [
  Q(1, '1, 3, 5, 7, 9, 2 raqamli kartochkalardan uchtasini tanlab, eng katta uch xonali sonni tuzing.', 'Из карточек с цифрами 1, 3, 5, 7, 9, 2 выбери три и составь самое большое трёхзначное число.', 975, 'compare'),
  Q(1, 'Shu kartochkalardan eng kichik uch xonali sonni tuzing.', 'Составь из этих карточек самое маленькое трёхзначное число.', 123, 'compare'),
  Q(1, 'Shu kartochkalardan eng kichik juft uch xonali sonni tuzing.', 'Составь из этих карточек самое маленькое чётное трёхзначное число.', 132, 'compare'),
  Q(1, 'Shu kartochkalardan eng katta juft uch xonali sonni tuzing.', 'Составь из этих карточек самое большое чётное трёхзначное число.', 972, 'compare'),
]);
const TRI = (rows) => ({ k: 'svg', w: 420, hh: 70, s: rows.map(([t, a, b], i) => { const x = 42 + i * 84; return `<circle cx="${x}" cy="18" r="16" fill="${t === '?' ? '#F3ECFF' : '#fff'}" stroke="#3EA6F5" stroke-width="2"/><circle cx="${x - 17}" cy="50" r="16" fill="#fff" stroke="#3EA6F5" stroke-width="2"/><circle cx="${x + 17}" cy="50" r="16" fill="#fff" stroke="#3EA6F5" stroke-width="2"/>` + svgT(x, 24, t, 'cn') + svgT(x - 17, 56, a, 'cn') + svgT(x + 17, 56, b, 'cn'); }).join('') });
ADD(2, 14, [
  Q(1, 'Qonuniyatni toping: 18, 27, 36, 45, ?', 'Найди закономерность: 18, 27, 36, 45, ?', 54, 'tab', { vis: { k: 'nums', list: [18, 27, 36, 45, '?', '?'] } }),
  Q(1, 'Qonuniyatni toping: 3, 6, 12, 24, 48, ?', 'Найди закономерность: 3, 6, 12, 24, 48, ?', 96, 'mul21', { vis: { k: 'nums', list: [3, 6, 12, 24, 48, '?'] } }),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 82 · * = 410.', 'Найди цифру вместо звёздочки: 82 · * = 410.', 5, 'mul21'),
  Q(8, 'Yulduzcha o‘rnidagi raqamni toping: 1*7 · 3 = 471.', 'Найди цифру вместо звёздочки: 1*7 · 3 = 471.', 5, 'mul31'),
  Q(9, 'Qonuniyatni toping va so‘roq belgisi o‘rnidagi sonni ayting.', 'Найди закономерность и назови число вместо знака вопроса.', 120, 'logic', { vis: TRI([[60, 15, 4], [70, 14, 5], [88, 22, 4], [50, 25, 2], ['?', 40, 3]]) }),
  Q(9, 'Bu qatorda-chi?', 'А в этом ряду?', 91, 'logic', { vis: TRI([[72, 36, 36], [54, 27, 27], [95, 47, 48], [53, 26, 27], ['?', 45, 46]]) }),
]);
ADD(2, 17, [
  Q(1, 'Amallarni zanjir bo‘ylab bajaring.', 'Выполни действия по цепочке.', 18, 'order', { vis: { k: 'chain', start: 36, ops: [': 4', '· 6', '− 12', ': 7', '+ 14', ': 10', '· 9'] } }),
  Q(1, 'Amallarni zanjir bo‘ylab bajaring.', 'Выполни действия по цепочке.', 24, 'order', { vis: { k: 'chain', start: 78, ops: ['− 54', ': 8', '· 9', '+ 21', ': 6', '+ 4', '· 2'] } }),
]);
const CLIPS = { k: 'table', rows: [[L('rang', 'цвет'), L('soni', 'кол-во')], [L('qizil', 'красные'), 15], [L('yashil', 'зелёные'), 12], [L('ko‘k', 'синие'), 9], [L('binafsha', 'фиолетовые'), 6]] };
ADD(2, 18, [
  X(5, '(50 + 5) · 6', 'mul21'), X(5, '(50 + 5) : 5', 'divsum'), X(5, '(60 + 8) · 3', 'mul21'), X(5, '(60 + 8) : 2', 'divsum'),
  Q(7, 'Madina, Aziza va Umidada jadvalda ko‘rsatilgan qog‘oz qisqichlar bor. Jami nechta qisqich bor?', 'У Мадины, Азизы и Умиды есть скрепки, указанные в таблице. Сколько всего скрепок?', 42, 'add100', { vis: CLIPS }),
  Q(7, 'Qizlar hamma qisqichlarni teng bo‘lib olishdi. Har biri nechtadan qisqich olgan?', 'Девочки разделили все скрепки поровну. Сколько скрепок получила каждая?', 14, 'div21', { vis: CLIPS }),
  CH(8, 'Gugurt cho‘plari: VI + IV = XII. Bitta cho‘pni ko‘chirib, tenglikni to‘g‘rilang.', 'Спички: VI + IV = XII. Переложи одну спичку, чтобы равенство стало верным.', ['VI + VI = XII', 'VI + IV = XI', 'IV + IV = XII', 'VI + IV = X'], 0, 'roman'),
  CH(8, 'Gugurt cho‘plari: VII + IV = XIII. Bitta cho‘pni ko‘chirib, tenglikni to‘g‘rilang.', 'Спички: VII + IV = XIII. Переложи одну спичку, чтобы равенство стало верным.', ['VII + IV = XII', 'VII + VI = XIII', 'VI + IV = XIII', 'VII + V = XIII'], 1, 'roman'),
]);
ADD(2, 19, [
  CH(6, 'Tokchada a ta quti botinka va b ta quti shippak bor. Jami qutilar soni qaysi ifoda?', 'На полке a коробок с ботинками и b коробок с тапочками. Каким выражением найти общее число коробок?', ['a − b', 'a · b', 'a + b', 'a : b'], 2, 'word'),
  CH(6, 'Har bir qutiga 3 tadan ro‘molcha joylanadi. n ta ro‘molcha uchun qutilar soni qaysi ifoda?', 'В каждую коробку кладут по 3 платочка. Каким выражением найти число коробок для n платочков?', ['n · 3', 'n : 3', 'n + 3', 'n − 3'], 1, 'word'),
  CH(6, 'Har bir galstukka 2 tadan ilma tugma qo‘yiladi. m ta galstuk uchun tugmalar soni qaysi ifoda?', 'К каждому галстуку прилагают по 2 запонки. Каким выражением найти число запонок для m галстуков?', ['m : 2', 'm + 2', 'm · 2', 'm − 2'], 2, 'word'),
  X(8, '36 : 3 + 22 : 2', 'div21'), X(8, '82 : 2 − 44 : 4', 'div21'), X(8, '55 : 5 + 99 : 9', 'div21'), X(8, '26 : 2 − 88 : 8', 'div21'),
]);
ADD(2, 20, [
  Q(7, '48 ta tez yordam mashinasi 4 ta klinikaga teng taqsimlandi. Har bir klinika nechtadan mashina olgan?', '48 машин скорой помощи поровну распределили между 4 клиниками. Сколько машин получила каждая клиника?', 12, 'div21'),
  Q(7, '84 m doka 6 m dan qilib bo‘laklarga bo‘lindi. Nechta bo‘lak hosil bo‘ldi?', '84 м марли разрезали на куски по 6 м. Сколько кусков получилось?', 14, 'div21'),
]);
const N221 = [55, 16, 45, 34, 35, 52, 25, 70, 75, 44, 95, 26, 85, 68, 15];
const TECH = { k: 'table', rows: [[L('texnika', 'техника'), L('soni', 'кол-во')], [L('yuk mashinasi', 'грузовики'), 39], [L('tank', 'танки'), 31], [L('vertolyot', 'вертолёты'), 14]] };
ADD(2, 21, [
  PK(1, '5 raqami bilan tugaydigan barcha sonlarni belgilang.', 'Отметь все числа, которые оканчиваются цифрой 5.', N221.map(String), [0, 2, 4, 6, 8, 10, 12, 14], 'logic'),
  CH(1, '16, 34, 52, 70, 44, 26, 68 sonlarida qanday umumiylik bor?', 'Что общего у чисел 16, 34, 52, 70, 44, 26, 68?', [L('hammasi toq', 'все нечётные'), L('hammasi juft', 'все чётные'), L('hammasi 5 ga bo‘linadi', 'все делятся на 5'), L('hammasi yaxlit', 'все круглые')], 1, 'logic'),
  EQ(5, '3 · □ = 54', 18, 'div21'), EQ(5, '6 · □ = 96', 16, 'div21'),
  COL(6, '3289+692'), COL(6, '7145-659'), COL(6, '3997+1005'), COL(6, '7002-2348'),
  CH(8, 'Jadvalga qarang. Parkda qaysi turdagi texnika eng ko‘p?', 'Посмотри на таблицу. Какой техники в парке больше всего?', [L('yuk mashinasi', 'грузовики'), L('tank', 'танки'), L('vertolyot', 'вертолёты')], 0, 'compare', { vis: TECH }),
  Q(8, 'Parkda jami nechta harbiy texnika bor?', 'Сколько всего военной техники в парке?', 84, 'add100', { vis: TECH }),
]);
ADD(2, 23, [
  EQ(4, '□ + 2 118 = 4 852', 2734, 'eq'), EQ(4, '3 783 + □ = 5 107', 1324, 'eq'),
  Q(9, '6 ta bir xil kvadratdan rasmdagidek shakl tuzildi. Shaklning perimetri 84 cm. Bitta kvadratning perimetri nimaga teng?', 'Из 6 одинаковых квадратов сложили фигуру, как на рисунке. Её периметр 84 см. Чему равен периметр одного квадрата?', 24, 'perim', { unit: cm, vis: { k: 'grid', cell: 30, rows: ['.A..', 'AAAA', '.A..'] }, hint: L('Shakl chegarasida 14 ta kvadrat tomoni bor: 84 : 14 = 6 cm.', 'На границе фигуры 14 сторон квадрата: 84 : 14 = 6 см.') }),
]);
ADD(2, 24, [
  PK(1, '2 ga bo‘lganda 1 qoldiq qoladigan (toq) barcha sonlarni belgilang.', 'Отметь все числа, которые при делении на 2 дают остаток 1 (нечётные).', ['27', '25', '24', '33', '40', '9', '41', '18', '6'], [0, 1, 3, 5, 6], 'rem'),
  CH(1, '24, 40, 18, 6 sonlari 2 ga bo‘linganda qanday qoldiq qoladi?', 'Какой остаток получается при делении чисел 24, 40, 18, 6 на 2?', ['0', '1', '2', L('har xil', 'разный')], 0, 'rem'),
  CH(10, 'Elektron soat 13:31 ni ko‘rsatmoqda — u chapdan ham, o‘ngdan ham bir xil o‘qiladi. Quyidagilardan qaysi biri ham shunday vaqt?', 'Электронные часы показывают 13:31 — это время читается одинаково слева и справа. Какое из этих времён такое же?', ['12:12', '15:51', '10:10', '23:23'], 1, 'time'),
  Q(10, 'Bir sutkada soat bunday “ko‘zgu” vaqtni necha marta ko‘rsatadi?', 'Сколько раз за сутки часы показывают такое «зеркальное» время?', 16, 'logic', { hint: L('00:00, 01:10, 02:20, 03:30, 04:40, 05:50, 10:01, 11:11, 12:21, 13:31, 14:41, 15:51, 20:02, 21:12, 22:22, 23:32.', '00:00, 01:10, 02:20, 03:30, 04:40, 05:50, 10:01, 11:11, 12:21, 13:31, 14:41, 15:51, 20:02, 21:12, 22:22, 23:32.') }),
]);
const AREA25 = { k: 'grid', cell: 20, rows: [['...AA...', '...AA...', '...AA...', 'AAAAAAAA', '..AAAA..', '..AAAA..', '...AA...'], ['......FF', '.....FFF', '....FFF.', '...FFF..', '..FF....', '.FF.....', 'F.......']], label: ['a', 'b'] };
ADD(2, 25, [
  Q(7, 'a) shaklning bo‘yalgan qismi nechta katakdan iborat?', 'Из скольких клеток состоит закрашенная часть фигуры a)?', 24, 'logic', { vis: AREA25 }),
  Q(7, '4 ta katak 1 cm² ga teng. a) shaklning yuzi necha kvadrat santimetr?', '4 клетки — это 1 см². Сколько квадратных сантиметров площадь фигуры a)?', 6, 'divtab', { vis: AREA25 }),
  Q(7, 'b) shaklning bo‘yalgan qismi nechta katakdan iborat?', 'Из скольких клеток состоит закрашенная часть фигуры b)?', 16, 'logic', { vis: AREA25 }),
  Q(7, '4 ta katak 1 cm² ga teng. b) shaklning yuzi necha kvadrat santimetr?', '4 клетки — это 1 см². Сколько квадратных сантиметров площадь фигуры b)?', 4, 'divtab', { vis: AREA25 }),
]);
ADD(2, 26, [
  CH(1, '52 ni 4 ga bo‘lish uchun uni qaysi qulay qo‘shiluvchilarga ajratgan ma’qul?', 'На какие удобные слагаемые лучше разложить 52, чтобы разделить на 4?', ['50 + 2', '40 + 12', '30 + 22', '26 + 26'], 1, 'div21'),
  CH(1, '72 ni 4 ga bo‘lish uchun-chi?', 'А 72, чтобы разделить на 4?', ['70 + 2', '60 + 12', '40 + 32', '50 + 22'], 2, 'div21'),
  X(1, '68 : 4', 'div21'),
  X(8, '96 : (21 − 17)', 'order'), X(8, '7 · (25 + 47)', 'order'), X(8, '167 + 17 · 8', 'order'), X(8, '925 − 78 : 6', 'order'),
  Q(10, 'Osma tarozi har bir pog‘onada muvozanatda. Barcha shakllarning umumiy massasi 256 g. Massa 4 marta ketma-ket teng ikkiga bo‘linib, oxirgi pallaga yulduzcha tushdi. Yulduzchaning massasi necha gramm?', 'Подвесные весы уравновешены на каждом уровне. Общая масса всех фигур 256 г. Массу 4 раза подряд делили пополам, и на последнюю чашу попала звёздочка. Сколько граммов весит звёздочка?', 16, 'divround', { vis: { k: 'chain', start: 256, ops: [': 2', ': 2', ': 2', ': 2'] } }),
]);
ADD(2, 27, [
  Q(1, 'Amallarni zanjir bo‘ylab bajaring.', 'Выполни действия по цепочке.', 99, 'order', { vis: { k: 'chain', start: 48, ops: [': 4', '· 5', '− 24', '+ 16', ': 2', '− 17', '· 11'] } }),
  Q(1, 'Amallarni zanjir bo‘ylab bajaring.', 'Выполни действия по цепочке.', 72, 'order', { vis: { k: 'chain', start: 34, ops: ['+ 62', ': 3', '· 2', ': 4', '+ 47', ': 7', '· 8'] } }),
  Q(8, 'Akmal kitobga muqova tayyorlamoqda. Klapan — 5 cm (ikkita). Orqa qism klapandan 17 cm uzun, old qism orqa qism bilan bir xil, koreshok klapandan 2 cm qisqa. Varaqning umumiy uzunligini toping.', 'Акмаль делает обложку для книги. Клапан — 5 см (их два). Задняя часть на 17 см длиннее клапана, передняя такая же, как задняя, корешок на 2 см короче клапана. Найди общую длину листа.', 57, 'word', { unit: cm, vis: { k: 'scheme', rows: [{ name: '', parts: [['5', 5, '#9B5CF6'], ['?', 22, '#3EA6F5'], ['?', 3, '#FFB21E'], ['?', 22, '#3EA6F5'], ['5', 5, '#9B5CF6']] }] } }),
]);
ADD(2, 28, [
  DV(1, '864/2'),
  Q(7, 'Perimetri 16 cm bo‘lgan to‘g‘ri to‘rtburchakning bo‘yi 7 cm. Yuzini toping (kvadrat santimetrda).', 'Периметр прямоугольника 16 см, длина 7 см. Найди площадь (в квадратных сантиметрах).', 7, 'perim', { vis: { k: 'grid', cell: 22, rows: ['AAAAAAA'] } }),
  Q(7, 'Perimetri 16 cm bo‘lgan to‘g‘ri to‘rtburchakning bo‘yi 5 cm. Yuzini toping.', 'Периметр прямоугольника 16 см, длина 5 см. Найди площадь.', 15, 'perim', { vis: { k: 'grid', cell: 22, rows: ['BBBBB', 'BBBBB', 'BBBBB'] } }),
  CH(7, 'Perimetri 16 cm bo‘lgan to‘g‘ri to‘rtburchaklardan qaysi birining yuzi eng katta?', 'У какого из прямоугольников с периметром 16 см площадь самая большая?', ['7 × 1', '6 × 2', '5 × 3', '4 × 4'], 3, 'logic', { vis: { k: 'grid', cell: 16, rows: [['AAAAAAA'], ['BBBBBB', 'BBBBBB'], ['CCCCC', 'CCCCC', 'CCCCC'], ['DDDD', 'DDDD', 'DDDD', 'DDDD']] } }),
  Q(7, 'Perimetri 12 cm bo‘lgan to‘g‘ri to‘rtburchakning eng katta yuzi necha kvadrat santimetr bo‘ladi?', 'Какой может быть наибольшая площадь прямоугольника с периметром 12 см?', 9, 'logic', { hint: L('Kvadrat: 3 × 3.', 'Квадрат: 3 × 3.') }),
]);
ADD(2, 29, [
  DV(1, '548/4'),
  EQ(4, '□ · 4 = 692', 173, 'ldiv3'), EQ(4, '□ · 7 = 952', 136, 'ldiv3'),
  Q(6, 'Birinchi kashtada 36 ta iroqi naqsh bor. Har bir naqshga 2 cm ip ketadi. Birinchi kashta uchun necha santimetr ip kerak?', 'На первой вышивке 36 крестиков «ироки». На каждый уходит 2 см нити. Сколько сантиметров нити нужно для первой вышивки?', 72, 'mul21', { unit: cm }),
  Q(6, 'Ikkinchi kashtada 45 ta iroqi naqsh bor. Unga birinchisidan necha santimetr ko‘p ip kerak?', 'На второй вышивке 45 крестиков. На сколько сантиметров больше нити нужно для неё, чем для первой?', 18, 'muldiff', { unit: cm }),
  CMR(8, 'a · 28', 'a · 82', '<', 'compare'), CMR(8, '420 · b', 'b · 42 · 10', '=', 'compare'), CMR(8, '340 : x', '34 : x', '>', 'compare'), CMR(8, 'y : 51', 'y : 3', '<', 'compare'),
]);
ADD(2, 30, [
  Q(1, '7 295 sonini xona qo‘shiluvchilari yig‘indisi ko‘rinishida yozsak: 7 000 + 200 + □ + 5. Tushirib qoldirilgan sonni toping.', 'Запишем 7 295 в виде суммы разрядных слагаемых: 7 000 + 200 + □ + 5. Найди пропущенное число.', 90, 'expand'),
  Q(1, '3 015 sonining yuzlar xonasida qaysi raqam turibdi?', 'Какая цифра стоит в разряде сотен числа 3 015?', 0, 'pv'),
  Q(1, '1 002 = 1 000 + □', '1 002 = 1 000 + □', 2, 'expand'),
  EQ(8, '□ + 7 386 = 9 103', 1717, 'eq'), EQ(8, '3 928 + □ = 8 441', 4513, 'eq'),
  TM(9, 'Madina naqsh tikishni 14:30 da boshlab, 15:55 da tugatdi. U qancha vaqt sarflagan?', 'Мадина начала вышивать в 14:30 и закончила в 15:55. Сколько времени она потратила?', [1, 25], { vis: { k: 'clock', times: ['14:30', '15:55'], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] } }),
  TM(9, 'Aziza naqsh tikishni 14:10 da boshlab, 15:45 da tugatdi. U qancha vaqt sarflagan?', 'Азиза начала вышивать в 14:10 и закончила в 15:45. Сколько времени она потратила?', [1, 35], { vis: { k: 'clock', times: ['14:10', '15:45'], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] } }),
  Q(10, 'Rasmda jami nechta uchburchak bor? (Kattasini ham sanang.)', 'Сколько всего треугольников на рисунке? (Считай и большой.)', 5, 'logic', { vis: { k: 'svg', w: 240, hh: 200, mw: 220, s: '<path d="M120 15 L225 185 H15Z" fill="#FFF5D1" stroke="#E6A100" stroke-width="3"/><path d="M67.500 100 H172.500 L120 185Z" fill="#BDE0FE" stroke="#E6A100" stroke-width="3"/>' } }),
  Q(10, 'Bu rasmda jami nechta kvadrat bor?', 'Сколько всего квадратов на этом рисунке?', 6, 'logic', { vis: { k: 'svg', w: 240, hh: 170, mw: 220, s: '<rect x="20" y="20" width="130" height="130" fill="#FFE4EF" stroke="#D1495B" stroke-width="3"/><path d="M85 20 V150 M20 85 H150" stroke="#D1495B" stroke-width="3"/><rect x="170" y="60" width="50" height="50" fill="#E4F3FF" stroke="#3a86ff" stroke-width="3"/>' }, hint: L('4 ta kichik + 1 ta katta + 1 ta alohida.', '4 маленьких + 1 большой + 1 отдельный.') }),
]);
ADD(2, 31, [
  CH(6, 'Tadbirkor yanvarda y so‘m, fevralda undan 2 marta ko‘p daromad oldi. Ikki oydagi daromad qaysi ifoda?', 'Предприниматель получил в январе y сумов дохода, а в феврале в 2 раза больше. Каким выражением записать доход за два месяца?', ['y + 2', 'y · 2', 'y + y · 2', 'y + y : 2'], 2, 'word'),
  CH(6, 'Ishchi bir soatda x so‘m topadi. Kuniga 8 soatdan ishlasa, 5 kunda qancha topadi?', 'Рабочий зарабатывает x сумов в час. Сколько он заработает за 5 дней, работая по 8 часов в день?', ['x + 8 + 5', 'x · 8 · 5', 'x · 8 + 5', 'x : 8 · 5'], 1, 'word'),
  CH(6, 'Qutida a so‘m bor edi. n so‘m ijaraga, m so‘m kiyimga sarflandi. Qancha pul qoldi?', 'В копилке было a сумов. n сумов ушло на аренду, m сумов — на одежду. Сколько денег осталось?', ['a + n + m', 'a − n + m', 'a − n − m', 'n + m − a'], 2, 'word'),
  X(7, '(3 542 − 2 856) : (92 − 85)', 'order'), X(7, '167 · 8 − 567 : 9', 'order'),
  Q(8, 'Anora 128 000 so‘mga tasma sotib oldi va 8 ta soch qisqichi hamda 7 ta xatcho‘p tayyorladi. Har bir qisqichni 20 000 so‘mdan, har bir xatcho‘pni 10 000 so‘mdan sotdi. U jami necha so‘mlik mahsulot sotgan?', 'Анора купила ленты на 128 000 сумов и сделала 8 заколок и 7 закладок. Каждую заколку она продала за 20 000 сумов, а закладку — за 10 000 сумов. На сколько сумов она продала товара?', 230000, 'money', { unit: som }),
  Q(8, 'Tasma xarajatini (128 000 so‘m) ayirsak, Anoraning sof foydasi necha so‘m?', 'Если вычесть расходы на ленты (128 000 сумов), какова чистая прибыль Аноры?', 102000, 'money', { unit: som }),
]);
ADD(2, 32, [
  EQ(4, '□ : 5 = 403 − 516 : 2', 725, 'eq'), EQ(4, '9 · □ = 182 · 4 + 37', 85, 'eq'),
  CH(7, 'Soddalashtiring: x + 4 140 + 3 702', 'Упрости: x + 4 140 + 3 702', ['x + 7 842', 'x + 7 742', 'x · 7 842', '7 842'], 0, 'assoc'),
  CH(7, 'Soddalashtiring: 5 690 + y + 1 172', 'Упрости: 5 690 + y + 1 172', ['y + 6 762', 'y + 6 862', 'y · 6 862', 'y + 4 518'], 1, 'assoc'),
  CH(7, 'Soddalashtiring: (a · 8) · 345', 'Упрости: (a · 8) · 345', ['a · 353', 'a · 2 760', 'a + 2 760', 'a · 2 660'], 1, 'assoc'),
  CH(7, 'Soddalashtiring: 64 · (5 · b)', 'Упрости: 64 · (5 · b)', ['69 · b', '320 + b', '320 · b', '300 · b'], 2, 'assoc'),
  Q(9, 'Yulduzcha o‘rnidagi raqamni toping: 5 72* + 1 438 = 7 164.', 'Найди цифру вместо звёздочки: 5 72* + 1 438 = 7 164.', 6, 'addbig'),
  Q(9, 'Yulduzcha o‘rnidagi raqamni toping: *73 · 3 = 519.', 'Найди цифру вместо звёздочки: *73 · 3 = 519.', 1, 'mul31'),
  Q(9, 'Yulduzcha o‘rnidagi raqamni toping: 9*8 : 8 = 116.', 'Найди цифру вместо звёздочки: 9*8 : 8 = 116.', 2, 'ldiv3'),
]);
const FRUIT35 = { k: 'chart', step: 8, max: 40, unit: kg, data: [[L('uzum', 'виноград'), 32], [L('shaftoli', 'персики'), 40], [L('olma', 'яблоки'), 16], [L('nok', 'груши'), 24]] };
ADD(2, 35, [
  X(6, '957 : (31 − 28)', 'ldiv3'), X(6, '6 · (274 + 426)', 'mulround'), X(6, '352 · 2 : 4', 'ldiv3'),
  Q(7, '7 m 3 dm 5 cm · 6. Javobni santimetrda yozing.', '7 м 3 дм 5 см · 6. Запиши ответ в сантиметрах.', 4410, 'mul31', { unit: cm }),
  Q(7, '1 m 5 dm 8 cm · 9. Javobni santimetrda yozing.', '1 м 5 дм 8 см · 9. Запиши ответ в сантиметрах.', 1422, 'mul31', { unit: cm }),
  Q(7, '3 m 9 dm 9 cm : 7. Javobni santimetrda yozing.', '3 м 9 дм 9 см : 7. Запиши ответ в сантиметрах.', 57, 'ldiv3', { unit: cm }),
  Q(7, '7 m 1 dm 2 cm : 8. Javobni santimetrda yozing.', '7 м 1 дм 2 см : 8. Запиши ответ в сантиметрах.', 89, 'ldiv3', { unit: cm }),
  Q(8, 'Muntazam beshburchakning perimetri 175 cm. Tomonining uzunligini toping.', 'Периметр правильного пятиугольника 175 см. Найди длину стороны.', 35, 'perim', { unit: cm, vis: { k: 'poly', n: 5, side: 'a = ?' } }),
  Q(8, 'Muntazam oltiburchakning perimetri 204 cm. Tomonining uzunligini toping.', 'Периметр правильного шестиугольника 204 см. Найди длину стороны.', 34, 'perim', { unit: cm, vis: { k: 'poly', n: 6, side: 'a = ?' } }),
  Q(8, 'Kvadratning perimetri 148 cm. Tomonining uzunligini toping.', 'Периметр квадрата 148 см. Найди длину стороны.', 37, 'perim', { unit: cm, vis: { k: 'poly', n: 4, side: 'a = ?' } }),
  Q(8, 'Teng tomonli uchburchakning perimetri 129 cm. Tomonining uzunligini toping.', 'Периметр равностороннего треугольника 129 см. Найди длину стороны.', 43, 'perim', { unit: cm, vis: { k: 'poly', n: 3, side: 'a = ?' } }),
  Q(9, 'Usta bir oyda 456 ta detal yasadi, bu uning ikkita shogirdi birgalikda yasaganidan 2 marta ko‘p. Shogirdlardan biri 107 ta detal yasagan. Ikkinchi shogird nechta detal yasagan?', 'Мастер за месяц сделал 456 деталей — в 2 раза больше, чем два его ученика вместе. Один ученик сделал 107 деталей. Сколько сделал второй?', 121, 'word'),
  CH(10, '5 ta xaltachada 80 ta tanga bor. 1- va 2-xaltada 32 ta, 2- va 3-xaltada 36 ta, 3- va 4-xaltada 35 ta, 4- va 5-xaltada 29 ta. Qaysi xaltada eng ko‘p tanga bor?', 'В 5 мешочках 80 монет. В 1-м и 2-м — 32, во 2-м и 3-м — 36, в 3-м и 4-м — 35, в 4-м и 5-м — 29. В каком мешочке монет больше всего?', [L('1-xalta', '1-й'), L('2-xalta', '2-й'), L('3-xalta', '3-й'), L('4-xalta', '4-й')], 2, 'logic', { hint: L('5-xalta: 80 − 32 − 35 = 13. Keyin: 16, 19, 17, 15.', '5-й: 80 − 32 − 35 = 13. Дальше: 16, 19, 17, 15.') }),
  Q(10, 'Shu masalada beshinchi xaltachada nechta tanga bor?', 'Сколько монет в пятом мешочке в этой задаче?', 13, 'logic'),
  X(11, '684 : 4 + 74 · 6', 'order'), X(11, '180 · 5 − 516 : 3', 'order'), X(11, '(696 − 339) : 7', 'order'), X(11, '(465 + 287) : 8', 'order'),
  Q(12, '3 ta bir xil futbolka uchun 270 000 so‘m, 2 ta bir xil ko‘ylak uchun 240 000 so‘m to‘landi. Ko‘ylak futbolkadan necha so‘m qimmat?', 'За 3 одинаковые футболки заплатили 270 000 сумов, а за 2 одинаковые рубашки — 240 000 сумов. На сколько сумов рубашка дороже футболки?', 30000, 'money', { unit: som, vis: { k: 'table', rows: [['', L('narxi', 'цена'), L('soni', 'кол-во'), L('jami', 'всего')], [L('futbolka', 'футболка'), '?', 3, '270 000'], [L('ko‘ylak', 'рубашка'), '?', 2, '240 000']] } }),
  EQ(6, '1 782 + □ = 372 · 8', 1194, 'eq'), EQ(6, '9 041 − □ = 705 · 4', 6221, 'eq'),
  Q(7, 'Bir sutkada bitta tol 215 litr, terak esa 845 litr suvni tuproqdan o‘zlashtiradi. 3 ta tol va 2 ta terak bir sutkada qancha suv o‘zlashtiradi?', 'За сутки одна ива берёт из почвы 215 литров воды, а тополь — 845 литров. Сколько воды берут за сутки 3 ивы и 2 тополя?', 2335, 'mul31', { unit: lt }),
  Q(8, 'Guldastada 12 ta qizil gul bor, sariq gullar esa ulardan 3 marta ko‘p. Guldastada jami nechta gul bor?', 'В букете 12 красных цветов, а жёлтых в 3 раза больше. Сколько всего цветов в букете?', 48, 'word'),
  Q(8, '5 ta daraxtda 3 tadan, 6 ta daraxtda esa 2 tadan uya bor. Bu daraxtlarda jami nechta uya bor?', 'На 5 деревьях по 3 гнезда, а на 6 деревьях по 2 гнезда. Сколько всего гнёзд на этих деревьях?', 27, 'word'),
  CMR(9, '2 m 3 dm 8 cm + 456 cm', '6 m 9 dm 8 cm', '<'), CMR(9, '927 cm − 7 m 2 dm 9 cm', '1 m 8 dm 9 cm', '>'), CMR(9, '3 m 9 dm 4 cm + 2 m 6 cm', '5 m 9 dm', '>'), CMR(9, '8 m 1 dm − 2 m 3 dm 5 cm', '5 m 8 dm', '<'),
  Q(10, 'Diagrammaga qarang. Bog‘dan jami necha kilogramm meva yig‘ilgan?', 'Посмотри на диаграмму. Сколько всего килограммов фруктов собрали в саду?', 112, 'add1000', { unit: kg, vis: FRUIT35 }),
  Q(10, 'Shaftoli olmaga nisbatan necha kilogramm ko‘p yig‘ilgan?', 'На сколько килограммов персиков собрали больше, чем яблок?', 24, 'add100', { unit: kg, vis: FRUIT35 }),
  Q(11, 'Ikkita yashikda jami 40 kg apelsin bor edi. Birinchi yashikdan 4 kg olib, ikkinchisiga solindi va yashiklardagi massa tenglashdi. Dastlab birinchi yashikda necha kilogramm apelsin bo‘lgan?', 'В двух ящиках было 40 кг апельсинов. Из первого переложили 4 кг во второй, и масса в ящиках стала одинаковой. Сколько килограммов было в первом ящике сначала?', 24, 'logic', { unit: kg }),
  Q(12, 'Har bir guldastada 7 ta sallagul bor. 23 ta guldastada nechta gul bor?', 'В каждом букете 7 пионов. Сколько цветов в 23 букетах?', 161, 'mul21'),
  Q(12, 'Har bir guldastada 9 ta gerbera bor. 153 ta guldan nechta guldasta chiqadi?', 'В каждом букете 9 гербер. Сколько букетов получится из 153 цветов?', 17, 'ldiv3'),
  Q(12, '30 ta guldastada 210 ta kartoshkagul bor. Bitta guldastada nechta gul bor?', 'В 30 букетах 210 георгинов. Сколько цветов в одном букете?', 7, 'divround'),
  X(13, '430 − (448 : 4 + 27) · 6 : 3', 'order'), X(13, '827 − 175 : 5 · 4 + 328 : 8', 'order'),
  COL(14, '325*9', 'mul31'), COL(14, '706*7', 'mul31'), DV(14, '8827/7'), DV(14, '2248/8'),
  Q(15, 'Bog‘dan tushgacha 450 kg, tushdan keyin esa undan 2 marta kam olma terib olindi. Jami qancha olma terib olingan?', 'В саду до обеда собрали 450 кг яблок, а после обеда — в 2 раза меньше. Сколько всего яблок собрали?', 675, 'word', { unit: kg }),
  Q(15, 'Shu hosilning hammasi (675 kg) 9 kg dan qilib yashiklarga joylansa, nechta yashik kerak bo‘ladi?', 'Весь этот урожай (675 кг) разложили в ящики по 9 кг. Сколько ящиков понадобится?', 75, 'ldiv3'),
  EQ(16, '(1 669 − 185 · 9) · □ = 392', 98, 'eq'), EQ(16, '□ : (26 · 8 − 199) = 35', 315, 'eq'),
  Q(17, 'Asalarichida 12 ta idishda 2 kg dan va 16 ta idishda 5 kg dan asal bor. Asalarichida jami qancha asal bor?', 'У пчеловода 12 банок по 2 кг мёда и 16 банок по 5 кг. Сколько всего мёда у пчеловода?', 104, 'word', { unit: kg }),
  PK(18, 'TO‘G‘RI bajarilgan barcha hisoblashlarni belgilang.', 'Отметь все ВЕРНО выполненные вычисления.', ['780 − 92 · 7 = 136', '119 · 8 + 340 : 5 = 920', '148 − 264 : 6 = 14', '300 − 128 : 4 · 7 = 76'], [0, 3], 'order'),
  X(18, '119 · 8 + 340 : 5', 'order'), X(18, '148 − 264 : 6', 'order'),
  Q(19, 'Pichan bog‘lamining massasi 135 kg. Otlar uni 3 kunda, qo‘ylar esa 9 kunda yeb tugatadi. Otlar qo‘ylarga nisbatan bir kunda necha kilogramm ko‘p pichan yeydi?', 'Тюк сена весит 135 кг. Лошади съедают его за 3 дня, а овцы — за 9 дней. На сколько килограммов больше сена съедают за день лошади, чем овцы?', 30, 'word', { unit: kg }),
  Q(20, 'Bir boshoqda 18 ta boshoqcha bor. Har bir boshoqchada 3 tadan bug‘doy doni bor. 7 ta boshoqda nechta bug‘doy doni bo‘ladi?', 'В одном колосе 18 колосков. В каждом колоске по 3 зерна пшеницы. Сколько зёрен в 7 колосьях?', 378, 'mul31'),
]);

/* ============ Darslikdan tashqari qo‘shimcha mustahkamlash (mavzular doirasida) ============ */
(() => {
  const mix = (skill, p, fn) => { const old = GEN[skill]; if (!old) return; GEN[skill] = () => { if (Math.random() < p) { try { const t = fn(); if (t) return t; } catch (e) { } } return old(); }; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const QQ = (uz, ru, a, skill, extra = {}) => ({ type: 'num', q: L(uz, ru), a, skill, ...extra });
  /* amallar zanjiri */
  const chain = (skill, big) => () => {
    let v = big ? rnd(2, 9) * 10 : rnd(2, 9) * rnd(2, 6); const start = v, ops = [];
    for (let k = 0; k < rnd(3, 5); k++) {
      const c = []; if (big) { if (v <= 900) c.push('m'); if (v % 10 === 0 && v > 10) c.push('d'); c.push('a'); if (v > 30) c.push('s'); } else { if (v <= 20) c.push('m'); const ds = [2, 3, 4, 5, 6, 7, 8, 9].filter(d => v % d === 0 && v / d > 1); if (ds.length) c.push('d', 'd'); c.push('a'); if (v > 12) c.push('s'); }
      const o = pick(c);
      if (o === 'm') { const m = big ? 10 : rnd(2, 5); v *= m; ops.push('· ' + m); }
      else if (o === 'd') { const d = big ? 10 : pick([2, 3, 4, 5, 6, 7, 8, 9].filter(d => v % d === 0 && v / d > 1)); v /= d; ops.push(': ' + d); }
      else if (o === 'a') { const a = big ? rnd(1, 9) * 10 : rnd(3, 28); v += a; ops.push('+ ' + a); }
      else { const s = big ? rnd(1, Math.min(9, Math.floor(v / 10) - 1)) * 10 : rnd(2, v - 4); v -= s; ops.push('− ' + s); }
    }
    return QQ('Amallarni zanjir bo‘ylab bajaring.', 'Выполни действия по цепочке.', v, skill, { vis: { k: 'chain', start, ops } });
  };
  mix('order', .22, chain('order', false)); mix('mul10', .15, chain('mul10', true)); mix('div10', .15, chain('div10', true));
  /* karralilarni belgilash */
  mix('divtab', .2, () => { const k = rnd(3, 9); const good = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, rnd(2, 4)).map(m => k * m); const badS = new Set(); while (badS.size < 8 - good.length) { const x = rnd(10, 81); if (x % k) badS.add(x); } const items = shuffle([...good, ...badS]); return { type: 'pick', q: L(`${k} ga bo‘linadigan barcha sonlarni belgilang.`, `Отметь все числа, которые делятся на ${k}.`), items: items.map(String), ok: items.map((x, i) => x % k === 0 ? i : -1).filter(i => i >= 0), skill: 'divtab' }; });
  /* yaxlit / juft sonlar */
  mix('round', .25, () => { const s = new Set(); while (s.size < 8) s.add(Math.random() < .45 ? rnd(11, 989) * 10 : rnd(101, 9999)); const items = [...s]; const ok = items.map((x, i) => x % 10 === 0 ? i : -1).filter(i => i >= 0); if (!ok.length) return null; return { type: 'pick', q: L('Barcha yaxlit sonlarni belgilang.', 'Отметь все круглые числа.'), items: items.map(fmt), ok, skill: 'round' }; });
  /* kataklar: perimetr va yuz */
  mix('perim', .28, () => { const w = rnd(2, 9), hh = rnd(2, 6), area = Math.random() < .5; const vis = { k: 'grid', cell: 22, rows: Array(hh).fill(pick(['A', 'B', 'C', 'D', 'E', 'F']).repeat(w)) }; return area ? QQ('Shaklning yuzini kataklarda toping.', 'Найди площадь фигуры в клетках.', w * hh, 'perim', { vis }) : QQ('Shaklning perimetrini katak tomonlarida toping.', 'Найди периметр фигуры в сторонах клетки.', 2 * (w + hh), 'perim', { vis }); });
  /* kupyuralar */
  mix('money', .3, () => { const vals = shuffle([1000, 2000, 5000, 10000, 20000, 50000, 100000]).slice(0, rnd(2, 3)).sort((a, b) => b - a); const notes = vals.map(v => [v, rnd(1, 5)]); return QQ('Rasmda jami qancha pul bor?', 'Сколько всего денег на рисунке?', notes.reduce((s, [v, c]) => s + v * c, 0), 'money', { unit: L('so‘m', 'сум'), vis: { k: 'money', notes } }); });
  /* tushirib qoldirilgan raqam */
  const star = (skill, sub) => () => { const a = rnd(1200, 5800), b = rnd(1100, 3900); const x = sub ? a + b : a, y = b, r = sub ? a : a + b; const s = String(x), p = rnd(1, 3), d = +s[p]; const shown = fmt(x).replace(/\d/g, (() => { let i = -1; return ch => (++i === p ? '*' : ch); })()); return QQ(`Yulduzcha o‘rnidagi raqamni toping: ${shown} ${sub ? '−' : '+'} ${fmt(y)} = ${fmt(r)}.`, `Найди цифру вместо звёздочки: ${shown} ${sub ? '−' : '+'} ${fmt(y)} = ${fmt(r)}.`, d, skill); };
  mix('addbig', .14, star('addbig', false)); mix('subbig', .14, star('subbig', true));
  /* soat: mashg‘ulot qachon tugaydi */
  mix('time', .25, () => { const h0 = rnd(7, 17), m0 = pick([0, 10, 15, 20, 30, 40, 45, 50]), dh = rnd(1, 3), dm = pick([0, 15, 20, 30, 45]); const tot = h0 * 60 + m0 + dh * 60 + dm; const dur = dm ? L(`${dh} soat ${dm} minut`, `${dh} ч ${dm} мин`) : L(`${dh} soat`, `${dh} ч`); return { type: 'time', q: L(`Mashg‘ulot soat ko‘rsatgan vaqtda boshlanib, ${dur.uz} davom etadi. U soat nechada tugaydi?`, `Занятие начинается во время, которое показывают часы, и длится ${dur.ru}. Во сколько оно закончится?`), a: [Math.floor(tot / 60), tot % 60], skill: 'time', hint: HINTS.time, vis: { k: 'clock', times: [`${h0}:${String(m0).padStart(2, '0')}`] } }; });
  /* uchlik qonuniyati */
  mix('logic', .3, () => { const mul = Math.random() < .5; const rows = []; for (let i = 0; i < 4; i++) { const a = mul ? rnd(2, 9) : rnd(11, 48), b = mul ? rnd(2, 9) : rnd(11, 48); rows.push([mul ? a * b : a + b, a, b]); } const ans = rows[3][0]; rows[3][0] = '?'; return QQ('Qonuniyatni toping va so‘roq belgisi o‘rnidagi sonni ayting.', 'Найди закономерность и назови число вместо знака вопроса.', ans, 'logic', { vis: TRI(rows), hint: mul ? L('Pastdagi ikki sonni ko‘paytiring.', 'Перемножь два нижних числа.') : L('Pastdagi ikki sonni qo‘shing.', 'Сложи два нижних числа.') }); });
  /* diagramma o‘qish */
  mix('add1000', .12, () => { const names = shuffle([['olma', 'яблоки'], ['nok', 'груши'], ['uzum', 'виноград'], ['anor', 'гранаты'], ['shaftoli', 'персики'], ['o‘rik', 'абрикосы']]).slice(0, 4); const data = names.map(([u, r]) => [L(u, r), rnd(2, 9) * 10]); return QQ('Diagrammaga qarang. Jami necha kilogramm meva yig‘ilgan?', 'Посмотри на диаграмму. Сколько всего килограммов фруктов собрали?', data.reduce((s, d) => s + d[1], 0), 'add1000', { unit: L('kg', 'кг'), vis: { k: 'chart', step: 10, max: 90, unit: L('kg', 'кг'), data } }); });
})();
