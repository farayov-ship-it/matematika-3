# Ruscha bosqich uchun "ko'prik": alohida muhit (envC) tayyorlab, gen_ru2.py ni ishga tushiradi.
# /work/ru_variant.txt (A, B yoki C) bo'lmasa — faqat namunalar (3 variant), bo'lsa — tanlangan variant bilan to'liq.
import os, sys, subprocess
env = '/data/envC'
if not os.path.exists(env + '/ok'):
    print('--- envC', flush=True)
    subprocess.check_call(['/opt/conda/bin/python', '-m', 'venv', env])
    subprocess.check_call([env + '/bin/pip', 'install', '-q', 'f5-tts', 'ruaccent', 'silero', 'num2words', 'soundfile', 'openai-whisper', 'lameenc', 'huggingface_hub'])
    open(env + '/ok', 'w').close()
e = dict(os.environ, VIRTUAL_ENV=env, PATH=env + '/bin:' + os.environ['PATH'])
if not os.path.exists('/work/ru_variant.txt'): e['MODE'] = 'sample'
sys.exit(subprocess.call([env + '/bin/python', '/work/gen_ru2.py'], env=e))
