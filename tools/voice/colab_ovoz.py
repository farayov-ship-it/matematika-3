# Matematika sayohati (3-sinf) — Colab (T4 GPU) ovoz generatori. «Bilimdon Bolajon» v9 skripti asosida.
# Ishlatish (Colab, GPU: T4):
#   !wget -q -O colab_ovoz.py https://raw.githubusercontent.com/farayov-ship-it/matematika-3/main/tools/voice/colab_ovoz.py
#   from colab_ovoz import *; setup(); navoiy_run(('uz',)); cb_run(('ru',)); pack_all()
#   -> ovozlar_matematika.zip yuklanadi: ichidagi uz.json va ru.json fayllarini repozitoriydagi audio/ papkasiga qo‘ying.
#   setup()       — CosyVoice + Navoiy TTS + Whisper (bir marta, ~10 daqiqa)
#   navoiy_run()  — o'zbekcha yangi kalitlar + qoraqalpoqcha (lotin -> o'zbek imlosi), quvnoq "happy" uslub
#   cb_run()      — Chatterbox Multilingual: ruscha va inglizcha, emotsiya kuchaytirilgan
#   pack_all()    — mp3 (48 kbps) + base64 JSON paketlar -> ovozlar_v9.zip (yuklab olinadi)
import os, sys, re, json, time, random, difflib, subprocess, glob, base64, zipfile
os.chdir('/content')
RAW = 'https://raw.githubusercontent.com/farayov-ship-it/matematika-3/main'
SITE = 'https://farayov-ship-it.github.io/bilimdon-bolajon'
sh = lambda c: subprocess.run(c, shell=True)
def P(*a): print(*a, flush=True)

def setup():
    sh('nvidia-smi --query-gpu=name,memory.total --format=csv')
    if not os.path.exists('CosyVoice'):
        sh('git clone --recursive -q https://github.com/FunAudioLLM/CosyVoice.git && cd CosyVoice && git checkout -q 074ca6dc9e80a2f424f1f74b48bdd7d3fea531cc && git submodule update --init --recursive -q')
    skip = re.compile(r'^(torch|torchaudio|torchvision|tensorrt|deepspeed|gradio|fastapi|uvicorn|grpcio|transformers|diffusers|--)', re.I)
    req = [l.strip() for l in open('CosyVoice/requirements.txt') if l.strip() and not l.startswith('#') and not skip.match(l.strip())]
    open('req.txt', 'w').write('\n'.join(req))
    if subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', '-r', 'req.txt']).returncode:
        for p in [re.split(r'[=<>~!; ]', l)[0] for l in req]:
            subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', p], capture_output=True)
    sh(f'{sys.executable} -m pip install -q lameenc soundfile huggingface_hub openai-whisper "transformers==4.51.3" "diffusers==0.29.0"')
    from huggingface_hub import snapshot_download
    snapshot_download('FunAudioLLM/CosyVoice2-0.5B', revision='eec1ae6c79877dbd9379285cf8789c9e0879293d', local_dir='CosyVoice/pretrained_models/CosyVoice2-0.5B')
    snapshot_download('aisha-org/navoiy-tts', revision='912e6bb6663f11e5dec5de830ca06ea8dd4c985f', local_dir='navoiy-tts')
    sh(f'wget -q -O items_v9.json {RAW}/tools/voice/items.json')
    import transformers, diffusers
    P('transformers', transformers.__version__, 'diffusers', diffusers.__version__)
    P('SETUP_OK')

def _asr():
    global ASR
    import whisper
    if 'ASR' not in globals(): ASR = whisper.load_model('large-v3-turbo', device='cuda')
    return ASR

def _clean(s):
    s = s.lower().replace('ё', 'е')
    for a in "ʻ’'`": s = s.replace(a, '')
    return re.sub(r'[^a-z0-9а-я ]', '', s)

def score(path, text, lang):
    r = _asr().transcribe(path, language=lang, fp16=True)['text']
    return difflib.SequenceMatcher(None, _clean(text), _clean(r)).ratio(), r

