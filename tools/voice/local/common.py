import os, re, json, difflib, random
MODE = os.environ.get('MODE', 'sample')
import sys, subprocess
def _fix_torch():
    # RTX 50-seriya (sm_120) eski torch bilan ishlamaydi — kerak bo'lsa shu muhitda torch 2.7.1 (CUDA 12.8) ga yangilaymiz
    import torch
    if not torch.cuda.is_available(): return
    c = torch.cuda.get_device_capability(0); need = f'sm_{c[0]}{c[1]}'
    if need in torch.cuda.get_arch_list(): return
    if os.environ.get('TORCH_FIXED'): print('TORCH_INCOMPATIBLE', need, torch.__version__, torch.cuda.get_arch_list(), flush=True); return
    print('torch', torch.__version__, 'bu videokartani (' + need + ') qo‘llamaydi -> torch 2.7.1+cu128 o‘rnatilmoqda...', flush=True)
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-q', 'torch==2.7.1', 'torchaudio==2.7.1', 'torchvision==0.22.1', '--index-url', 'https://download.pytorch.org/whl/cu128'])
    os.environ['TORCH_FIXED'] = '1'; os.execv(sys.executable, [sys.executable] + sys.argv)
_fix_torch()
ITEMS = json.load(open('/work/items.json', encoding='utf-8'))
REP = '/work/report.json'
def P(*a): print(*a, flush=True)
def load_rep():
    import time
    for _ in range(6):          # boshqa jarayon yozayotgan bo'lsa, biroz kutib qayta o'qiymiz
        try: return json.load(open(REP, encoding='utf-8'))
        except FileNotFoundError: return {}
        except Exception: time.sleep(1.5)
    return {}
def save_rep(r):
    tmp = REP + '.tmp'; json.dump(r, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0); os.replace(tmp, REP)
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
    return re.sub(r'[^a-z0-9а-я ]', ' ', s)

