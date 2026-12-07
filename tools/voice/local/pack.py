# wav -> mp3 (mono, 40 kbit/s), ovoz balandligini tenglashtirish. sample: /work/namuna/, full: /work/audio/<til>/ + index.json
import os, json, numpy as np, soundfile as sf, lameenc
from common import *
import subprocess
if any(not os.path.exists(f'/data/out/uz/{k}.wav') for k, _, _ in pick_items('uz')) and not os.environ.get('NO_UZ_RETRY'):
    P('--- o‘zbekcha kliplar yetishmayapti: gen_uz.py qayta ishga tushirilmoqda (envA)')
    subprocess.run(['/data/envA/bin/python', '/work/gen_uz.py'], env=dict(os.environ, NO_UZ_RETRY='1', VIRTUAL_ENV='/data/envA', PATH='/data/envA/bin:' + os.environ['PATH']))
R = load_rep()
for L in (('uz',) if MODE == 'sample' and os.environ.get('ONLY') == 'ru' else ('uz', 'ru')):
    dst = f'/work/namuna/{L}' if MODE == 'sample' else f'/work/audio/{L}'; os.makedirs(dst, exist_ok=True); keys = []
    for j, (k, tx, sty) in enumerate(pick_items(L)):
        f = f'/data/out/{L}/{k}.wav'
        if not os.path.exists(f) or (L == 'ru' and MODE != 'sample' and not R.get(f'ru:{k}', {}).get('variant')): continue
        x, sr = sf.read(f, dtype='float32')
        if x.ndim > 1: x = x.mean(1)
        thr = max(1e-3, np.abs(x).max() * 0.03); idx = np.where(np.abs(x) > thr)[0]
        if len(idx): x = x[max(0, idx[0] - int(.03 * sr)):idx[-1] + int(.12 * sr)]
        rms = np.sqrt(np.mean(x ** 2)) + 1e-9; x = x * min(0.12 / rms, 0.97 / (np.abs(x).max() + 1e-9))
        e = lameenc.Encoder(); e.set_bit_rate(40); e.set_in_sample_rate(sr); e.set_channels(1); e.set_quality(2)
        name = f'{j+1:02d}_{sty}_{k}.mp3' if MODE == 'sample' else f'{k}.mp3'
        open(f'{dst}/{name}', 'wb').write(e.encode((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()) + e.flush()); keys.append(k)
    if MODE != 'sample' and keys: json.dump(keys, open(f'{dst}/index.json', 'w'))
    else: open(f'{dst}/_matnlar.txt', 'w', encoding='utf-8').write('\n'.join(f'{j+1:02d} [{s}] {t}' for j, (k, t, s) in enumerate(pick_items(L))))
    bad = [(v['q'], v['text'][:60], v['asr'][:60]) for kk, v in R.items() if kk.startswith(L + ':') and v['q'] < 0.5]
    P(L, len(keys), 'ta mp3 ->', dst, '| shubhali:', len(bad)); [P('   ', b) for b in sorted(bad)[:15]]
