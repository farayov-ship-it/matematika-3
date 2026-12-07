import os, re, json, difflib, random
MODE = os.environ.get('MODE', 'sample')
ITEMS = json.load(open('/work/items.json', encoding='utf-8'))
REP = '/work/report.json'
def P(*a): print(*a, flush=True)
def load_rep():
    try: return json.load(open(REP, encoding='utf-8'))
    except Exception: return {}
def save_rep(r): json.dump(r, open(REP, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
def pick_items(lang):
    it = ITEMS[lang]
    if MODE != 'sample': return it
    out = []
    for st, n in (('cheer', 5), ('warm', 4), ('read', 5), ('story', 2)):
        c = [x for x in it if x[2] == st]; random.Random(7).shuffle(c)
        if st == 'read': c.sort(key=lambda x: -len(x[1])); c = c[40:43] + c[400:402]
        out += c[:n]
    return out
def clean(s):
    s = s.lower().replace('ё', 'е')
    for a in "ʻ’'`‘": s = s.replace(a, '')
    return re.sub(r'[^a-z0-9а-я ]', '', s)
_asr = None
def score(path, text, lang):
    global _asr
    import torch, whisper
    cuda = torch.cuda.is_available()
    if _asr is None: _asr = whisper.load_model('large-v3-turbo' if cuda else 'small', device='cuda' if cuda else 'cpu')
    r = _asr.transcribe(path, language=lang, fp16=cuda)['text']
    return difflib.SequenceMatcher(None, clean(text), clean(r)).ratio(), r
