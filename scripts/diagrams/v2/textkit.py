"""ตัวช่วยตัดคำไทยและวัดความกว้างข้อความ (ประมาณ) ใช้ร่วมกันโดย pb_auto · map_auto · flow_all · overview_hook

tw = ความกว้าง px โดยประมาณ · wrap = ตัดบรรทัดตามความกว้าง (ชอบช่องว่าง ไม่ตัดกลางสระ ล้นแล้วใส่ …) · clean = ตัด markdown
"""
import re

COMBINING = set(range(0x0E30, 0x0E3B)) | {0x0E45} | set(range(0x0E47, 0x0E4F))
LEADING = set(range(0x0E40, 0x0E45))


def tw(s, size):
    """ความกว้างโดยประมาณ (px) · ไทย 0.56 em · ละติน 0.54 em · เว้นวรรค 0.3 em · เครื่องหมาย 0.4 em · สระบน-ล่างและวรรณยุกต์ไม่กินที่"""
    n = 0.0
    for ch in s:
        o = ord(ch)
        if o in COMBINING and o not in (0x0E30, 0x0E32, 0x0E33, 0x0E45):
            continue
        n += 0.3 if ch == " " else (0.56 if o >= 0x0E00 else (0.54 if ch.isalnum() else 0.4))
    return n * size


def cut_at(s, size, maxw):
    """ตำแหน่งตัดที่ไม่เกิน maxw · ชอบช่องว่าง · ไม่ตัดกลางสระ"""
    i = 0
    while i < len(s) and tw(s[:i + 1], size) <= maxw:
        i += 1
    if i >= len(s):
        return len(s)
    sp = s.rfind(" ", 0, i + 1)
    latin = ord(s[i]) < 0x0E00 and ord(s[i - 1]) < 0x0E00  # คำอังกฤษไม่ตัดกลางคำ · ตัดที่ช่องว่างหรือหลังขีดกลาง
    if latin:
        sp = max(sp, s.rfind("-", 0, i) + 1)
    if sp > i * (0.3 if latin else 0.45):
        return sp
    if ord(s[i]) >= 0x0E00:  # ไทยไม่มีช่องว่าง: ตัดก่อนสระนำ (เ แ โ ใ ไ) ที่อยู่ใกล้สุดภายใน 10 ตัว ซึ่งมักเป็นต้นคำใหม่
        for j in range(i, max(i - 10, 1), -1):
            if ord(s[j]) in LEADING and ord(s[j - 1]) not in LEADING:
                return j
    while i > 1 and (ord(s[i]) in COMBINING or ord(s[i - 1]) in LEADING):
        i -= 1
    return max(i, 1)


def wrap(s, size, maxw, maxlines):
    lines = []
    s = s.strip()
    while s and len(lines) < maxlines:
        k = cut_at(s, size, maxw)
        lines.append(s[:k].rstrip())
        s = s[k:].lstrip()
    if s:  # ยังเหลือ → ตัดท้ายบรรทัดสุดท้ายแล้วใส่ …
        last = lines[-1]
        while last and tw(last + "…", size) > maxw:
            last = last[:-1]
        lines[-1] = last.rstrip(" ·—,") + "…"
    return lines


def clean(text):
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"(?:^|\s)-{3,}(?=\s|$)", " ", text)
    return re.sub(r"\s+", " ", re.sub(r"`|\*\*", "", text)).strip()


def done_text(raw):
    """เกณฑ์จบจากไฟล์: ย่อหน้าแรก · แม่แบบที่เว้นช่องกรอกเปลี่ยนเป็นชื่อช่อง"""
    raw = re.split(r"\n\s*(?:---|\n)", raw.strip())[0]
    text = clean(raw)
    labels = re.findall(r"([^\s·:]+):\s*(?:…|<)", text)
    return f"รายงาน {len(labels)} บรรทัด: " + " · ".join(labels) if labels else text
