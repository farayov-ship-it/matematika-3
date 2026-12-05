/* Task generators — fresh practice tasks for every topic of the textbook */
const L = (uz, ru) => ({ uz, ru });

const SKILLS = {
  add100: L('100 gacha qo‘shish va ayirish', 'Сложение и вычитание до 100'),
  tab: L('Ko‘paytirish jadvali', 'Таблица умножения'),
  divtab: L('Jadval bo‘yicha bo‘lish', 'Табличное деление'),
  order: L('Amallar tartibi', 'Порядок действий'),
  add1000: L('1000 gacha qo‘shish va ayirish', 'Сложение и вычитание до 1000'),
  eq: L('Tenglamalar', 'Уравнения'),
  length: L('Uzunlik birliklari', 'Единицы длины'),
  perim: L('Perimetr va yuz', 'Периметр и площадь'),
  word: L('Matnli masalalar', 'Текстовые задачи'),
  thousands: L('Minglar', 'Тысячи'),
  pv: L('Xonalar va sinflar', 'Разряды и классы'),
  readwrite: L('Ko‘p xonali sonlarni o‘qish va yozish', 'Чтение и запись многозначных чисел'),
  compare: L('Sonlarni taqqoslash', 'Сравнение чисел'),
  round: L('Yaxlit sonlar', 'Круглые числа'),
  expand: L('Xona qo‘shiluvchilari yig‘indisi', 'Сумма разрядных слагаемых'),
  addbig: L('Ko‘p xonali sonlarni qo‘shish', 'Сложение многозначных чисел'),
  subbig: L('Ko‘p xonali sonlarni ayirish', 'Вычитание многозначных чисел'),
  mul10: L('10, 100, 1000 ga ko‘paytirish', 'Умножение на 10, 100, 1000'),
  div10: L('10, 100, 1000 ga bo‘lish', 'Деление на 10, 100, 1000'),
  assoc: L('Ko‘paytirishning guruhlash xossasi', 'Сочетательное свойство умножения'),
  mulround: L('Yaxlit sonlarni ko‘paytirish', 'Умножение круглых чисел'),
  divround: L('Yaxlit sonlarni bo‘lish', 'Деление круглых чисел'),
  money: L('Pul va xarid', 'Деньги и покупки'),
  time: L('Vaqt', 'Время'),
  roman: L('Rim raqamlari', 'Римские цифры'),
  mulsum: L('Yig‘indini songa ko‘paytirish', 'Умножение суммы на число'),
  muldiff: L('Ayirmani songa ko‘paytirish', 'Умножение разности на число'),
  mul21: L('Ikki xonali sonni bir xonali songa ko‘paytirish', 'Умножение двузначного на однозначное'),
  mul31: L('Uch xonali sonni bir xonali songa ko‘paytirish', 'Умножение трёхзначного на однозначное'),
  divsum: L('Yig‘indini songa bo‘lish', 'Деление суммы на число'),
  div21: L('Ikki xonali sonni bir xonali songa bo‘lish', 'Деление двузначного на однозначное'),
  rem: L('Qoldiqli bo‘lish', 'Деление с остатком'),
  ldiv2: L('Burchak usulida bo‘lish (2 xonali)', 'Деление уголком (двузначное)'),
  ldiv3: L('Burchak usulida bo‘lish (3 xonali)', 'Деление уголком (трёхзначное)'),
  logic: L('Mantiqiy masalalar', 'Логические задачи'),
  cipher: L('Sirli so‘zlar', 'Тайные слова'),
};