# ---------- matnni o'qishga tayyorlash ----------
_U1 = ['nol', 'bir', 'ikki', 'uch', 'to‘rt', 'besh', 'olti', 'yetti', 'sakkiz', 'to‘qqiz']
_U10 = ['', 'o‘n', 'yigirma', 'o‘ttiz', 'qirq', 'ellik', 'oltmish', 'yetmish', 'sakson', 'to‘qson']
def uz_num(n):
    n = int(n)
    if n < 10: return _U1[n]
    if n < 100: return (_U10[n // 10] + (' ' + _U1[n % 10] if n % 10 else '')).strip()
    if n < 1000: return ((_U1[n // 100] + ' yuz') + (' ' + uz_num(n % 100) if n % 100 else '')).strip()
    if n < 10 ** 6: return (uz_num(n // 1000) + ' ming' + (' ' + uz_num(n % 1000) if n % 1000 else '')).strip()
    return (uz_num(n // 10 ** 6) + ' million' + (' ' + uz_num(n % 10 ** 6) if n % 10 ** 6 else '')).strip()
def ru_num(n, case='n', gender='m'):
    from num2words import num2words
    try: return num2words(int(n), lang='ru', case=case, gender=gender)
    except Exception: return num2words(int(n), lang='ru')
_RU_CASE = {'с': 'i', 'со': 'i', 'между': 'i', 'из': 'g', 'от': 'g', 'до': 'g', 'без': 'g', 'у': 'g', 'около': 'g', 'после': 'g', 'для': 'g', 'к': 'd'}
def _ru_number(m):
    """Oldingi predlogga qarab kelishik, keyingi so'zga qarab rod (bir/ikki uchun) tanlanadi."""
    prev, num, nxt = (m.group(1) or '').lower(), m.group(2), (m.group(3) or '').lower()
    case = _RU_CASE.get(prev, 'n'); g = 'm'; n = int(num)
    if case == 'n' and n % 100 not in (11, 12):
        if n % 10 == 2 and re.search(r'[ыи]$', nxt) and not re.search(r'(ами|ями)$', nxt): g = 'f'
        if n % 10 == 1 and re.search(r'[ая]$', nxt): g = 'f'
        if n % 10 == 1 and re.search(r'[ое]$', nxt) and len(nxt) > 3: g = 'n'
    return (m.group(1) + ' ' if m.group(1) else '') + ru_num(num, case, g)
_RU_UNITS = {'см': ('сантиметр', 'сантиметра', 'сантиметров'), 'мм': ('миллиметр', 'миллиметра', 'миллиметров'), 'дм': ('дециметр', 'дециметра', 'дециметров'),
             'км': ('километр', 'километра', 'километров'), 'кг': ('килограмм', 'килограмма', 'килограммов'), 'м': ('метр', 'метра', 'метров'),
             'л': ('литр', 'литра', 'литров'), 'г': ('грамм', 'грамма', 'граммов'), 'ч': ('час', 'часа', 'часов'), 'мин': ('минута', 'минуты', 'минут'), 'с': ('секунда', 'секунды', 'секунд')}
def _pl(n, f):
    n = int(n) % 100
    return f[2] if 10 < n < 20 else f[0] if n % 10 == 1 else f[1] if 1 < n % 10 < 5 else f[2]
_LN = {'uz': dict(A='a', B='be', C='se', D='de', E='e', H='ha', I='i', K='ka', L='el', M='em', N='en', O='o', P='pe', Q='qe', R='er', T='te', U='u', V='ve', X='iks', Y='ye'),
       'ru': dict(A='а', B='бэ', C='цэ', D='дэ', E='е', H='аш', I='и', K='ка', L='эль', M='эм', N='эн', O='о', P='пэ', Q='ку', R='эр', T='тэ', U='у', V='вэ', X='икс', Y='игрек')}
def uz2cyr(t):
    """O'zbekcha so'zni kirillchaga o'giradi (ruscha model lotin harflarini o'qiy olmaydi)."""
    t = t.lower()
    for a in "ʻ’`‘": t = t.replace(a, "'")
    for a, b in (("o'", 'у'), ("g'", 'г'), ('sh', 'ш'), ('ch', 'ч'), ('ng', 'нг'), ('yo', 'ё'), ('yu', 'ю'), ('ya', 'я'), ('ye', 'е'), ('ts', 'ц')): t = t.replace(a, b)
    t = t.replace("'", '')
    return t.translate(str.maketrans('abdefghijklmnopqrstuvwxyz', 'абдефгхижклмнопкрстуввхйз'))
def _pre(t, lang):
    """Ovozda o'qib bo'lmaydigan yozuvlarni (so'roq belgisi, rim raqamlari, harflar, uzun ro'yxatlar) tabiiy gapga aylantiradi."""
    uz = lang == 'uz'; s = t.strip()
    if len(re.findall(r'\b\d\d:\d\d\b', s)) >= 6: return 'Bunday vaqtlar ro‘yxati ekranda. Ularni sanab chiqing.' if uz else 'Список таких времён — на экране. Посчитай их.'
    s = re.sub(r'\s*(Tartib|Порядок): \d[\d ,]*\.?$', ' Tartib ekranda ko‘rsatilgan.' if uz else ' Порядок показан на экране.', s)
    if re.match(r'(Rim raqamlari|Римские цифры): ', s): return 'Rim raqamlari bilan yozilgan ifodani hisoblang.' if uz else 'Вычисли выражение, записанное римскими цифрами.'
    s = re.sub(r'^(Gugurt cho‘plari|Спички): [IVXLC+= ]+\.', 'Gugurt cho‘plaridan rim raqamlari bilan tenglik tuzilgan.' if uz else 'Из спичек выложено равенство римскими цифрами.', s)
    if uz: s = re.sub(r'\bII\b(?= [a-z])', 'ikkinchi', s); s = re.sub(r'\bI\b(?= [a-z])', 'birinchi', s)
    else:
        for a, b in (('В I магазин', 'В первый магазин'), ('во II —', 'во второй —'), ('На I прилавке', 'На первом прилавке'), ('на II —', 'на втором —'), ('II смена', 'вторая смена'), ('I смена', 'первая смена')): s = s.replace(a, b)
        s = s.replace('(в см²)', 'в квадратных сантиметрах').replace('(в см)', 'в сантиметрах')
        s = re.sub(r'(\d+)\s?(см|мм|дм|км|м)²', lambda m: f"{m.group(1)} {_pl(m.group(1), ('квадратный', 'квадратных', 'квадратных'))} {_pl(m.group(1), _RU_UNITS[m.group(2)])}", s)
    if uz: s = re.sub(r'(cm|santimetr|dm|detsimetr|m|metr)²', lambda m: 'kvadrat ' + {'cm': 'santimetr', 'dm': 'detsimetr', 'm': 'metr'}.get(m.group(1), m.group(1)), s)
    s = re.sub(r'\)\s*(?=[?.,!;:])', '', s)                                    # "a)?" -> "a?"
    s = re.sub(r'=\s*\?\s*$', '— necha bo‘ladi?' if uz else '— сколько будет?', s)
    s = re.sub(r'→\s*\?\s*$', '. Natija qanday bo‘ladi?' if uz else '. Что получится?', s)
    s = re.sub(r',\s*\?\s*$', ', keyingi son qaysi?' if uz else ', какое число дальше?', s)
    s = re.sub(r'(?<=\d) \? (?=\d)', ', belgi, ' if uz else ', знак, ', s)
    s = re.sub(r'(?<=\s)\?(?=\s)', 'noma’lum son' if uz else 'неизвестное число', s)
    s = re.sub(r'(?<=[\s(])[−-](?=\d)', 'ayirish ' if uz else 'минус ', s)
    s = re.sub(r'(?<![\d-])(\d+)-(\d+)(?![\d-])(?!-?[a-zа-я])', r'\1 va \2' if uz else r'\1 и \2', s)
    s = re.sub(r'(?<=\d)-(?=\d)', ' ', s)
    s = re.sub(r',?\s*…\s*$', ' va hokazo.' if uz else ' и так далее.', s)
    # harflar: AB, IX, A, T ... -> harf nomlari; ruschada lotincha so'zlar kirillchaga
    if uz:
        s = re.sub(r'(?<![A-Za-z‘’])([A-Z]{2}|[BCDHKLMNPQRTVXY])(?![A-Za-z‘’])', lambda m: ' '.join(_LN['uz'].get(c, c) for c in m.group(1)), s)
        s = re.sub(r'(?<![A-Za-z‘’])([bcxy])(?![A-Za-z‘’])', lambda m: {'b': 'be', 'c': 'se', 'x': 'iks', 'y': 'igrek'}[m.group(1)], s)
        s = re.sub(r'\b[A-Z‘’]{3,}\b', lambda m: m.group(0).lower(), s)
    else:
        s = re.sub(r'\b([a-z]) см\b', r'\1 сантиметров', s)
        s = re.sub(r'(?<![A-Za-z‘’])([A-Za-z]{1,2})(?![A-Za-z‘’])', lambda m: ' '.join(_LN['ru'].get(c.upper(), c) for c in m.group(1)), s)
        s = re.sub(r"[A-Za-z][A-Za-z‘’'-]{2,}", lambda m: uz2cyr(m.group(0)), s)
    return s
def speak_text(t, lang):
    """Belgilar, vaqt va (ruscha uchun) sonlar/birliklarni so'z bilan yozadi."""
    t = _pre(t, lang)
    s = ' ' + t + ' '
    s = s.replace('…', '.').replace('→', ',').replace('×', ' karra ' if lang == 'uz' else ' умножить на ').replace('(', ' ').replace(')', ' ')
    s = re.sub(r'\s\+\s?(?=\d|[a-zа-я□?])', ' qo‘shuv ' if lang == 'uz' else ' плюс ', s)
    s = re.sub(r'\s=\s', ' teng ' if lang == 'uz' else ' равно ', s)
    s = s.replace(' < ', ' kichik ' if lang == 'uz' else ' меньше ').replace(' > ', ' katta ' if lang == 'uz' else ' больше ')
    s = s.replace('*', ' yulduzcha ' if lang == 'uz' else ' звёздочка ').replace(' ? ', ' so‘roq ' if lang == 'uz' else ' вопрос ')
    s = re.sub(r'(\d{1,2}):00\b', r'\1', s) if lang == 'uz' else re.sub(r'(\d{1,2}):00\b', lambda m: f"{m.group(1)} {_pl(m.group(1), _RU_UNITS['ч'])}", s)
    s = re.sub(r'(\d{1,2}):(\d\d)\b', (lambda m: f"{m.group(1)} {int(m.group(2))}") if lang == 'uz' else (lambda m: f"{m.group(1)} {_pl(m.group(1), _RU_UNITS['ч'])} {int(m.group(2))} {_pl(m.group(2), _RU_UNITS['мин'])}"), s)
    if lang == 'uz':
        for a, b in (('cm', 'santimetr'), ('mm', 'millimetr'), ('dm', 'detsimetr'), ('km', 'kilometr'), ('kg', 'kilogramm')): s = re.sub(r'\b' + a + r'\b', b, s)
    if lang == 'ru':
        s = re.sub(r'(\d+)\s?(см|мм|дм|км|кг|мин|м|л|г|ч|с)²?(?![а-яёa-z])', lambda m: f"{m.group(1)} {_pl(m.group(1), _RU_UNITS[m.group(2)])}", s)
        for _ in range(2): s = re.sub(r'(?:(?<![а-яёА-ЯЁ])([а-яёА-ЯЁ]+) )?(?<!\d)(\d+)(?:(?= ([а-яёА-ЯЁ]+))|)', _ru_number, s)
        s = s.replace(' минута ', ' минута ').replace('одна час', 'один час')
    return re.sub(r'\s+', ' ', s).replace(' ,', ',').replace(' .', '.').strip()
def words(s, lang):
    """ASR solishtirish uchun: raqamlarni so'zga aylantirib, tozalaydi."""
    s = re.sub(r'(?<=\d)[  ](?=\d{3}\b)', '', s)
    s = re.sub(r'\d+', lambda m: ' ' + (uz_num if lang == 'uz' else ru_num)(m.group(0)) + ' ', s)
    return re.sub(r'\s+', ' ', clean(s)).strip()
_asr = None
def score(path, text, lang):
    global _asr
    import torch, whisper
    cuda = torch.cuda.is_available()
    if _asr is None: _asr = whisper.load_model('large-v3-turbo' if cuda else 'small', device='cuda' if cuda else 'cpu')
    r = _asr.transcribe(path, language=lang, fp16=cuda)['text']
    return difflib.SequenceMatcher(None, words(text, lang), words(r, lang)).ratio(), r