ITEMS = lambda: json.load(open('/content/items_v9.json', encoding='utf-8'))
REPORT = {}

def navoiy_run(langs=('uz',)):
    import torch, soundfile as sf
    for p in ['/content/navoiy-tts', '/content/CosyVoice/third_party/Matcha-TTS', '/content/CosyVoice']:
        if p not in sys.path: sys.path.insert(0, p)
    from cosyvoice.cli.cosyvoice import CosyVoice2
    from uztts.normalize import normalize
    E = {}
    for e in json.load(open('/content/navoiy-tts/emotions_40h.json')):
        E[e['uz']] = e
        for t in e['tag'].replace('[', ' ').replace(']', ' ').split(): E[t] = e
    global MODEL
    if 'MODEL' not in globals():
        MODEL = CosyVoice2('/content/CosyVoice/pretrained_models/CosyVoice2-0.5B', load_jit=False, load_trt=False, fp16=True)
        st = torch.load('/content/navoiy-tts/emotion_600h_joint.pt', map_location='cpu', weights_only=True)
        for k in ('state_dict', 'model', 'llm'):
            if isinstance(st, dict) and isinstance(st.get(k), dict): st = st[k]
        MODEL.model.llm.load_state_dict(st, strict=False); MODEL.model.llm.eval()
    ref = '/content/navoiy-tts/demo/happy.wav'; ins = E['happy']['instruct'].strip() + '<|endofprompt|>'
    def gen(text, out, speed, seed):
        random.seed(seed); torch.manual_seed(seed); torch.cuda.manual_seed_all(seed)
        with torch.inference_mode():
            ch = [r['tts_speech'].detach().cpu() for r in MODEL.inference_instruct2(normalize(text, mode='infer'), ins, ref, stream=False, speed=speed)]
        a = torch.cat(ch, dim=1).squeeze(0).numpy(); sf.write(out, a, MODEL.sample_rate); return len(a) / MODEL.sample_rate
    IT = ITEMS(); t0 = time.time()
    for L in langs:
        os.makedirs(f'out/{L}', exist_ok=True); seeds = (1986, 7, 42) if L == 'uz' else (1986, 7)
        for i, (k, tx) in enumerate(IT[L]):
            dst = f'out/{L}/{k}.wav'
            if os.path.exists(dst): continue
            sp = 1.0
            t = tx.strip(); t = t if re.search(r'[.!?:]$', t) else t + '.'
            best = None
            for sd in seeds:
                tmp = f'out/{L}/_t.wav'; d = gen(t, tmp, sp, sd); sc, tr = score(tmp, tx, 'uz')
                if d > 1.5 + len(tx) * 0.12: sc -= 0.5
                if best is None or sc > best[0]: best = (sc, sd, tr, d); os.replace(tmp, dst)
                if sc >= (0.75 if L == 'uz' else 0.6): break
            REPORT[f'{L}:{k}'] = dict(score=round(best[0], 2), seed=best[1], asr=best[2], dur=round(best[3], 2))
            if i % 20 == 0 or best[0] < 0.4: P(f'[{L} {i+1}/{len(IT[L])}] {k} {best[0]:.2f} {best[3]:.1f}s | {tx} -> {best[2]} ({time.time()-t0:.0f}s)')
        json.dump(REPORT, open('report_v9.json', 'w'), ensure_ascii=False, indent=0)
    P('NAVOIY_OK', time.time() - t0)

def _ref_from_pack(lang, keys, out):
    import soundfile as sf, numpy as np
    sh(f'wget -q -O {lang}_old.json {SITE}/audio/{lang}.json')
    pk = json.load(open(f'{lang}_old.json')); parts = []
    for k in keys:
        open('_r.mp3', 'wb').write(base64.b64decode(pk[k])); sh('ffmpeg -loglevel error -y -i _r.mp3 -ar 24000 -ac 1 _r.wav')
        x, sr = sf.read('_r.wav', dtype='float32'); parts += [x, np.zeros(int(.25 * sr), 'float32')]
    sf.write(out, np.concatenate(parts), 24000); return out