const HINTS = {
  order: L('Avval qavs ichidagi amallar, keyin ko‘paytirish va bo‘lish, oxirida qo‘shish va ayirish bajariladi.', 'Сначала действия в скобках, потом умножение и деление, в конце сложение и вычитание.'),
  eqAdd: L('Noma’lum qo‘shiluvchini topish uchun yig‘indidan ma’lum qo‘shiluvchini ayiramiz.', 'Чтобы найти неизвестное слагаемое, из суммы вычитаем известное слагаемое.'),
  eqSubMin: L('Noma’lum kamayuvchini topish uchun ayirmaga ayriluvchini qo‘shamiz.', 'Чтобы найти уменьшаемое, к разности прибавляем вычитаемое.'),
  eqSubSub: L('Noma’lum ayriluvchini topish uchun kamayuvchidan ayirmani ayiramiz.', 'Чтобы найти вычитаемое, из уменьшаемого вычитаем разность.'),
  eqMul: L('Noma’lum ko‘paytuvchini topish uchun ko‘paytmani ma’lum ko‘paytuvchiga bo‘lamiz.', 'Чтобы найти неизвестный множитель, произведение делим на известный множитель.'),
  eqDivD: L('Noma’lum bo‘linuvchini topish uchun bo‘linmani bo‘luvchiga ko‘paytiramiz.', 'Чтобы найти делимое, частное умножаем на делитель.'),
  eqDivS: L('Noma’lum bo‘luvchini topish uchun bo‘linuvchini bo‘linmaga bo‘lamiz.', 'Чтобы найти делитель, делимое делим на частное.'),
  mul10: L('Sonni 10, 100, 1000 ga ko‘paytirish uchun uning oxiriga bitta, ikkita yoki uchta nol yoziladi.', 'Чтобы умножить на 10, 100, 1000, припиши к числу один, два или три нуля.'),
  div10: L('10, 100, 1000 ga bo‘lish uchun sonning oxiridagi bitta, ikkita yoki uchta nolni o‘chiramiz.', 'Чтобы разделить на 10, 100, 1000, зачеркни в конце числа один, два или три нуля.'),
  mulround: L('Nollarga e’tibor bermay, noldan farqli qismlarni ko‘paytiring, keyin ikkala sondagi nollarni oxiriga yozing.', 'Перемножь числа без нулей, затем допиши в конце столько нулей, сколько их в обоих множителях.'),
  divround: L('Bo‘linuvchi va bo‘luvchidagi bir xil miqdordagi nollarni qisqartiring, keyin bo‘ling.', 'Зачеркни одинаковое количество нулей в делимом и делителе, затем дели.'),
  compare: L('Raqamlari ko‘p son katta. Raqamlar soni teng bo‘lsa, chapdan birinchi farq qiladigan raqamni solishtiring.', 'Больше то число, в котором больше цифр. Если цифр поровну — сравни первую слева различающуюся цифру.'),
  mulsum: L('(a + b) · c = a · c + b · c', '(a + b) · c = a · c + b · c'),
  muldiff: L('(a − b) · c = a · c − b · c', '(a − b) · c = a · c − b · c'),
  mul21: L('Ikki xonali sonni o‘nliklar va birliklar yig‘indisiga ajrating: 12 · 7 = 10 · 7 + 2 · 7.', 'Разложи двузначное число на десятки и единицы: 12 · 7 = 10 · 7 + 2 · 7.'),
  divsum: L('(a + b) : c = a : c + b : c — har bir qo‘shiluvchini alohida bo‘ling.', '(a + b) : c = a : c + b : c — дели каждое слагаемое отдельно.'),
  div21: L('Bo‘linuvchini bo‘lishga qulay qo‘shiluvchilarga ajrating: 46 : 2 = 40 : 2 + 6 : 2.', 'Разложи делимое на удобные слагаемые: 46 : 2 = 40 : 2 + 6 : 2.'),
  rem: L('Bo‘linuvchidan kichik va bo‘luvchiga bo‘linadigan eng katta sonni toping. Qoldiq har doim bo‘luvchidan kichik!', 'Найди наибольшее число, не больше делимого, которое делится на делитель. Остаток всегда меньше делителя!'),
  col: L('Birliklardan boshlang: birlar ostiga birlar, o‘nlar ostiga o‘nlar. 10 dan oshsa — o‘nlikni eslab qoling.', 'Начинай с единиц: единицы под единицами, десятки под десятками. Если больше 10 — десяток запомни.'),
  colSub: L('Birliklardan boshlang. Yetmasa — qo‘shni xonadan bitta o‘nlik oling.', 'Начинай с единиц. Если не хватает — займи один десяток у соседнего разряда.'),
  ldiv: L('Bo‘linmaning raqamini toping, ko‘paytirib tekshiring, ayiring va keyingi raqamni tushiring.', 'Найди цифру частного, проверь умножением, вычти и снеси следующую цифру.'),
  length: L('1 m = 10 dm, 1 dm = 10 cm, 1 cm = 10 mm. 1 m = 100 cm.', '1 м = 10 дм, 1 дм = 10 см, 1 см = 10 мм. 1 м = 100 см.'),
  perimRect: L('To‘g‘ri to‘rtburchak perimetri: (bo‘yi + eni) · 2', 'Периметр прямоугольника: (длина + ширина) · 2'),
  perimReg: L('Muntazam ko‘pburchak perimetri: tomon uzunligi · tomonlar soni', 'Периметр правильного многоугольника: длина стороны · число сторон'),
  pv: L('O‘ngdan chapga: birlar, o‘nlar, yuzlar, minglar, o‘n minglar, yuz minglar.', 'Справа налево: единицы, десятки, сотни, тысячи, десятки тысяч, сотни тысяч.'),
  time: L('1 soat = 60 minut. Tugash vaqtidan boshlanish vaqtini ayiring.', '1 час = 60 минут. Из времени окончания вычти время начала.'),
  assoc: L('Ko‘paytuvchilarni qulay guruhlang: 5 · 2 = 10, 25 · 4 = 100.', 'Группируй множители удобно: 5 · 2 = 10, 25 · 4 = 100.'),
  roman: L('I = 1, V = 5, X = 10, L = 50, C = 100. Kichik raqam kattasidan oldin tursa, ayiriladi: IX = 9.', 'I = 1, V = 5, X = 10, L = 50, C = 100. Меньшая цифра перед большей вычитается: IX = 9.'),
  expand: L('Sonni xonalarga ajrating: 34 792 = 30 000 + 4 000 + 700 + 90 + 2.', 'Разложи число по разрядам: 34 792 = 30 000 + 4 000 + 700 + 90 + 2.'),
  times: L('Necha marta ko‘p — kattasini kichigiga bo‘lamiz. Nechtaga ko‘p — kattasidan kichigini ayiramiz.', 'Во сколько раз больше — делим большее на меньшее. На сколько больше — вычитаем.'),
};

