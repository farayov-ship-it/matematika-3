/* Rasmli bolalar avatarlari (SVG): katta ko‘zlar, qizil yonoqlar — namunalardagi multfilm uslubi */
'use strict';
const KIDS = {
  /* id: [jins, teri, soch rangi, kiyim, fon, soch turi] */
  a1: ['b', '#F6C9A4', '#2B2233', '#3EA6F5', '#E4F3FF', 'spiky'],
  a2: ['g', '#F6C9A4', '#2B2233', '#FF6FA8', '#FFE4EF', 'pigtails'],
  a3: ['b', '#E8B48C', '#3A2A1E', '#7ED957', '#ECF9E4', 'doppi'],
  a4: ['g', '#E8B48C', '#3A2A1E', '#9B5CF6', '#F3ECFF', 'bun'],
  k5: ['b', '#D9A27A', '#1E1A22', '#FFB21E', '#FFF5D1', 'curly'],
  k6: ['g', '#FAD7B8', '#7A4A2A', '#3EA6F5', '#E4F3FF', 'long'],
  k7: ['b', '#FAD7B8', '#C9842B', '#FF6FA8', '#FFE4EF', 'side'],
  k8: ['g', '#D9A27A', '#1E1A22', '#7ED957', '#ECF9E4', 'braid'],
};
function kidSVG(id) {
  const k = KIDS[id]; if (!k) return '';
  const [, skin, hair, shirt, bg, style] = k;
  const hairBack = {
    pigtails: `<circle cx="22" cy="52" r="13" fill="${hair}"/><circle cx="98" cy="52" r="13" fill="${hair}"/><circle cx="22" cy="44" r="5" fill="#FF6FA8"/><circle cx="98" cy="44" r="5" fill="#FF6FA8"/>`,
    long: `<path d="M24 50 Q20 92 34 104 L86 104 Q100 92 96 50 Z" fill="${hair}"/>`,
    braid: `<path d="M88 60 Q102 80 94 104" stroke="${hair}" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="94" cy="106" r="5" fill="#FFC928"/>`,
    bun: `<circle cx="60" cy="16" r="13" fill="${hair}"/><rect x="52" y="24" width="16" height="5" rx="2" fill="#FFC928"/>`,
  }[style] || '';
  const hairFront = {
    spiky: `<path d="M30 52 Q28 22 60 20 Q92 22 90 52 Q84 36 76 40 L72 30 L64 38 L58 28 L52 38 L44 30 L40 42 Q34 38 30 52Z" fill="${hair}"/>`,
    pigtails: `<path d="M30 54 Q28 22 60 22 Q92 22 90 54 Q78 34 60 40 Q42 34 30 54Z" fill="${hair}"/>`,
    doppi: `<path d="M32 52 Q32 34 60 34 Q88 34 88 52 Q76 44 60 46 Q44 44 32 52Z" fill="${hair}"/><path d="M34 40 L38 20 L82 20 L86 40 Q60 32 34 40Z" fill="#1D1A26"/><path d="M44 26 q4 -4 6 2 q-3 6 -6 -2M58 25 q4 -4 6 2 q-3 6 -6 -2M72 26 q4 -4 6 2 q-3 6 -6 -2" fill="#fff"/>`,
    bun: `<path d="M30 54 Q28 24 60 24 Q92 24 90 54 Q86 38 60 36 Q34 38 30 54Z" fill="${hair}"/>`,
    curly: `<g fill="${hair}"><circle cx="36" cy="40" r="10"/><circle cx="48" cy="30" r="11"/><circle cx="62" cy="27" r="11"/><circle cx="76" cy="31" r="11"/><circle cx="86" cy="42" r="10"/><circle cx="32" cy="52" r="7"/><circle cx="88" cy="54" r="7"/></g>`,
    long: `<path d="M30 56 Q28 22 60 22 Q92 22 90 56 Q80 36 66 36 Q62 44 50 42 Q38 42 30 56Z" fill="${hair}"/>`,
    side: `<path d="M30 54 Q26 22 60 22 Q94 22 90 50 Q74 30 46 40 Q36 44 30 54Z" fill="${hair}"/>`,
    braid: `<path d="M30 54 Q28 22 60 22 Q92 22 90 56 Q76 34 60 38 Q44 34 30 54Z" fill="${hair}"/>`,
  }[style] || '';
  return `<svg class="kid" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="${bg}"/>
${hairBack}
<path d="M24 120 Q26 92 60 90 Q94 92 96 120Z" fill="${shirt}"/><path d="M50 90 L60 100 L70 90Z" fill="#fff" opacity=".85"/>
<rect x="52" y="78" width="16" height="14" rx="6" fill="${skin}"/>
<circle cx="29" cy="60" r="7" fill="${skin}"/><circle cx="91" cy="60" r="7" fill="${skin}"/>
<ellipse cx="60" cy="58" rx="31" ry="30" fill="${skin}"/>
${hairFront}
<g class="eyes"><ellipse cx="47" cy="62" rx="7" ry="8.5" fill="#fff"/><ellipse cx="73" cy="62" rx="7" ry="8.5" fill="#fff"/>
<circle cx="48" cy="63" r="5" fill="#2B2233"/><circle cx="74" cy="63" r="5" fill="#2B2233"/><circle cx="50" cy="60.5" r="1.8" fill="#fff"/><circle cx="76" cy="60.5" r="1.8" fill="#fff"/></g>
<path d="M40 51 q7 -4 13 0M67 51 q7 -4 13 0" stroke="${hair}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
<ellipse cx="38" cy="73" rx="6" ry="3.6" fill="#FF8FA3" opacity=".55"/><ellipse cx="82" cy="73" rx="6" ry="3.6" fill="#FF8FA3" opacity=".55"/>
<path d="M52 75 Q60 83 68 75 Q60 79 52 75Z" fill="#B23A48" stroke="#B23A48" stroke-width="2" stroke-linejoin="round"/>
</svg>`;
}
