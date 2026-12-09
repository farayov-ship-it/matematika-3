# Ruscha (yangi): ESpeech-TTS (F5-TTS asosida, rus tili uchun) + RUAccent urg'u; taqqoslash uchun Silero v5.
# Variantlar:  A — ESpeech, o'zbekcha maskot ovozi (quvnoq namuna);  B — ESpeech, ruscha namuna ovoz (Silero'dan);  C — Silero v5 to'g'ridan-to'g'ri.
# sample: uchala variantdan namuna -> /work/namuna/ru_A, ru_B, ru_C.   full: /work/ru_variant.txt dagi variant (standart A) -> /data/out/ru
import os, re, sys, json, time, random, subprocess
from common import *
for mod, pkg in (('num2words', 'num2words'), ('ruaccent', 'ruaccent'), ('f5_tts', 'f5-tts'), ('silero', 'silero')):
    try: __import__(mod)
    except Exception: subprocess.call([sys.executable, '-m', 'pip', 'install', '-q', pkg])
import torch, numpy as np, soundfile as sf
CUDA = torch.cuda.is_available(); DEV = 'cuda' if CUDA else 'cpu'
P('torch', torch.__version__, 'cuda', CUDA)
# ---------- urg'u ----------
ACC = None
try:
    from ruaccent import RUAccent
    ACC = RUAccent(); ACC.load(omograph_model_size='turbo3.1', use_dictionary=True, tiny_mode=False)
except Exception as e: P('RUACCENT_FAIL', repr(e))
def accent(t):
    if ACC is None or '+' in t: return t
    try: return ACC.process_all(t)
    except Exception as e: P('accent err', e); return t
def prep(tx, sty):
    t = speak_text(tx, 'ru'); t = re.sub(r'\b([A-Za-z])\b', lambda m: {'a': 'а', 'b': 'бэ', 'c': 'цэ', 'x': 'икс', 'y': 'игрек', 'n': 'эн', 'm': 'эм', 'd': 'дэ', 'k': 'ка'}.get(m.group(1).lower(), m.group(1)), t)
    t = t if re.search(r'[.!?:]$', t) else t + ('!' if sty == 'cheer' else '.')
    return accent(t)
# ---------- Silero ----------
SIL = None
def silero():
    global SIL
    if SIL is None:
        try:
            from silero import silero_tts
            SIL, _ = silero_tts(language='ru', speaker='v5_ru')
        except Exception as e:
            P('silero pkg:', repr(e)); SIL, _ = torch.hub.load('snakers4/silero-models', 'silero_tts', language='ru', speaker='v5_ru', trust_repo=True)
        SIL.to(torch.device(DEV)); P('SILERO speakers:', getattr(SIL, 'speakers', '?'))
    return SIL
def sil_gen(t, out, speaker='xenia', rate='medium', pitch='medium'):
    m = silero(); t = t.replace('—', ',').replace('«', '').replace('»', '').replace('"', '')
    ssml = f'<speak><prosody rate="{rate}" pitch="{pitch}">{t}</prosody></speak>'
    try: a = m.apply_tts(ssml_text=ssml, speaker=speaker, sample_rate=48000)
    except Exception as e:
        P('silero ssml err:', repr(e)[:120]); a = m.apply_tts(text=t, speaker=speaker, sample_rate=48000)
    a = a.cpu().numpy() if hasattr(a, 'cpu') else np.asarray(a); sf.write(out, a, 48000); return len(a) / 48000
# ---------- ESpeech (F5) ----------
F5 = None
def f5():
    global F5
    if F5 is None:
        from huggingface_hub import hf_hub_download
        from f5_tts.infer.utils_infer import infer_process, load_model, load_vocoder, preprocess_ref_audio_text
        from f5_tts.model import DiT
        ck = hf_hub_download('ESpeech/ESpeech-TTS-1_SFT-256K', 'espeech_tts_256k.pt'); vb = hf_hub_download('ESpeech/ESpeech-TTS-1_SFT-256K', 'vocab.txt')
        model = load_model(DiT, dict(dim=1024, depth=22, heads=16, ff_mult=2, text_dim=512, conv_layers=4), ck, vocab_file=vb); voc = load_vocoder()
        F5 = (model, voc, infer_process, preprocess_ref_audio_text)
    return F5