const E = (expr, skill, extra = {}) => ({ type: 'num', expr, a: evalExpr(expr), skill, src: 'gen', ...extra });

const GEN = {
  add100() { const a = rnd(11, 89), b = rnd(5, 99 - a); return Math.random() < .5 ? E(`${a} + ${b}`, 'add100') : E(`${a + b} − ${b}`, 'add100'); },
  tab() { const a = rnd(2, 9), b = rnd(2, 9); return E(`${a} · ${b}`, 'tab'); },
  divtab() { const a = rnd(2, 9), b = rnd(2, 9); return E(`${a * b} : ${a}`, 'divtab'); },
  order() {
    const f = pick([
      () => `${rnd(2, 9)} · ${rnd(2, 9)} + ${rnd(10, 60)}`,
      () => { const b = rnd(2, 9), q = rnd(2, 9); return `${rnd(20, 90)} − ${b * q} : ${b}`; },
      () => { const a = rnd(10, 40), b = rnd(10, 40), d = pick([2, 3, 4, 5, 6, 7, 8, 9]); const s = a + b; const s2 = s - (s % d); return `(${a} + ${s2 - a}) : ${d}`; },
      () => `(${rnd(40, 80)} − ${rnd(20, 39)}) · ${rnd(2, 5)}`,
      () => { const d = rnd(2, 9), q = rnd(2, 9); return `${d * q} : ${d} + ${rnd(2, 9)} · ${rnd(2, 9)}`; },
    ]);
    return E(f(), 'order', { hint: HINTS.order });
  },
  add1000() { const a = rnd(120, 780), b = rnd(50, 999 - a); return Math.random() < .5 ? E(`${a} + ${b}`, 'add1000') : E(`${a + b} − ${b}`, 'add1000'); },
  eq() {
    const k = rnd(0, 5), x = rnd(12, 480), b = rnd(10, 300);
    if (k === 0) return { type: 'eq', expr: `□ + ${b} = ${x + b}`, a: x, skill: 'eq', hint: HINTS.eqAdd };
    if (k === 1) return { type: 'eq', expr: `□ − ${b} = ${x}`, a: x + b, skill: 'eq', hint: HINTS.eqSubMin };
    if (k === 2) return { type: 'eq', expr: `${x + b} − □ = ${x}`, a: b, skill: 'eq', hint: HINTS.eqSubSub };
    const m = rnd(2, 9), y = rnd(2, 9);
    if (k === 3) return { type: 'eq', expr: `${m} · □ = ${m * y}`, a: y, skill: 'eq', hint: HINTS.eqMul };
    if (k === 4) return { type: 'eq', expr: `□ : ${m} = ${y}`, a: m * y, skill: 'eq', hint: HINTS.eqDivD };
    return { type: 'eq', expr: `${m * y} : □ = ${y}`, a: m, skill: 'eq', hint: HINTS.eqDivS };
  },
  length() {
    const k = rnd(0, 4);
    if (k === 0) { const m = rnd(1, 9), d = rnd(0, 9), c = rnd(0, 9); return { type: 'num', q: L(`${m} m ${d} dm ${c} cm — necha santimetr?`, `${m} м ${d} дм ${c} см — сколько сантиметров?`), a: m * 100 + d * 10 + c, unit: 'cm', skill: 'length', hint: HINTS.length }; }
    if (k === 1) { const d = rnd(1, 9), c = rnd(0, 9), mm = rnd(0, 9); return { type: 'num', q: L(`${d} dm ${c} cm ${mm} mm — necha millimetr?`, `${d} дм ${c} см ${mm} мм — сколько миллиметров?`), a: d * 100 + c * 10 + mm, unit: 'mm', skill: 'length', hint: HINTS.length }; }
    if (k === 2) { const m = rnd(2, 9); return { type: 'num', q: L(`${m * 100} cm — necha metr?`, `${m * 100} см — сколько метров?`), a: m, unit: 'm', skill: 'length', hint: HINTS.length }; }
    if (k === 3) { const a = rnd(2, 9); return { type: 'num', q: L(`${a} m — necha detsimetr?`, `${a} м — сколько дециметров?`), a: a * 10, unit: 'dm', skill: 'length', hint: HINTS.length }; }
    const a = rnd(12, 59), b = rnd(12, 59);
    return { type: 'num', q: L(`${Math.floor(a / 10)} dm ${a % 10} cm + ${Math.floor(b / 10)} dm ${b % 10} cm = ? cm`, `${Math.floor(a / 10)} дм ${a % 10} см + ${Math.floor(b / 10)} дм ${b % 10} см = ? см`), a: a + b, unit: 'cm', skill: 'length', hint: HINTS.length };
  },
  perim() {
    const k = rnd(0, 2);
    if (k === 0) { const a = rnd(4, 30), b = rnd(2, a - 1); return { type: 'num', q: L(`To‘g‘ri to‘rtburchakning bo‘yi ${a} cm, eni ${b} cm. Perimetrini toping.`, `Длина прямоугольника ${a} см, ширина ${b} см. Найди периметр.`), vis: { k: 'rect', a, b }, a: 2 * (a + b), unit: 'cm', skill: 'perim', hint: HINTS.perimRect }; }
    if (k === 1) { const n = rnd(3, 8), s = rnd(3, 25); const nm = { 3: ['uchburchak', 'треугольника'], 4: ['kvadrat', 'квадрата'], 5: ['beshburchak', 'пятиугольника'], 6: ['oltiburchak', 'шестиугольника'], 7: ['yettiburchak', 'семиугольника'], 8: ['sakkizburchak', 'восьмиугольника'] }[n]; return { type: 'num', q: L(`Muntazam ${nm[0]}ning tomoni ${s} cm. Perimetrini toping.`, `Сторона правильного ${nm[1]} ${s} см. Найди периметр.`), vis: { k: 'poly', n, side: s }, a: n * s, unit: 'cm', skill: 'perim', hint: HINTS.perimReg }; }
    const s = rnd(2, 12); return { type: 'num', q: L(`Kvadratning perimetri ${4 * s} cm. Uning tomoni necha santimetr?`, `Периметр квадрата ${4 * s} см. Чему равна его сторона?`), vis: { k: 'poly', n: 4, side: '?' }, a: s, unit: 'cm', skill: 'perim', hint: HINTS.perimReg };
  },
  thousands() { const a = rnd(1, 60), b = rnd(1, 30); return Math.random() < .5 ? E(`${a} 000 + ${b} 000`, 'thousands') : E(`${a + b} 000 − ${b} 000`, 'thousands'); },
  pv() {
    const n = rnd(10000, 999999); const s = String(n); const pos = rnd(0, s.length - 1);
    const names = [L('birlar', 'единиц'), L('o‘nlar', 'десятков'), L('yuzlar', 'сотен'), L('minglar', 'тысяч'), L('o‘n minglar', 'десятков тысяч'), L('yuz minglar', 'сотен тысяч')];
    const idx = s.length - 1 - pos;
    return { type: 'num', q: L(`${fmt(n)} sonining ${names[idx].uz} xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде ${names[idx].ru} в числе ${fmt(n)}?`), a: +s[pos], skill: 'pv', hint: HINTS.pv, vis: { k: 'pv', n } };
  },
  readwrite() {
    const k = rnd(0, 1);
    if (k === 0) { const th = rnd(1, 999), un = rnd(0, 999); return { type: 'num', q: L(`Sonni raqamlar bilan yozing: ${th} ta minglik va ${un} ta birlik`, `Запиши цифрами: ${th} тысяч и ${un} единиц`), a: th * 1000 + un, skill: 'readwrite' }; }
    const n = rnd(1000, 99999); const s = String(n);
    return { type: 'num', q: L(`${fmt(n)} sonida nechta to‘liq minglik bor?`, `Сколько всего полных тысяч в числе ${fmt(n)}?`), a: Math.floor(n / 1000), skill: 'readwrite', hint: L('Minglar sinfidagi sonni o‘qing.', 'Прочитай число в классе тысяч.') };
  },
  compare() {
    const k = rnd(0, 2);
    let A, B;
    if (k === 0) { A = rnd(1000, 999999); B = Math.random() < .5 ? A + pick([-1, 1]) * rnd(1, 900) : +String(A).split('').reverse().join(''); if (Math.random() < .12) B = A; }
    else if (k === 1) { A = rnd(100, 9999); B = rnd(100, 99999); }
    else { const x = rnd(100, 900), y = rnd(100, 900), d = rnd(1, 30); A = `${x} + ${y}`; B = `${x} + ${y + pick([-d, d, 0])}`; }
    return mkCmp(A, B, 'compare');
  },
  round() {
    const k = rnd(0, 1);
    if (k === 0) { const set = shuffle([rnd(1, 99) * 10, rnd(1, 99) * 100, rnd(101, 999), rnd(1001, 9999), rnd(1, 9) * 1000, rnd(11, 99) * 10 + rnd(1, 9)]); return { type: 'choice', q: L('Qaysi son yaxlit son?', 'Какое число круглое?'), opts: set.slice(0, 4).map(fmt), a: -1, check: v => /0$/.test(String(v).replace(/\D/g, '')), skill: 'round', hint: L('Bir yoki bir nechta nol bilan tugaydigan son yaxlit son deyiladi.', 'Круглое число оканчивается одним или несколькими нулями.') }; }
    const n = rnd(11, 989) * 10; return { type: 'num', q: L(`${fmt(n)} sonidan keyin keladigan sonni yozing.`, `Запиши число, следующее за ${fmt(n)}.`), a: n + 1, skill: 'round' };
  },
  expand() {
    const n = rnd(1000, 99999); const s = String(n); const parts = s.split('').map((d, k) => +d * 10 ** (s.length - 1 - k)).filter(x => x);
    const hide = rnd(0, parts.length - 1);
    return { type: 'eq', expr: parts.map((p, k) => k === hide ? '□' : fmt(p)).join(' + ') + ' = ' + fmt(n), a: parts[hide], skill: 'expand', hint: HINTS.expand };
  },
  addbig() { const a = rnd(1000, 59999), b = rnd(500, 39999); return { type: 'col', op: '+', x: a, y: b, a: a + b, skill: 'addbig', hint: HINTS.col }; },
  subbig() { const a = rnd(2000, 99999), b = rnd(300, a - 100); return { type: 'col', op: '−', x: a, y: b, a: a - b, skill: 'subbig', hint: HINTS.colSub }; },
  mul10() { const m = pick([10, 100, 1000]); const a = rnd(2, m === 1000 ? 99 : 999); return E(`${a} · ${fmt(m)}`, 'mul10', { hint: HINTS.mul10 }); },
  div10() { const m = pick([10, 100, 1000]); const a = rnd(2, 999); return E(`${fmt(a * m)} : ${fmt(m)}`, 'div10', { hint: HINTS.div10 }); },
  assoc() { const f = pick([() => `${rnd(2, 49)} · 5 · 2`, () => `5 · ${rnd(2, 49)} · 2`, () => `2 · ${rnd(2, 9)} · 50`, () => `25 · ${rnd(2, 9)} · 4`, () => `(${rnd(2, 9)} · 2) · 5`]); return E(f(), 'assoc', { hint: HINTS.assoc }); },
  mulround() { const a = rnd(2, 9) * pick([10, 100]), b = rnd(2, 9) * pick([1, 10, 100]); return E(`${fmt(a)} · ${fmt(b)}`, 'mulround', { hint: HINTS.mulround }); },
  divround() { const k = rnd(0, 1); if (k) { const d = rnd(2, 9), q = rnd(2, 9) * pick([10, 100, 1000]); return E(`${fmt(d * q)} : ${d}`, 'divround', { hint: HINTS.divround }); } const d = rnd(2, 9) * pick([10, 100]), q = rnd(2, 9) * pick([1, 10]); return E(`${fmt(d * q)} : ${fmt(d)}`, 'divround', { hint: HINTS.divround }); },
  money() {
    const den = shuffle([1000, 2000, 5000, 10000, 20000, 50000, 100000]).slice(0, rnd(1, 3)).sort((a, b) => b - a);
    const notes = den.map(v => [v, rnd(1, v >= 50000 ? 4 : 9)]);
    return { type: 'num', q: L('Rasmdagi pullar jami necha so‘m?', 'Сколько всего сумов на рисунке?'), vis: { k: 'money', notes }, a: notes.reduce((s, [v, c]) => s + v * c, 0), unit: L('so‘m', 'сум'), skill: 'money' };
  },
  time() {
    const h1 = rnd(6, 13), m1 = pick([0, 10, 15, 20, 30, 40, 45]); const dur = rnd(40, 300); const t2 = h1 * 60 + m1 + dur; const h2 = Math.floor(t2 / 60), m2 = t2 % 60;
    const p = n => String(n).padStart(2, '0');
    return { type: 'time', q: L(`Boshlanishi ${h1}:${p(m1)}, tugashi ${h2}:${p(m2)}. Qancha vaqt o‘tdi?`, `Начало в ${h1}:${p(m1)}, конец в ${h2}:${p(m2)}. Сколько прошло времени?`), vis: { k: 'clock', times: [`${h1}:${m1}`, `${h2}:${m2}`], labels: [L('boshlanishi', 'начало'), L('tugashi', 'конец')] }, a: [Math.floor(dur / 60), dur % 60], skill: 'time', hint: HINTS.time };
  },
  roman() {
    const R = n => { const t = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, c] of t) while (n >= v) { s += c; n -= v; } return s; };
    const n = rnd(2, 120); return { type: 'num', q: L(`${R(n)} rim raqamini arab raqamlari bilan yozing.`, `Запиши римское число ${R(n)} арабскими цифрами.`), a: n, skill: 'roman', hint: HINTS.roman };
  },
  mulsum() { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9); return E(`(${a} + ${b}) · ${c}`, 'mulsum', { hint: HINTS.mulsum }); },
  muldiff() { const a = pick([10, 20, 30, 40, 50, 60, 70]), b = rnd(1, 9), c = rnd(2, 9); return E(`(${a} − ${b}) · ${c}`, 'muldiff', { hint: HINTS.muldiff }); },
  mul21() { const a = rnd(12, 98), b = rnd(2, 9); return Math.random() < .5 ? E(`${a} · ${b}`, 'mul21', { hint: HINTS.mul21 }) : { type: 'col', op: '·', x: a, y: b, a: a * b, skill: 'mul21', hint: HINTS.mul21 }; },
  mul31() { const a = rnd(102, 989), b = rnd(2, 9); return { type: 'col', op: '·', x: a, y: b, a: a * b, skill: 'mul31', hint: HINTS.col }; },
  divsum() { const d = rnd(2, 9), x = rnd(2, 9) * 10 * d / (d % 2 ? 1 : 1), y = rnd(1, 9) * d; const xx = (rnd(1, 9) * 10) * d; return E(`(${xx} + ${y}) : ${d}`, 'divsum', { hint: HINTS.divsum }); },
  div21() { const d = rnd(2, 6), q = rnd(11, Math.floor(99 / d)); return E(`${d * q} : ${d}`, 'div21', { hint: HINTS.div21 }); },
  rem() { const d = rnd(2, 9), q = rnd(1, 10), r = rnd(1, d - 1); const n = d * q + r; return { type: 'qr', expr: `${n} : ${d}`, a: [q, r], skill: 'rem', hint: HINTS.rem, vis: n <= 40 ? { k: 'groups', n, d, icon: pick(['🍎', '⚽', '🍬', '🌷', '🧩']) } : null }; },
  ldiv2() { const d = rnd(2, 9), q = rnd(11, Math.floor(99 / d)); return { type: 'ldiv', x: d * q, y: d, a: q, skill: 'ldiv2', hint: HINTS.ldiv }; },
  ldiv3() { const d = rnd(2, 9), q = rnd(Math.ceil(100 / d), Math.floor(999 / d)); return { type: 'ldiv', x: d * q, y: d, a: q, skill: 'ldiv3', hint: HINTS.ldiv }; },
  word() { return pick(WORD_TEMPLATES)(); },
};

