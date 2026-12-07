/* O‘yindagi barcha ovozlashtiriladigan matnlarni yig‘adi: node tools/voice/build_items.js
   Natija: tools/voice/items.json  { uz: [[kalit, o‘qiladigan matn], ...], ru: [...] } */
const fs = require('fs'), vm = require('vm'), path = require('path');
const el = () => ({ classList: { add() {}, remove() {}, toggle() {} }, append() {}, setAttribute() {}, addEventListener() {}, style: {} });
const ctx = vm.createContext({ console, document: { addEventListener() {}, querySelector() {}, createElement: el }, window: {}, Node: function () {}, navigator: {}, location: { protocol: 'file:' }, localStorage: { getItem() { return null; }, setItem() {} }, Math, JSON, Date, setTimeout, clearTimeout, setInterval });
for (const f of ['core', 'i18n', 'visuals', 'gen', 'widgets', 'content1', 'content2', 'content3', 'music', 'voice'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../../js', f + '.js'), 'utf8').replace(/^const /gm, 'var ').replace(/^let /gm, 'var '), ctx, { filename: f });
const lines = vm.runInContext('collectVoiceLines()', ctx);
const key = t => vm.runInContext('Voice.key(' + JSON.stringify(t) + ')', ctx);
const UNITS = {
  uz: [[/(\d) ?cm\b/g, '$1 santimetr'], [/(\d) ?mm\b/g, '$1 millimetr'], [/(\d) ?dm\b/g, '$1 detsimetr'], [/(\d) ?km\b/g, '$1 kilometr'], [/(\d) ?kg\b/g, '$1 kilogramm'], [/(\d) ?m\b/g, '$1 metr'], [/(\d) ?l\b/g, '$1 litr'], [/(\d) ?g\b/g, '$1 gramm'], [/(\d):(\d\d)/g, '$1 dan $2 minut o‘tganda'.replace(' dan', ':')]],
  ru: [[/(\d) ?см\b/g, '$1 сантиметров'], [/(\d) ?мм\b/g, '$1 миллиметров'], [/(\d) ?дм\b/g, '$1 дециметров'], [/(\d) ?км\b/g, '$1 километров'], [/(\d) ?кг\b/g, '$1 килограммов'], [/(\d) ?м\b/g, '$1 метров'], [/(\d) ?л\b/g, '$1 литров'], [/(\d) ?г\b/g, '$1 граммов']],
};
function speakable(t, lang) {
  let s = t.replace(/(\d)[   ](?=\d{3}\b)/g, '$1').replace(/(\d)[   ](?=\d{3}\b)/g, '$1');
  s = s.replace(/ · /g, lang === 'uz' ? ' karra ' : ' умножить на ').replace(/ : /g, lang === 'uz' ? ' bo‘lingan ' : ' разделить на ').replace(/ − /g, lang === 'uz' ? ' ayirish ' : ' минус ').replace(/□/g, lang === 'uz' ? 'katakcha' : 'окошко').replace(/[«»“”]/g, '"').replace(/№/g, lang === 'uz' ? 'raqam' : 'номер');
  if (lang === 'uz') s = s.replace(/(\d)\s?cm\b/g, '$1 santimetr').replace(/(\d)\s?mm\b/g, '$1 millimetr').replace(/(\d)\s?dm\b/g, '$1 detsimetr').replace(/(\d)\s?km\b/g, '$1 kilometr').replace(/(\d)\s?kg\b/g, '$1 kilogramm').replace(/(\d)\s?m\b/g, '$1 metr').replace(/(\d)\s?l\b/g, '$1 litr').replace(/(\d)\s?g\b/g, '$1 gramm');
  else UNITS.ru.forEach(([a, b]) => { s = s.replace(a, b); });
  return s.replace(/\s+/g, ' ').trim();
}
const out = {};
for (const lang of ['uz', 'ru']) {
  const seen = new Set(); out[lang] = [];
  for (const [t, st] of lines[lang]) { const k = key(t); if (seen.has(k)) continue; seen.add(k); out[lang].push([k, speakable(t, lang), st]); }
}
fs.writeFileSync(path.join(__dirname, 'items.json'), JSON.stringify(out, null, 0));
console.log('uz:', out.uz.length, 'ru:', out.ru.length, 'ta matn');