REFS = {}
def ref(path, text):
    if path not in REFS:
        REFS[path] = f5()[3](path, text)
    return REFS[path]
def f5_gen(t, out, refp, reft, seed, speed=1.05, nfe=48):
    model, voc, infer, _ = f5(); ra, rt = ref(refp, reft)
    torch.manual_seed(seed); random.seed(seed); np.random.seed(seed)
    w, sr, _s = infer(ra, rt, t, model, voc, cross_fade_duration=0.15, nfe_step=nfe, speed=speed)
    sf.write(out, w, sr); return len(w) / sr
# namuna ovozlar
def uz_ref_text(name):
    try:
        mf = json.load(open('/data/navoiy-tts/demo/manifest.json', encoding='utf-8')); P('manifest:', json.dumps(mf, ensure_ascii=False)[:600])
        its = mf if isinstance(mf, list) else mf.get('items') or mf.get('samples') or list(mf.values())
        for it in its:
            if isinstance(it, dict) and name in json.dumps(it):
                for k in ('text', 'transcript', 'sentence', 'uz'):
                    if isinstance(it.get(k), str): return it[k]
    except Exception as e: P('manifest err', e)
    import whisper; return score('/data/navoiy-tts/demo/' + name, 'x', 'uz')[1].strip()
def cut(src, dst, sec=10):
    subprocess.run(f'ffmpeg -loglevel error -y -i "{src}" -t {sec} -ar 24000 -ac 1 "{dst}"', shell=True)
os.makedirs('/data/out/refs', exist_ok=True)
def dur_of(p): x, sr = sf.read(p); return len(x) / sr
def refs_for(variant):
    if variant == 'A':
        if not os.path.exists('/data/out/refs/uz_happy.json'):
            src = '/data/navoiy-tts/demo/happy.wav'; full = dur_of(src) <= 11.5
            cut(src, '/data/out/refs/uz_happy.wav', 11.5 if full else 9)
            mt = uz_ref_text('happy.wav'); asr = score('/data/out/refs/uz_happy.wav', mt, 'uz'); P('uz_happy', round(dur_of(src), 1), 's | manifest:', mt[:160], '| asr:', asr[1][:160])
            json.dump({'t': mt if full and asr[0] > 0.5 else asr[1].strip()}, open('/data/out/refs/uz_happy.json', 'w'))
        t = uz2cyr(json.load(open('/data/out/refs/uz_happy.json'))['t'])
        calm = ('/data/out/ref_calm_uz.wav', uz2cyr("Keling, masalani birga diqqat bilan o'qib chiqamiz. Shoshilmasdan, har bir sonni ko'rib olamiz.")) if os.path.exists('/data/out/ref_calm_uz.wav') else ('/data/out/refs/uz_happy.wav', t)
        return {'cheer': ('/data/out/refs/uz_happy.wav', t), 'warm': calm, 'read': calm, 'story': calm}
    if variant == 'B':
        rt1 = 'Ура! Как же здорово, что ты пришёл! Сегодня нас ждёт весёлое путешествие в страну чисел!'; rt2 = 'Давай внимательно прочитаем задачу вместе. Не спеши, посмотрим на каждое число.'
        if not os.path.exists('/data/out/refs/ru_cheer.wav'): sil_gen(accent(rt1), '/data/out/refs/ru_cheer.wav', 'xenia', 'fast', 'high')
        if not os.path.exists('/data/out/refs/ru_calm.wav'): sil_gen(accent(rt2), '/data/out/refs/ru_calm.wav', 'xenia', 'medium', 'medium')
        c = ('/data/out/refs/ru_calm.wav', accent(rt2)); return {'cheer': ('/data/out/refs/ru_cheer.wav', accent(rt1)), 'warm': c, 'read': c, 'story': c}
    return None
