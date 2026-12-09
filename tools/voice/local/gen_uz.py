# O'zbekcha: Navoiy TTS (CosyVoice2 asosida). Bitta ovoz, 4 xil ohang:
#   cheer — quvnoq maqtov (me'yorida), warm — iliq dalda, read — aniq va xotirjam-quvnoq o'qish, story — hikoya.
import os, sys, re, json, time, random
sys.path[:0] = ['/data/navoiy-tts', '/data/CosyVoice/third_party/Matcha-TTS', '/data/CosyVoice']
from common import *
sys.modules['wetext'] = None  # xitoycha matn normalizatori kerak emas (modelscope'dan yuklashga urinib, vaqt yo'qotadi)
import torch, soundfile as sf
from cosyvoice.cli.cosyvoice import CosyVoice2
from uztts.normalize import normalize
CUDA = torch.cuda.is_available()
EM = json.load(open('/data/navoiy-tts/emotions_40h.json', encoding='utf-8'))
E = {}
for e in EM:
    E[e.get('uz', '')] = e
    for t in str(e.get('tag', '')).replace('[', ' ').replace(']', ' ').split(): E[t.lower()] = e
P('EMOTIONS:', ' | '.join(f"{e.get('tag')}={e.get('uz')}" for e in EM))
P('DEMO:', os.listdir('/data/navoiy-tts/demo'))
def ins(*names):
    for n in names:
        if n in E: return n, E[n]['instruct'].strip() + '<|endofprompt|>'
    return 'happy', E['happy']['instruct'].strip() + '<|endofprompt|>'
STYLE = {'cheer': ins('happy', 'excited', 'cheerful'), 'warm': ins('warm', 'gentle', 'tender', 'caring', 'friendly', 'calm'),
         'read': ins('friendly', 'calm', 'neutral', 'narration', 'warm'), 'story': ins('narration', 'storytelling', 'story', 'calm', 'warm')}
P('STYLE->', {k: v[0] for k, v in STYLE.items()})
M = CosyVoice2('/data/CosyVoice/pretrained_models/CosyVoice2-0.5B', load_jit=False, load_trt=False, fp16=CUDA)
st = torch.load('/data/navoiy-tts/emotion_600h_joint.pt', map_location='cpu', weights_only=True)
for k in ('state_dict', 'model', 'llm'):
    if isinstance(st, dict) and isinstance(st.get(k), dict): st = st[k]
M.model.llm.load_state_dict(st, strict=False); M.model.llm.eval()
def gen(text, out, instruct, ref, seed, speed=1.0):
    random.seed(seed); torch.manual_seed(seed)
    if CUDA: torch.cuda.manual_seed_all(seed)
    with torch.inference_mode():
        ch = [r['tts_speech'].detach().cpu() for r in M.inference_instruct2(normalize(text, mode='infer'), instruct, ref, stream=False, speed=speed)]
    a = torch.cat(ch, dim=1).squeeze(0).numpy(); sf.write(out, a, M.sample_rate); return len(a) / M.sample_rate
os.makedirs('/data/out/uz', exist_ok=True)
HAPPY = '/data/navoiy-tts/demo/happy.wav'
# Xuddi shu ovozning xotirjamroq namunasi — o'qish/dalda/hikoya uchun tayanch (ortiqcha kulgi bo'lmasligi uchun)
CALM = '/data/out/ref_calm_uz.wav'
if not os.path.exists(CALM):
    txt = "Keling, masalani birga diqqat bilan o'qib chiqamiz. Shoshilmasdan, har bir sonni ko'rib olamiz."
    best = None
    for sd in (11, 22, 33, 44):
        d = gen(txt, '/data/out/_c.wav', STYLE['read'][1], HAPPY, sd); sc, tr = score('/data/out/_c.wav', txt, 'uz')
        P(f'calm ref seed {sd}: {sc:.2f} {d:.1f}s {tr}')
        if 5 < d < 11 and (best is None or sc > best): best = sc; os.replace('/data/out/_c.wav', CALM)
    if best is None: CALM = HAPPY
REF = {'cheer': HAPPY, 'warm': CALM, 'read': CALM, 'story': CALM}
R = load_rep(); IT = pick_items('uz'); t0 = time.time(); n = 0
for i, (k, tx, sty) in enumerate(IT):
    dst = f'/data/out/uz/{k}.wav'
    t = speak_text(tx, 'uz'); t = t if re.search(r'[.!?:]$', t) else t + '.'
    old = R.get(f'uz:{k}')
    same = os.path.exists(dst) and (old is None or old.get('tts') == t)      # hisobot yo'qolgan bo'lsa ham tayyor klip qayta yaratilmaydi
    retry = bool(same and old and old.get('seed') and old.get('q', 1) < 0.4 and not old.get('retried'))   # sifatsiz chiqqan klipga yana bir imkon (boshqa seedlar)
    if same and not retry:
        R.setdefault(f'uz:{k}', dict(q=1, asr_score=1, seed=0, asr='', dur=0, style=sty, text=tx, tts=t)); continue
    exp = 0.9 + len(words(t, 'uz')) * 0.068          # kutilgan davomiylik; ancha uzun bo'lsa — kulgi/cho'zilish bor
    best = (old['q'], old['seed'], old.get('asr', ''), old.get('dur', 0), old.get('asr_score', 0)) if retry else None
    for sd in ((11, 23, 77) if retry else (1986, 7, 42, 2024) if CUDA else (1986, 7)):
        tmp = '/data/out/uz/_t.wav'; d = gen(t, tmp, STYLE[sty][1], REF[sty], sd); sc, tr = score(tmp, t, 'uz')
        q = sc - max(0, d - exp * 1.35) * 0.08 - (0.4 if d > exp * 2 + 1.5 else 0)
        if best is None or q > best[0]: best = (q, sd, tr, d, sc); os.replace(tmp, dst)
        if sc >= 0.78 and d <= exp * 1.35: break
    R[f'uz:{k}'] = dict(q=round(best[0], 2), asr_score=round(best[4], 2), seed=best[1], asr=best[2], dur=round(best[3], 2), style=sty, text=tx, tts=t, retried=1 if retry else 0); n += 1
    if n % 10 == 0 or best[0] < 0.45 or MODE == 'sample': P(f'[uz {i+1}/{len(IT)}] {sty} q={best[0]:.2f} {best[3]:.1f}s | {tx[:70]} -> {best[2][:70]} ({time.time()-t0:.0f}s)')
    if n % 25 == 0: save_rep(R)
save_rep(R); P('UZ_OK', n, 'ta yangi klip,', round(time.time() - t0), 's')