def cb_run(langs=('ru',), exag=0.6, cfg=0.4):
    global MODEL, CB
    import gc, torch, soundfile as sf
    if 'MODEL' in globals(): del MODEL; gc.collect(); torch.cuda.empty_cache()
    try:
        import chatterbox  # noqa
    except ImportError:
        sh(f'{sys.executable} -m pip install -q --no-deps chatterbox-tts')
        sh(f'{sys.executable} -m pip install -q s3tokenizer resemble-perth conformer==0.3.2 librosa pykakasi spacy-pkuseg safetensors omegaconf')
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    if 'CB' not in globals(): CB = ChatterboxMultilingualTTS.from_pretrained(device='cuda')
    refs = {'ru': _ref_from_pack('ru', ['m_welcome', 'f_0', 'f_2', 'a_go'], 'ref_ru.wav')}
    IT = ITEMS(); t0 = time.time()
    for L in langs:
        os.makedirs(f'out/{L}', exist_ok=True)
        for i, (k, tx) in enumerate(IT[L]):
            dst = f'out/{L}/{k}.wav'
            if os.path.exists(dst): continue
            t = tx.strip(); t = t if re.search(r'[.!?:]$', t) else t + '!'
            best = None
            for sd in (1, 2, 3):
                torch.manual_seed(sd); random.seed(sd)
                kw = dict(language_id=L, exaggeration=exag, cfg_weight=cfg, temperature=0.8)
                if refs[L]: kw['audio_prompt_path'] = refs[L]
                w = CB.generate(t, **kw); a = w.squeeze(0).cpu().numpy(); d = len(a) / CB.sr
                tmp = f'out/{L}/_t.wav'; sf.write(tmp, a, CB.sr); sc, tr = score(tmp, tx, L)
                if d > 1.8 + len(tx) * 0.11: sc -= 0.5
                if best is None or sc > best[0]: best = (sc, sd, tr, d); os.replace(tmp, dst)
                if sc >= 0.8: break
            REPORT[f'{L}:{k}'] = dict(score=round(best[0], 2), seed=best[1], asr=best[2], dur=round(best[3], 2))
            if i % 20 == 0 or best[0] < 0.5: P(f'[{L} {i+1}/{len(IT[L])}] {k} {best[0]:.2f} {best[3]:.1f}s | {tx} -> {best[2]} ({time.time()-t0:.0f}s)')
        json.dump(REPORT, open('report_v9.json', 'w'), ensure_ascii=False, indent=0)
    P('CB_OK', time.time() - t0)

def pack_all(download=True):
    import numpy as np, soundfile as sf, lameenc
    IT = ITEMS(); z = zipfile.ZipFile('ovozlar_matematika.zip', 'w', zipfile.ZIP_DEFLATED)
    for L in ('uz', 'ru'):
        pack = {}
        for k, _ in IT[L]:
            f = f'out/{L}/{k}.wav'
            if not os.path.exists(f): continue
            x, sr = sf.read(f, dtype='float32')
            thr = max(1e-3, np.abs(x).max() * 0.03); idx = np.where(np.abs(x) > thr)[0]
            if len(idx): x = x[max(0, idx[0] - int(.03 * sr)):idx[-1] + int(.12 * sr)]
            rms = np.sqrt(np.mean(x ** 2)) + 1e-9; x = x * min(0.12 / rms, 0.97 / (np.abs(x).max() + 1e-9))
            e = lameenc.Encoder(); e.set_bit_rate(48); e.set_in_sample_rate(sr); e.set_channels(1); e.set_quality(2)
            pack[k] = base64.b64encode(e.encode((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()) + e.flush()).decode()
        if pack: z.writestr(f'{L}.json', json.dumps(pack)); P(L, len(pack), 'ta klip')
    z.write('report_v9.json'); z.close(); P('ZIP', os.path.getsize('ovozlar_matematika.zip') // 1024, 'KB')
    if download:
        from google.colab import files; files.download('ovozlar_matematika.zip')