function mkCmp(A, B, skill) {
  const va = typeof A === 'number' ? A : evalExpr(A), vb = typeof B === 'number' ? B : evalExpr(B);
  return { type: 'cmp', l: typeof A === 'number' ? fmt(A) : A, r: typeof B === 'number' ? fmt(B) : B, a: va > vb ? '>' : va < vb ? '<' : '=', skill, hint: HINTS.compare };
}

/* Word-problem templates in the spirit of the textbook */
const WORD_TEMPLATES = [
  () => { const a = rnd(3, 9), b = rnd(4, 9); return { type: 'num', q: L(`Har bir qutida ${b} ta bo‘r bor. ${a} ta qutida nechta bo‘r bor?`, `В каждой коробке ${b} мелков. Сколько мелков в ${a} коробках?`), a: a * b, skill: 'word', vis: { k: 'icons', n: Math.min(a * b, 40), icon: '🖍️' } }; },
  () => { const a = rnd(120, 480), b = rnd(20, 99); return { type: 'num', q: L(`Registonga kecha ${a} nafar, bugun esa kechagidan ${b} nafar ko‘p sayyoh keldi. Ikki kunda jami necha sayyoh keldi?`, `Вчера Регистан посетили ${a} туристов, а сегодня на ${b} больше. Сколько туристов было за два дня?`), a: a + a + b, skill: 'word' }; },
  () => { const p = pick([5000, 6000, 8000, 9000, 12000]), n = rnd(2, 6); return { type: 'num', q: L(`Bitta somsa ${fmt(p)} so‘m turadi. ${n} ta somsa uchun necha so‘m to‘lash kerak?`, `Одна самса стоит ${fmt(p)} сумов. Сколько стоят ${n} самсы?`), a: p * n, unit: L('so‘m', 'сум'), skill: 'word' }; },
  () => { const d = rnd(3, 8), q = rnd(4, 12); return { type: 'num', q: L(`${d * q} ta olma ${d} ta savatga teng taqsimlandi. Har bir savatda nechtadan olma bor?`, `${d * q} яблок разложили поровну в ${d} корзин. Сколько яблок в каждой корзине?`), a: q, skill: 'word', vis: { k: 'icons', n: Math.min(d * q, 48), icon: '🍎' } }; },
  () => { const a = rnd(8, 40), k = rnd(2, 5); return { type: 'num', q: L(`Bog‘da ${a} ta o‘rik va o‘rikdan ${k} marta ko‘p olma daraxti bor. Jami nechta daraxt bor?`, `В саду ${a} абрикосов, а яблонь в ${k} раза больше. Сколько всего деревьев?`), a: a + a * k, skill: 'word', hint: HINTS.times }; },
  () => { const b = rnd(3, 9), q = rnd(3, 9); return { type: 'num', q: L(`Karvondagi tuyalar ${b * q} ta, otlar esa ${b} ta. Tuyalar otlardan necha marta ko‘p?`, `В караване ${b * q} верблюдов и ${b} лошадей. Во сколько раз верблюдов больше?`), a: q, skill: 'word', hint: HINTS.times }; },
  () => { const t = rnd(1200, 8000), u = rnd(300, t - 200); return { type: 'num', q: L(`Omborda ${fmt(t)} kg un bor edi. ${fmt(u)} kg un do‘konlarga jo‘natildi. Omborda qancha un qoldi?`, `На складе было ${fmt(t)} кг муки. ${fmt(u)} кг отправили в магазины. Сколько муки осталось?`), a: t - u, unit: 'kg', skill: 'word' }; },
  () => { const a = rnd(15, 45), b = rnd(10, 60); return { type: 'num', q: L(`Gid qadimiy shaharlar haqida ${a} minut, zamonaviy shaharlar haqida esa undan ${b} minut ko‘p gapirdi. Gid jami necha minut gapirdi?`, `Гид рассказывал о древних городах ${a} минут, а о современных — на ${b} минут дольше. Сколько минут говорил гид?`), a: a + a + b, unit: L('min', 'мин'), skill: 'word' }; },
  () => { const s = rnd(3, 9), k = rnd(3, 8), c = rnd(2, 6); return { type: 'num', q: L(`Fermer ${c} ta do‘konga ${s} yashikdan sabzi va ${k} yashikdan piyoz olib bordi. Jami necha yashik sabzavot olib borgan?`, `Фермер привёз в ${c} магазина по ${s} ящиков моркови и по ${k} ящиков лука. Сколько всего ящиков?`), a: (s + k) * c, skill: 'word', hint: HINTS.mulsum }; },
  () => { const d = rnd(3, 9), n = d * rnd(3, 12) + rnd(1, d - 1); return { type: 'qr', q: L(`${n} ta tuxumni ${d} tadan qilib qutilarga joylashdi. Nechta to‘liq quti bo‘ldi va nechta tuxum ortib qoldi?`, `${n} яиц разложили в коробки по ${d}. Сколько полных коробок получилось и сколько яиц осталось?`), a: [Math.floor(n / d), n % d], skill: 'rem', hint: HINTS.rem }; },
];

/* textbook-like control tasks (boss) by chapter skills */
function genFor(skills) { const s = pick(skills); const g = GEN[s]; return g ? g() : GEN.add100(); }