def make(variant, tx, sty, dst, old=None):
    """old berilsa — sifatsiz klipga qayta urinish: boshqa seedlar, faqat yaxshiroq chiqsa almashtiriladi."""
    t = prep(tx, sty); plain = speak_text(tx, 'ru'); exp = 0.8 + len(t.replace('+', '')) * 0.062; best = None
    if variant == 'C':
        d = sil_gen(t, dst, 'xenia', 'fast' if sty == 'cheer' else 'medium', 'high' if sty == 'cheer' else 'medium'); sc, tr = score(dst, plain, 'ru'); return dict(q=round(sc, 2), asr_score=round(sc, 2), seed=0, asr=tr, dur=round(d, 2), style=sty, text=tx, tts=t)
    rf = refs_for(variant)[sty]; tmp = dst + '.tmp.wav'
    short = len(re.sub(r'[^а-яё]', '', plain.lower())) <= 12          # juda qisqa so'zlar tez va "yutilib" chiqadi — sekinroq aytamiz
    sp = 0.82 if short else 1.08 if sty == 'cheer' else 1.03
    if old: best = (old['q'], old.get('seed', 0), old.get('asr', ''), old.get('dur', 0), old.get('asr_score', 0))
    for sd in ((4, 5, 6, 7) if old else (1, 2, 3) if CUDA else (1,)):
        d = f5_gen(t, tmp, rf[0], rf[1], sd, speed=sp); sc, tr = score(tmp, plain, 'ru')
        q = sc - max(0, d - exp * 1.4) * 0.08 - (0.4 if d > exp * 2 + 1.5 or d < exp * 0.45 else 0)
        if best is None or q > best[0]: best = (q, sd, tr, d, sc); os.replace(tmp, dst)
        if sc >= 0.88 and exp * 0.5 <= d <= exp * 1.4: break
    return dict(q=round(best[0], 2), asr_score=round(best[4], 2), seed=best[1], asr=best[2], dur=round(best[3], 2), style=sty, text=tx, tts=t, retried=1 if old else 0)
if MODE == 'sample':
    IT = pick_items('ru'); IT = [IT[i] for i in (0, 1, 3, 5, 8, 9, 10, 12, 13, 14) if i < len(IT)]
    for V in 'ABC':
        try:
            os.makedirs(f'/data/out/ru_{V}', exist_ok=True); os.makedirs(f'/work/namuna/ru_{V}', exist_ok=True); t0 = time.time(); lines = []
            for j, (k, tx, sty) in enumerate(IT):
                w = f'/data/out/ru_{V}/{k}.wav'; r = make(V, tx, sty, w)
                subprocess.run(f'ffmpeg -loglevel error -y -i "{w}" -af loudnorm=I=-17:TP=-1.5 -ar 24000 -ac 1 -b:a 48k "/work/namuna/ru_{V}/{j+1:02d}_{sty}.mp3"', shell=True)
                lines.append(f'{j+1:02d} [{sty}] {tx}\n      -> {r["tts"]}'); P(f'[ru_{V} {j+1}/{len(IT)}] {sty} q={r["q"]:.2f} {r["dur"]:.1f}s | {tx[:60]} -> {r["asr"][:70]}')
            open(f'/work/namuna/ru_{V}/_matnlar.txt', 'w', encoding='utf-8').write('\n'.join(lines)); P(f'RU_{V}_OK', round(time.time() - t0), 's')
        except Exception as e:
            import traceback; traceback.print_exc(); P(f'RU_{V}_FAIL', repr(e)[:300])
else:
    V = (open('/work/ru_variant.txt').read().strip().upper()[:1] if os.path.exists('/work/ru_variant.txt') else 'A') or 'A'
    P('RU variant:', V); os.makedirs('/data/out/ru', exist_ok=True); R = load_rep(); IT = pick_items('ru'); t0 = time.time(); n = 0
    for i, (k, tx, sty) in enumerate(IT):
        dst = f'/data/out/ru/{k}.wav'; key = f'ru:{k}'
        o = R.get(key, {}); same = os.path.exists(dst) and o.get('tts') == prep(tx, sty) and o.get('variant') == V
        retry = same and o.get('q', 1) < 0.6 and not o.get('retried')
        if same and not retry: continue
        r = make(V, tx, sty, dst, o if retry else None); r['variant'] = V; R[key] = r; n += 1
        if n % 10 == 0 or r['q'] < 0.5: P(f'[ru {i+1}/{len(IT)}] {sty} q={r["q"]:.2f} {r["dur"]:.1f}s | {tx[:60]} -> {r["asr"][:60]} ({time.time()-t0:.0f}s)')
        if n % 25 == 0: save_rep(R)
    save_rep(R); P('RU_OK', n, 'ta yangi klip,', round(time.time() - t0), 's')
