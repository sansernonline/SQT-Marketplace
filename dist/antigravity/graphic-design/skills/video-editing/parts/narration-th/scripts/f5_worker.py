"""f5_worker.py — generate audio one subtitle at a time with F5-TTS-THAI (imitates the voice of a reference clip) · called by tts_cues.py
Must run with the python of the venv where F5-TTS-THAI is installed (that program uses its own torch):
  <F5>/venv/Scripts/python.exe -I f5_worker.py --root <F5> --jobs jobs.json --out dir --ref me.wav --ref-text "..."
Values follow f5_tts_webui.py of F5-TTS-THAI: model v1 · cfg 2 · cross fade 0.15 · split text into chunks of 250 characters
(the default of the infer_tts function · the web page field is set to 300 · each subtitle is much shorter than that so it is never split)
Does not modify the files of the installed program
"""
import argparse
import json
import sys
import time
from pathlib import Path

INSTALL_HINT = """A package that F5-TTS-THAI needs ({name}) is missing from this python: {exe}
- run with the python of the venv where F5-TTS-THAI is installed, not the machine's python, for example <F5>/venv/Scripts/python.exe
- not installed yet: follow the README of F5-TTS-THAI (github.com/VYNCX/F5-TTS-THAI) inside its own venv
  installing torch takes several GB, get the user's approval first (skill narration-th)
- if you do not want to install it: use tts_cues.py --engine edge or --engine windows instead"""

try:
    import numpy as np
    import soundfile as sf
    import torch
    import torchaudio
except ModuleNotFoundError as e:  # not installed → print the fix instead of a long traceback
    sys.exit(INSTALL_HINT.format(name=e.name or "?", exe=sys.executable))
except ImportError as e:  # installed but fails to load, for example a broken DLL → show the real message
    sys.exit(f"failed to load the package: {e}")


def _load_with_soundfile(uri, *args, **kwargs):
    # torchaudio 2.9 and later read files through torchcodec, which needs the DLLs of a shared-build FFmpeg · a single-file ffmpeg.exe is not enough
    data, sr = sf.read(str(uri), dtype="float32", always_2d=True)
    return torch.from_numpy(np.ascontiguousarray(data.T)), sr


torchaudio.load = _load_with_soundfile  # affects only this process

try:  # must import after replacing torchaudio.load
    from cached_path import cached_path  # noqa: E402
    from f5_tts.cleantext.th_normalize import normalize_text  # noqa: E402
    from f5_tts.infer.utils_infer import (infer_process, load_model, load_vocoder,  # noqa: E402
                                          preprocess_ref_audio_text, remove_silence_for_generated_wav)
    from f5_tts.model import DiT  # noqa: E402
    from f5_tts.model.utils import seed_everything  # noqa: E402
except ModuleNotFoundError as e:
    sys.exit(INSTALL_HINT.format(name=e.name or "?", exe=sys.executable))
except ImportError as e:
    sys.exit(f"failed to load the package: {e}")

ap = argparse.ArgumentParser()
ap.add_argument("--root", required=True, help="folder where F5-TTS-THAI is installed (contains vocab/vocab.txt)")
ap.add_argument("--ckpt", default="hf://VIZINTZOR/F5-TTS-THAI/model_1000000.pt")
ap.add_argument("--jobs", required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--ref", required=True)
ap.add_argument("--ref-text", required=True)
ap.add_argument("--nfe", type=int, default=32)
ap.add_argument("--speed", type=float, default=1.0)
ap.add_argument("--seed", type=int, default=42)
a = ap.parse_args()
if hasattr(sys.stdout, "reconfigure"):  # on machines whose code page is not UTF-8, printing through a pipe crashes
    sys.stdout.reconfigure(encoding="utf-8")

t0 = time.time()
cfg = dict(dim=1024, depth=22, heads=16, ff_mult=2, text_dim=512, text_mask_padding=False, conv_layers=4, pe_attn_head=1)
model = load_model(DiT, cfg, str(cached_path(a.ckpt)), vocab_file=str(Path(a.root) / "vocab/vocab.txt"), use_ema=True)
vocoder = load_vocoder()
ref_audio, ref_text = preprocess_ref_audio_text(a.ref, a.ref_text)
print(f"f5 load {time.time() - t0:.1f} s · gpu {torch.cuda.is_available()}", flush=True)

for job in json.loads(Path(a.jobs).read_text(encoding="utf-8")):
    t0 = time.time()
    seed_everything(a.seed)
    wave, sr, _ = infer_process(ref_audio, ref_text, normalize_text(job["text"]), model, vocoder,
                                cross_fade_duration=0.15, nfe_step=a.nfe, speed=a.speed, cfg_strength=2, set_max_chars=250)
    part = Path(a.out) / f"{job['id']}.part.wav"  # rename only after writing finishes · a leftover file from a stopped run is not counted as done
    sf.write(part, wave, sr)
    remove_silence_for_generated_wav(str(part))
    part.replace(Path(a.out) / f"{job['id']}.wav")
    print(f"f5 {job['id']}: {time.time() - t0:.1f} s", flush=True)
