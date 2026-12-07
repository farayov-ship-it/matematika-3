# Ruscha: Chatterbox Multilingual. Ohang kuchi (exaggeration) uslubga qarab: maqtov — jonliroq, o'qish — xotirjamroq.
import os, re, json, time, random, base64, subprocess, urllib.request
from common import *
try:
    import num2words  # noqa
except ImportError:
    import subprocess, sys; subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-q', 'num2words'])
import torch, soundfile as sf, numpy as np
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
CUDA = torch.cuda.is_available(); DEV = 'cuda' if CUDA else 'cpu'
os.makedirs('/data/out/ru', exist_ok=True)
REFW = '/data/out/ref_ru.wav'
if not os.path.exists(REFW):
    try:  # «Bilimdon Bolajon»dagi tanish diktor ovozi
        pk = json.load(urllib.request.urlopen('https://farayov-ship-it.github.io/bilimdon-bolajon/audio/ru.json', timeout=120)); parts = []
        for k in ['m_welcome', 'f_0', 'f_2', 'a_go']:
            open('/data/out/_r.mp3', 'wb').write(base64.b64decode(pk[k])); subprocess.run('ffmpeg -loglevel error -y -i /data/out/_r.mp3 -ar 24000 -ac 1 /data/out/_r.wav', shell=True)
            x, sr = sf.read('/data/out/_r.wav', dtype='float32'); parts += [x, np.zeros(int(.25 * sr), 'float32')]
        sf.write(REFW, np.concatenate(parts), 24000); P('ref_ru OK', round(sum(len(p) for p in parts) / 24000, 1), 's')
    except Exception as e: P('ref_ru yo‘q, standart ovoz:', e); REFW = None
CB = ChatterboxMultilingualTTS.from_pretrained(device=DEV)
EX = {'cheer': (0.72, 0.4), 'warm': (0.5, 0.45), 'read': (0.45, 0.5), 'story': (0.55, 0.45)}
R = load_rep(); IT = pick_items('ru'); t0 = time.time(); n = 0
for i, (k, tx, sty) in enumerate(IT):
    dst = f'/data/out/ru/{k}.wav'
    t = speak_text(tx, 'ru'); t = t if re.search(r'[.!?:]$', t) else t + ('!' if sty == 'cheer' else '.')
    if os.path.exists(dst) and R.get(f'ru:{k}', {}).get('tts') == t: continue
    exp = 0.9 + len(t) * 0.07; ex, cfg = EX[sty]; best = None
    for sd in ((1, 2, 3) if CUDA else (1,)):
        torch.manual_seed(sd); random.seed(sd)
        kw = dict(language_id='ru', exaggeration=ex, cfg_weight=cfg, temperature=0.8)
        if REFW: kw['audio_prompt_path'] = REFW
        w = CB.generate(t, **kw); a = w.squeeze(0).cpu().numpy(); d = len(a) / CB.sr
        tmp = '/data/out/ru/_t.wav'; sf.write(tmp, a, CB.sr); sc, tr = score(tmp, tx, 'ru')
        q = sc - max(0, d - exp * 1.4) * 0.08 - (0.4 if d > exp * 2 + 1.5 else 0)
        if best is None or q > best[0]: best = (q, sd, tr, d, sc); os.replace(tmp, dst)
        if sc >= 0.82 and d <= exp * 1.4: break
    R[f'ru:{k}'] = dict(q=round(best[0], 2), asr_score=round(best[4], 2), seed=best[1], asr=best[2], dur=round(best[3], 2), style=sty, text=tx, tts=t); n += 1
    if n % 10 == 0 or best[0] < 0.5 or MODE == 'sample': P(f'[ru {i+1}/{len(IT)}] {sty} q={best[0]:.2f} {best[3]:.1f}s | {tx[:70]} -> {best[2][:70]} ({time.time()-t0:.0f}s)')
    if n % 25 == 0: save_rep(R)
save_rep(R); P('RU_OK', n, 'ta yangi klip,', round(time.time() - t0), 's')
