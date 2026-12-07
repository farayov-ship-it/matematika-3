#!/bin/bash
# Matematika sayohati — ovozlarni shu kompyuterda (Docker ichida) yaratish.
# MODE=sample  -> har uslubdan bir nechta namuna (namuna/ papkasiga)
# MODE=full    -> hamma kliplar (audio/uz, audio/ru), uzilib qolsa qayta ishga tushirilganda davom etadi
exec > >(tee -a /work/log.txt) 2>&1
echo "===== $(date '+%F %T') MODE=${MODE:-sample} ====="
export DEBIAN_FRONTEND=noninteractive PIP_DISABLE_PIP_VERSION_CHECK=1 PIP_CACHE_DIR=/data/pip HF_HOME=/data/hf XDG_CACHE_HOME=/data/cache PYTHONUNBUFFERED=1 PIP_ROOT_USER_ACTION=ignore
mkdir -p /data/out /data/pip /data/hf /data/cache
nvidia-smi --query-gpu=name,memory.total --format=csv 2>&1 | head -3
python -c "import torch,sys;print('py',sys.version.split()[0],'torch',torch.__version__,'cuda',torch.cuda.is_available())"
if ! command -v ffmpeg >/dev/null || ! command -v git >/dev/null || ! command -v g++ >/dev/null; then
  echo "--- apt"; apt-get update -qq && apt-get install -y -qq git ffmpeg build-essential sox libsox-dev wget >/dev/null || { echo "APT_FAIL"; exit 1; }
fi
cd /data
# ---------- A bosqich: o'zbekcha (Navoiy TTS + CosyVoice2) ----------
if [ ! -f /data/envA/ok ]; then
  echo "--- envA"
  python -m venv --system-site-packages /data/envA && . /data/envA/bin/activate || exit 1
  [ -d CosyVoice ] || (git clone --recursive -q https://github.com/FunAudioLLM/CosyVoice.git && cd CosyVoice && git checkout -q 074ca6dc9e80a2f424f1f74b48bdd7d3fea531cc && git submodule update --init --recursive -q) || { echo "CLONE_FAIL"; exit 1; }
  grep -viE '^(torch|torchaudio|torchvision|tensorrt|deepspeed|gradio|fastapi|uvicorn|grpcio|openai-whisper)' CosyVoice/requirements.txt | grep -v '^#' | sed '/^\s*$/d' > req.txt
  pip install -q -r req.txt || { echo "req.txt to'liq o'rnatilmadi — bittalab urinamiz"; while read -r l; do pip install -q "$l" || pip install -q "$(echo "$l" | sed 's/[=<>~!; ].*//')" || echo "SKIP $l"; done < req.txt; }
  pip install -q torchaudio==$(python -c "import torch;print(torch.__version__.split('+')[0])") --extra-index-url https://download.pytorch.org/whl/cu121 || echo "torchaudio?"
  pip install -q lameenc soundfile huggingface_hub openai-whisper || { echo "PIP_A_FAIL"; exit 1; }
  touch /data/envA/ok
fi
. /data/envA/bin/activate
python - <<'PY' || { echo "MODEL_DL_FAIL"; exit 1; }
import os
from huggingface_hub import snapshot_download
if not os.path.exists('/data/CosyVoice/pretrained_models/CosyVoice2-0.5B/llm.pt'):
    snapshot_download('FunAudioLLM/CosyVoice2-0.5B', revision='eec1ae6c79877dbd9379285cf8789c9e0879293d', local_dir='/data/CosyVoice/pretrained_models/CosyVoice2-0.5B')
if not os.path.exists('/data/navoiy-tts/emotion_600h_joint.pt'):
    snapshot_download('aisha-org/navoiy-tts', revision='912e6bb6663f11e5dec5de830ca06ea8dd4c985f', local_dir='/data/navoiy-tts')
print('MODELS_OK')
PY
python /work/gen_uz.py || echo "GEN_UZ_FAIL"
deactivate
# ---------- B bosqich: ruscha (Chatterbox Multilingual) ----------
if [ ! -f /data/envB/ok ]; then
  echo "--- envB"
  python -m venv /data/envB && . /data/envB/bin/activate || exit 1
  pip install -q chatterbox-tts soundfile openai-whisper lameenc || { echo "PIP_B_FAIL"; exit 1; }
  touch /data/envB/ok
fi
. /data/envB/bin/activate
python /work/gen_ru.py || echo "GEN_RU_FAIL"
python /work/pack.py || echo "PACK_FAIL"
echo "===== $(date '+%F %T') TUGADI (MODE=${MODE:-sample}) ====="
