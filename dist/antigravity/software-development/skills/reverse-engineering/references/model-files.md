# AI model files (safetensors · GGUF · pickle)

Read the header first. It tells you the tensor names, shapes and types without loading any weights, and it never runs code.

## 1 · Read the header

`python -I scripts/model_info.py <file>` (add `--limit 0` for every line, `--json` for a record to compare later).

| File starts with | Kind | What the script reports |
|---|---|---|
| 8-byte length, then `{` | safetensors | tensor count, parameter count, dtypes, `__metadata__`, name · dtype · shape per tensor |
| `GGUF` | GGUF (llama.cpp family) | version, metadata keys (arrays show type, length, first 3 values), tensor types and shapes, where tensor data starts |
| `\x80` and protocol 2-5 | pickle (`.pkl`, old `.bin`) | modules and names the pickle would import, count of `REDUCE`/`BUILD` opcodes |
| `PK` with a `data.pkl` entry | PyTorch checkpoint (`.pt`, `.bin`) | the same pickle report per `data.pkl`, entry count of the zip |

## 2 · Reading the result

- **Pickle can run code when loaded.** The script only lists opcodes, never unpickles. A checkpoint that imports only tensor helpers (for example `collections.OrderedDict`, `torch._utils._rebuild_tensor_v2`, `torch.FloatStorage`) matches the real `.bin` tried here. An import such as `os.system`, `subprocess.Popen`, `builtins.eval` or `socket` is a reason to stop and tell the user (label `จากแหล่ง`).
- Names from `STACK_GLOBAL` (protocol 4 and newer) are inferred from the two strings pushed just before it (label `อนุมาน`). A name shown as `(unresolved)` means the heuristic found no pair: read the opcodes by hand.
- Never `pickle.load`, `torch.load` or `numpy.load(allow_pickle=True)` on an untrusted file. Prefer safetensors when the user has both.
- Tensor names and shapes show the architecture (layer count, hidden size, vocabulary size). They do not show training data or licence: check the model card or the `general.license` key and label the rest `ยังไม่ได้ตรวจ`.
- GGUF: the script reads version 3 little-endian only and stops with a clear error for other versions. Tensor type names come from the spec page, which says `ggml.h` is authoritative: an unknown code prints as `type#N`.
- Unknown values stay unknowns: a metadata key that the spec does not list is community-defined, so record it, do not explain it.

## 3 · Sources (opened 2026-12-16)

- safetensors: <https://github.com/huggingface/safetensors> (README, Format)
- GGUF: <https://github.com/ggml-org/ggml/blob/master/docs/gguf.md>
- Python pickle opcodes: <https://docs.python.org/3/library/pickletools.html>
