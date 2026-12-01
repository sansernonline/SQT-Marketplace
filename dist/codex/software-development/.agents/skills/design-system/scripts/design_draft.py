#!/usr/bin/env python3
"""Draft 3 visual directions from a Thai or English brief → docs/DESIGN.md + an HTML comparison page

The result is a starting point for ui-craft step 0.1, not a verdict · the choice is still made at the beauty gate (ui-craft step 9).
Before writing, it checks contrast in both modes · Tailwind default colors · Inter/Geist as the lead font · Thai fonts with no Latin partner.
A direction that fails is dropped and the next candidate is taken · an existing file is not overwritten without --force.
The generated DESIGN.md and HTML are Thai deliverables, so their text stays Thai.

  python design_draft.py "เว็บขายทองรูปพรรณ ร้านเก่าในเยาวราช" --out docs/DESIGN.md
  python design_draft.py "dental clinic booking site" --industry dental-clinic --html docs/design/dc-design-directions.html
  python design_draft.py "แอปร้านซ่อมโดรน" --extra-palettes web.csv --palette "NAME:#hex,#hex"
  python design_draft.py --self-test
"""
import argparse
import colorsys
import csv
import datetime
import html
import re
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from design_search import DATA_DIR, FIXTURES, Corpus, has_thai, read_csv, split_values  # noqa: E402

COLOR_ROLES = ['bg', 'surface', 'text', 'text_muted', 'primary', 'on_primary', 'accent', 'border',
               'success', 'warning', 'danger']
# (foreground, background, minimum) · text 4.5:1 · UI components 3:1 (WCAG 2.2 1.4.3 and 1.4.11)
CONTRAST_PAIRS = [('text', 'bg', 4.5), ('text', 'surface', 4.5), ('text_muted', 'bg', 4.5),
                  ('text_muted', 'surface', 4.5), ('on_primary', 'primary', 4.5), ('primary', 'bg', 3.0),
                  ('danger', 'surface', 3.0)]
# Tailwind defaults that make a page look like a template (all of slate · gray · zinc · neutral + the main indigo/violet/purple/blue)
TAILWIND_DEFAULTS = set('''
f8fafc f1f5f9 e2e8f0 cbd5e1 94a3b8 64748b 475569 334155 1e293b 0f172a 020617
f9fafb f3f4f6 e5e7eb d1d5db 9ca3af 6b7280 4b5563 374151 1f2937 111827 030712
f4f4f5 e4e4e7 d4d4d8 a1a1aa 71717a 52525b 3f3f46 27272a 18181b 09090b
f5f5f5 e5e5e5 d4d4d4 a3a3a3 737373 525252 404040 262626 171717 0a0a0a
818cf8 6366f1 4f46e5 4338ca a78bfa 8b5cf6 7c3aed 6d28d9 a855f7 9333ea 3b82f6 2563eb
'''.split())
OVERUSED_FONTS = re.compile(r'^(inter|geist)\b', re.I)
HYPE_WORDS = re.compile(r'ยกระดับ|ไร้รอยต่อ|ล้ำสมัย|ปฏิวัติ|เหนือระดับ|seamless|elevate|supercharge|unleash|'
                        r'revolutioni[sz]e|cutting-edge|next-level|game-chang', re.I)
PERSONALITY = {'1': ('เครื่องมือทำงาน', 6), '2': ('การเงิน สุขภาพ ราชการ', 8), '3': ('ไลฟ์สไตล์ ช้อปปิ้ง อาหาร', 12),
               '4': ('บันเทิง โซเชียล เกมเบา', 20), '5': ('เด็ก การเรียนรู้', 20), '6': ('พรีเมียม สร้างสรรค์', 2)}
LABELS = ['ก', 'ข', 'ค']
AMOUNT = '฿12,450.00'
TONE_LINE = 'ผู้ใหญ่หาผ้าใหม่ ให้สะใภ้ใช้คล้องคอ · ปฏิทิน ฎีกา ญาติ ฤดูกาล'


MIN_PRIMARY_DISTANCE = 30  # RGB distance between the primary colors of 2 directions · below this the eye cannot tell them apart
MIN_HUE_GAP = 20  # degrees · colored primaries (saturation above 0.15) closer than this count as the same tone even if the RGB distance is enough
MIN_SATURATION = 0.15


def rgb(hex_color):
    h = hex_color.strip().lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def color_distance(a, b):
    return sum((x - y) ** 2 for x, y in zip(rgb(a), rgb(b))) ** 0.5


def hue_saturation(hex_color):
    h, _, sat = colorsys.rgb_to_hls(*(c / 255 for c in rgb(hex_color)))
    return h * 360, sat


def is_same_tone(a, b):
    """Both primary colors have color and their hues differ by less than MIN_HUE_GAP · grays do not count because they have no hue"""
    (ha, sa), (hb, sb) = hue_saturation(a), hue_saturation(b)
    gap = abs(ha - hb)
    return min(sa, sb) > MIN_SATURATION and min(gap, 360 - gap) < MIN_HUE_GAP


def luminance(hex_color):
    channels = [c / 255 for c in rgb(hex_color)]
    r, g, b = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    hi, lo = sorted([luminance(a), luminance(b)], reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def palette_problems(modes):
    """Return the list of palette problems (empty = pass) · checks both light and dark modes
    Problem texts stay Thai: they are copied into the "ที่ตัดออกก่อนร่าง" section of DESIGN.md"""
    problems = []
    for mode in ('light', 'dark'):
        row = modes.get(mode)
        if not row:
            problems.append(f'ไม่มีโหมด {mode}')
            continue
        for role in COLOR_ROLES:
            value = (row.get(role) or '').strip().lower()
            if not re.fullmatch(r'#[0-9a-f]{6}|#[0-9a-f]{3}', value):
                problems.append(f'{mode} {role} ไม่ใช่สี hex ("{value}")')
            elif value.lstrip('#') in TAILWIND_DEFAULTS:
                problems.append(f'{mode} {role} {value} เป็นสีตั้งต้นของ Tailwind')
        if problems:
            continue
        for fg, bg, need in CONTRAST_PAIRS:
            ratio = contrast(row[fg], row[bg])
            if ratio < need:
                problems.append(f'{mode} {fg}/{bg} {ratio:.2f}:1 ต่ำกว่า {need}:1')
    return problems


def best_on_primary(primary, candidates=('#FFFFFF', '#000000')):
    return max(candidates, key=lambda c: contrast(c, primary))


def repair_on_primary(row):
    """on_primary with low contrast → try white or black, whichever passes · if neither passes, leave it and let palette_problems drop it later"""
    primary, current = (row.get('primary') or '').strip(), (row.get('on_primary') or '').strip()
    try:
        if contrast(current, primary) >= 4.5:
            return row
        better = best_on_primary(primary)
    except ValueError:  # broken hex: leave it for palette_problems to report
        return row
    return {**row, 'on_primary': better} if contrast(better, primary) >= 4.5 else row


def families(field):
    return [f.strip() for f in re.split(r'[;+,/]', field or '') if f.strip()]


def has_latin(family, thai_fonts):
    known = thai_fonts.get(family.lower())
    if known:
        return (known.get('has_latin') or '').strip().lower() in ('yes', 'y', 'true', '1', 'มี')
    return not re.search(r'\bthai\b', family, re.I)  # not in the Thai font table and the name has no Thai → treat as a Latin font


def font_problems(pair, thai_fonts):
    problems = []
    for role in ('heading', 'body'):
        fams = families(pair.get(role))
        if not fams:
            problems.append(f'{role} ว่าง')
            continue
        if OVERUSED_FONTS.match(fams[0]):
            problems.append(f'{role} ใช้ {fams[0]} เป็นฟอนต์แรก')
        if not any(has_latin(f, thai_fonts) for f in fams):
            problems.append(f'{role} {" + ".join(fams)} ไม่มีคู่ละติน')
    return problems


class Library:
    """Data the drafter uses · loaded from data/ through the same Corpus as the searcher"""

    def __init__(self, data_dir):
        self.corpus = Corpus(data_dir)
        self.industries = {r['id']: r for r in self.corpus.rows('industry')}
        self.stored = {}  # backup store in data/ · used only when there are no live-search colors
        for r in self.corpus.rows('palette'):
            self.stored.setdefault(r['id'], {})[(r.get('mode') or '').strip().lower()] = r
        self.palettes = {}
        self.is_fallback = False
        self.fonts = {r['id']: r for r in self.corpus.rows('font')}
        self.looks = {r['id']: r for r in self.corpus.rows('look')}
        self.thai_fonts = {r['family'].strip().lower(): r for r in self.corpus.table('thai-fonts.csv')}

    def add_palettes(self, rows):
        """Palettes from live search (--palette · --extra-palettes) · always win over the backup store"""
        for r in rows:
            self.palettes.setdefault(r['id'], {})[(r.get('mode') or '').strip().lower()] = repair_on_primary(r)

    def ranked(self, domain, query, preferred, pool):
        """ids named by the industry first → search results from the industry words → everything else (no duplicates)"""
        found = [r['id'] for r in self.corpus.search(domain, query, 50)]
        out = []
        for i in [*preferred, *found, *pool]:
            if i in pool and i not in out:
                out.append(i)
        return out


def pick_directions(lib, industry, voice=None):
    """3 directions with distinct looks · drop directions whose palette or font fails, then take the next"""
    query = ' '.join([industry.get('name_en', ''), industry.get('keywords_en', '').replace(';', ' '),
                      industry.get('keywords_th', '').replace(';', ' ')])
    looks_pref = split_values(industry.get('looks'))
    pal_pref = split_values(industry.get('palette_ids')) if lib.is_fallback else list(lib.palettes)
    font_pref = split_values(industry.get('font_pair_ids'))
    if voice:  # font voice from the project foundation goes first · direction A gets the first pair of that voice
        own = [f for f in font_pref if lib.fonts[f].get('voice') == voice]
        own += [f for f in lib.ranked('font', query, [], lib.fonts) if lib.fonts[f].get('voice') == voice and f not in own]
        if not own:
            raise SystemExit(f'No font pair with voice {voice}')
        font_pref = own + [f for f in font_pref if f not in own]
    look_pool = lib.ranked('look', query, looks_pref, lib.looks)
    pal_pool = lib.ranked('palette', query, pal_pref, lib.palettes)
    font_pool = lib.ranked('font', query, font_pref, lib.fonts)

    rejected, bad_pal, bad_font = [], {}, {}
    for pid in pal_pool:
        bad_pal[pid] = palette_problems(lib.palettes[pid])
    for fid in font_pool:
        bad_font[fid] = font_problems(lib.fonts[fid], lib.thai_fonts)
    good_pal = [p for p in pal_pool if not bad_pal[p]]
    good_font = [f for f in font_pool if not bad_font[f]]
    for pid in pal_pool:
        if bad_pal[pid]:
            rejected.append(f'พาเลต `{pid}`: {"; ".join(bad_pal[pid][:3])}')
    for fid in font_pool:
        if bad_font[fid]:
            rejected.append(f'คู่ฟอนต์ `{fid}`: {"; ".join(bad_font[fid])}')

    directions = []

    def add(look_id, pal_id, font_id):
        directions.append({'look': lib.looks.get(look_id, {'id': look_id, 'name_th': look_id}),
                           'palette_id': pal_id, 'palette': lib.palettes[pal_id],
                           'font_id': font_id, 'font': lib.fonts[font_id]})

    used = lambda key: [d[key] for d in directions]  # noqa: E731

    def heading_of(font_id):
        return (families(lib.fonts[font_id].get('heading')) or [''])[0].lower()

    def fresh_font(candidates):
        """First candidate whose heading font no direction uses yet · if none, the first whose id is unused"""
        taken = {heading_of(f) for f in used('font_id')}
        pool = [f for f in candidates if f not in used('font_id')]
        return next((f for f in pool if heading_of(f) not in taken), pool[0] if pool else candidates[0])

    def distinct(pal_id):
        """Primary color far enough from the chosen directions for the eye to tell apart, by both RGB distance and hue
        Seen before: 2 directions whose primaries differed by only (2, 4, 15) · and 19 industries got 2 directions in the same blue or brown tone"""
        mine = lib.palettes[pal_id]['light']['primary']
        others = [d['palette']['light']['primary'] for d in directions]
        return all(color_distance(mine, o) >= MIN_PRIMARY_DISTANCE and not is_same_tone(mine, o) for o in others)

    # the backup store may swap only to palettes related to the industry · once it swapped a dental clinic to the Yaowarat red
    relevant = set(pal_pool)
    if lib.is_fallback:
        relevant = set(pal_pref) | {r['id'] for r in lib.corpus.search('palette', query, 8)}

    def swap(pal_id):
        """The same palette if it is distinct, otherwise the next related palette that passes and is distinct · if none, the same palette"""
        if distinct(pal_id):
            return pal_id
        return next((p for p in good_pal if p in relevant and p not in used('palette_id') and distinct(p)), pal_id)

    def warn_if_close(number, pal_id):
        if not distinct(pal_id):
            rejected.append(f'แนวที่ {number} พาเลต `{pal_id}` สีหลักใกล้แนวก่อนหน้า และไม่มีพาเลตที่เกี่ยวให้สลับ '
                            '· ตอนทำ mockup ให้แยกด้วย accent หรือ look แทน')

    # first round: directions in the order the industry sets (look · palette · font at the same position)
    for i, look_id in enumerate(looks_pref):
        if len(directions) == 3:
            break
        pal_id = pal_pref[i] if i < len(pal_pref) else None
        font_id = font_pref[i] if i < len(font_pref) else None
        if look_id in [d['look'].get('id') for d in directions] or pal_id is None:
            continue
        if pal_id not in good_pal or font_id not in good_font:
            why = 'พาเลตไม่ผ่าน' if pal_id not in good_pal else 'คู่ฟอนต์ไม่ผ่าน'
            rejected.append(f'แนวที่ {i + 1} ({look_id} · {pal_id} · {font_id}) ถูกตัด เพราะ{why}')
            continue
        if heading_of(font_id) in {heading_of(f) for f in used('font_id')}:
            swapped = fresh_font(good_font)
            rejected.append(f'แนวที่ {i + 1} เปลี่ยนคู่ฟอนต์ `{font_id}` เป็น `{swapped}` เพราะฟอนต์หัวซ้ำแนวก่อนหน้า')
            font_id = swapped
        if swap(pal_id) != pal_id:
            rejected.append(f'แนวที่ {i + 1} เปลี่ยนพาเลต `{pal_id}` เป็น `{swap(pal_id)}` เพราะสีหลักใกล้แนวก่อนหน้า')
            pal_id = swap(pal_id)
        else:
            warn_if_close(i + 1, pal_id)
        add(look_id, pal_id, font_id)
    # fill round: next unused look · palettes and fonts not yet used come first
    for look_id in look_pool:
        if len(directions) == 3 or not good_pal or not good_font:
            break
        if look_id in [d['look'].get('id') for d in directions]:
            continue
        pal_id = swap(next((p for p in good_pal if p not in used('palette_id')), good_pal[0]))
        warn_if_close(len(directions) + 1, pal_id)
        add(look_id, pal_id, fresh_font(good_font))
    return directions, rejected


def is_thai_rule(row):
    """Thai-specific rule: category thai-* or id starting with th-"""
    category = row.get('category', '').lower()
    return category.startswith('thai') or 'ไทย' in category or row.get('id', '').startswith('th-')


def ux_rules(lib, brief, industry, n=5):
    """UX rules related to the brief · at most 2 per category · Thai-specific rules get a small boost"""
    context = ' '.join(industry.get(c, '') for c in ('keywords_th', 'keywords_en', 'cautions_th', 'decision_rule_th'))
    found = lib.corpus.search('ux', f'{brief} {context}'.replace(';', ' '), 60, min_coverage=0.02)
    found.sort(key=lambda r: -(r['score'] * (1.15 if is_thai_rule(r['row']) else 1.0)))
    picked, per_category = [], {}
    for r in found:
        category = r['row'].get('category', '')
        if per_category.get(category, 0) < 2:
            picked.append(r['row'])
            per_category[category] = per_category.get(category, 0) + 1
        if len(picked) == n:
            return picked
    extra = [r for r in lib.corpus.rows('ux') if r.get('severity', '').lower() in ('high', 'critical', 'สูง')
             and r not in picked]  # brief too short to fill the list → add high-severity rules, Thai rules first
    extra.sort(key=lambda r: not is_thai_rule(r))
    return picked + extra[:n - len(picked)]


def personality(industry):
    first = (split_values(industry.get('personality')) or [''])[0]
    num = re.match(r'\d', first)
    return PERSONALITY.get(num.group() if num else '', (first or '(ไม่ระบุ)', 8))


def check_hype(text):
    hits = sorted(set(m.group() for m in HYPE_WORDS.finditer(text)))
    if hits:
        raise SystemExit(f'Generated text contains ad words {hits} · fix the source data first')


def thai_date(day):
    months = 'ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.'.split()
    return f'{day.day} {months[day.month - 1]} {day.year + 543}'


def font_line(font):
    parts = [f'หัว {font.get("heading", "")}', f'เนื้อ {font.get("body", "")}']
    if font.get('numeric'):
        parts.append(f'ตัวเลข {font["numeric"]} (ใช้กับตัวเลข · ใน CSS ต่อด้วยฟอนต์เนื้อ)')
    return ' · '.join(parts)


def licence_line(font, thai_fonts):
    # licence comes only from thai-fonts.csv; Latin-only fonts are not in the table, so say plainly that it is unchecked
    seen, parts = set(), []
    for role in ('heading', 'body', 'numeric'):
        for fam in families(font.get(role)):
            if fam.lower() in seen:
                continue
            seen.add(fam.lower())
            row = thai_fonts.get(fam.lower())
            lic = (row or {}).get('licence', '').strip()
            if not row or not lic or lic == 'unverified':
                parts.append(f'{fam} ยังไม่ได้ตรวจใบอนุญาต')
            else:
                parts.append(f'{fam} {lic} (ตรวจ {row.get("checked", "-")})')
    return ' · '.join(parts)


FALLBACK_NOTE = 'ใช้คลังสีสำรองใน data/ · ค้นสดตาม design-references จะทันสมัยกว่า'


def render_markdown(brief, industry, match, directions, rules, rejected, today, thai_fonts, is_fallback=False):
    name, _ = personality(industry)
    lines = [f'# ทิศทางภาพตั้งต้น · {industry.get("name_th", "")} ({industry.get("name_en", "")})', '',
             f'> ร่างโดย `design-system` วันที่ {today.isoformat()} · เป็นจุดเริ่มให้ `ui-craft` ข้อ 0.1 ขั้น 3 '
             'ไม่ใช่คำตัดสิน · ทำ mockup ทั้ง 3 แนว แล้วเลือกที่ด่านสวย (`ui-craft` ข้อ 9)', '',
             *([f'> **{FALLBACK_NOTE}**', ''] if is_fallback else []),
             '## โจทย์', '', brief, '',
             '## อุตสาหกรรมที่จับได้', '',
             f'- `{industry["id"]}` {industry.get("name_th", "")} · คะแนนค้น {match.get("score", "-")} · '
             f'ครอบคลุม {int(match.get("coverage", 0) * 100)} % ของคำในโจทย์ที่มีในข้อมูล',
             f'- บุคลิกแอป: {name} (`ui-craft/references/app-character.md`)',
             f'- ข้อควรระวัง: {industry.get("cautions_th") or "-"}',
             f'- กฎตัดสิน: {industry.get("decision_rule_th") or "-"}', '',
             '## 3 แนว', '']
    for label, d in zip(LABELS, directions):
        look, font, pal = d['look'], d['font'], d['palette']
        lines += [f'### แนว {label} · {look.get("name_th", "")} ({look.get("name_en", look.get("id", ""))})', '',
                  f'- look `{look.get("id")}` · ความลึก {look.get("depth", "-")} · การเคลื่อนไหว {look.get("motion", "-")} · '
                  f'ความแน่น {look.get("density", "-")}',
                  f'- ฟอนต์ `{d["font_id"]}`: {font_line(font)} · บุคลิก {font.get("voice", "-")} · แบบไทย {font.get("thai_style", "-")} · '
                  f'เนื้อเล็กสุด {font.get("min_body_px", "-")}px · line-height {font.get("line_height", "-")}',
                  '- CSS font-family: หัว `{}` · เนื้อ `{}` · ตัวเลข `{}`'.format(*css_lines(font, thai_fonts)),
                  f'- ใบอนุญาตฟอนต์: {licence_line(font, thai_fonts)}',
                  f'- ข้อห้าม: {look.get("avoid_th") or "-"}', '',
                  f'พาเลต `{d["palette_id"]}` {pal["light"].get("name_th", "")}',
                  f'ที่มาของสี: {pal["light"].get("notes_th") or "-"}', '',
                  '| บทบาท | สว่าง | มืด |', '|---|---|---|']
        lines += [f'| {role} | `{pal["light"][role]}` | `{pal["dark"][role]}` |' for role in COLOR_ROLES]
        ratios = [f'{fg}/{bg} {contrast(pal["light"][fg], pal["light"][bg]):.1f} · {contrast(pal["dark"][fg], pal["dark"][bg]):.1f}'
                  for fg, bg, _ in CONTRAST_PAIRS]
        lines += ['', f'contrast (สว่าง · มืด): {" | ".join(ratios)}', '']
    lines += ['## กฎ UX ที่เกี่ยว', '']
    lines += [f'{i}. **{r.get("category", "")}** {r.get("rule_th", "")} · เพราะ{r.get("why_th", "")} (`{r.get("id")}`)'
              for i, r in enumerate(rules, 1)]
    if rejected:
        lines += ['', '## ที่ตัดออกก่อนร่าง', ''] + [f'- {r}' for r in rejected]
    lines += ['', '## ขั้นต่อไป', '',
              '1. เปิดหน้าเทียบ HTML ดูสีและฟอนต์จริงทั้ง 2 โหมด',
              '2. ทำหน้าจอพระเอก + 1 หน้าใช้งานหลักของทั้ง 3 แนวตาม `ui-craft` ข้อ 0.1 ขั้น 3 แล้วเลือกที่ด่านสวย',
              '3. แนวที่เลือก เขียนลงไฟล์ token ของโปรเจกต์ และรัน `design-gate/parts/no-ai-look/scripts/slop_scan.py` กับ mockup', '']
    return '\n'.join(lines)


def google_font_links(directions, thai_fonts):
    names = []
    for d in directions:
        for role in ('heading', 'body', 'numeric'):
            names += [f for f in families(d['font'].get(role)) if f not in names]
    links = []
    for fam in names:
        weights = (thai_fonts.get(fam.lower()) or {}).get('weights', '')
        nums = [int(x) for x in re.findall(r'\d{3}', weights)]
        if len(nums) == 2 and '-' in weights:
            want = [w for w in (400, 600, 700) if nums[0] <= w <= nums[1]]
        else:
            want = [w for w in (400, 600, 700) if w in nums]
        spec = fam.replace(' ', '+') + (f':wght@{";".join(map(str, want))}' if len(want) > 1 else '')
        links.append(f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={spec}&amp;display=swap">')
    return '\n'.join(links)


THAI_FALLBACK = 'IBM Plex Sans Thai'  # already loaded in the head of the comparison page


SERIF_FAMILIES = {'taviraj', 'trirong', 'pridi', 'maitree', 'fahkwang', 'chonburi'}


def generic_family(family):
    """CSS generic font family by the first font name · unknown = sans-serif"""
    name = family.lower()
    if re.search(r'\b(mono|code)\b', name):
        return 'monospace'
    if name in SERIF_FAMILIES or ('serif' in name and 'sans' not in name):
        return 'serif'
    return 'sans-serif'


def css_stack(field, thai_fonts):
    """A font with no Thai glyphs (not in thai-fonts.csv and no "Thai" in the name) needs a Thai fallback font after it · the last generic matches the kind of the first font"""
    fams = list(dict.fromkeys(families(field)))
    generic = generic_family(fams[0]) if fams else 'sans-serif'
    if not any(f.lower() in thai_fonts or re.search(r'thai', f, re.I) for f in fams):
        fams.append(THAI_FALLBACK)
    return ', '.join([f'"{f}"' for f in fams] + [generic])


def css_lines(font, thai_fonts):
    """Ready-to-use font-family values · the numeric font is followed by the body font"""
    head, body = css_stack(font.get('heading'), thai_fonts), css_stack(font.get('body'), thai_fonts)
    num = css_stack('; '.join(filter(None, [font.get('numeric'), font.get('body')])), thai_fonts)
    return head, body, num


# the card of each direction differs by the depth of its look (first match wins) · before, every direction used the same card, so directions with close colors looked identical
DEPTH_STYLES = [  # (word in depth, border, shadow, corner radius multiplier)
    # the first 2 rows must come before 'เงา' (shadow) because their descriptions contain it ("แทนเงา" · "ไม่มีเงา") · before, a card got a shadow in the wrong direction
    ('tonal', 'none', 'none', 2),
    ('ไม่มีเงา', 'none', 'none', 0),
    ('ขอบหนา', '2px solid {text}', '4px 4px 0 {text}', 0.5),
    ('เงานุ่ม', 'none', '0 2px 4px {shade}, 0 8px 20px {shade}', 2),
    ('เส้นหนา', '2px solid {border}', '0 3px 0 {border}', 1.5),
    ('เงา', '1px solid {border}', '0 1px 2px {shade}, 0 4px 12px {shade}', 1),
    ('กระดาษ', '1px dashed {border}', 'none', 0),
    ('เส้นบาง', '1px solid {border}', 'none', 0.5),
]
DENSITY_PADDING = [('แน่น', 12), ('โปร่งมาก', 40), ('โปร่ง', 28)]

def card_style(look, p, mode, radius):
    """(card css · corner radius used) by the depth and density of the look"""
    depth, density = look.get('depth', ''), look.get('density', '')
    border, shadow, scale = next((s[1:] for s in DEPTH_STYLES if s[0] in depth), ('1px solid {border}', 'none', 1))
    shade = 'rgba(0,0,0,.12)' if mode == 'light' else 'rgba(0,0,0,.45)'
    fill = lambda s: s.format(text=p['text'], border=p['border'], shade=shade)  # noqa: E731
    pad = next((px for word, px in DENSITY_PADDING if word in density), 20)
    r = round(radius * scale)
    return f'border:{fill(border)};box-shadow:{fill(shadow)};border-radius:{r}px;padding:{pad}px', r


# the page layout of each direction differs by look (not just cards in another color) · each look lists its fitting layouts, the next direction takes the one still free
# editorial = large left-aligned type, uneven columns · bento = boxes of several sizes · dense = toolbar with a table
LAYOUTS = ('editorial', 'bento', 'dense')
LAYOUT_NAMES = {'editorial': 'ตัวอักษรใหญ่ชิดซ้าย คอลัมน์ไม่เท่ากัน', 'bento': 'กล่องหลายขนาด',
                'dense': 'แถบเครื่องมือกับตารางแน่น'}
LOOK_LAYOUTS = {
    'editorial': ('editorial',), 'paper-print': ('editorial', 'dense'), 'luxury': ('editorial', 'bento'),
    'thai-craft': ('editorial', 'bento'), 'apple-hig': ('editorial', 'bento'),
    'bento': ('bento',), 'playful': ('bento',), 'claymorphism': ('bento',), 'neobrutalism': ('bento', 'editorial'),
    'skeuomorphic': ('bento', 'dense'),
    'quiet-utility': ('dense', 'bento'), 'fluent-2': ('dense', 'bento'), 'material-3': ('dense', 'bento'),
    'thai-gov': ('dense', 'editorial'), 'glass-tech': ('dense', 'bento'),
}


def assign_layouts(directions):
    """Layout of each direction · all different · an unknown look gets the next free layout in the order editorial → bento → dense"""
    taken = []
    for d in directions:
        wanted = [*LOOK_LAYOUTS.get(d['look'].get('id'), ()), *LAYOUTS]
        taken.append(next(x for x in wanted if x not in taken))
    return taken


def panel_editorial(x):
    return f'''<div class="card ed" style="background:{x['surface']};{x['card']}">
    <p class="eyebrow" style="color:{x['muted']}">{x['date']}</p>
    <h3 style="font-family:{x['head']};color:{x['text']}">{x['title']}</h3>
    <div class="rule" style="border-color:{x['border']}"></div>
    <div class="cols">
      <div>{x['brief']}{x['tone']}</div>
      <aside>{x['num']}<div class="col">{x['chips']}</div></aside>
    </div>
    <div class="row">{x['buttons']}</div>
  </div>'''


def panel_bento(x):
    tile = f"background:{x['surface']};{x['card']};padding:14px"
    return f'''<div class="bento">
    <div class="tile wide" style="{tile};background:{x['primary']};color:{x['on_primary']};border-color:{x['primary']}">
      <h3 style="font-family:{x['head']};color:{x['on_primary']}">{x['title']}</h3>{x['brief']}</div>
    <div class="tile" style="{tile}"><p class="num" style="font-family:{x['num_font']}"><b>{x['amount']}</b><br>{x['when']}</p></div>
    <div class="tile" style="{tile}">{x['tone']}</div>
    <div class="tile wide" style="{tile}"><div class="row">{x['chips']}</div></div>
    <div class="tile wide" style="{tile}"><div class="row">{x['buttons']}</div></div>
  </div>'''


def panel_dense(x):
    line = f"border-bottom:1px solid {x['border']}"
    rows = ''.join(f'<tr><th style="color:{x["muted"]};{line}">{k}</th><td style="{line}">{v}</td></tr>'
                   for k, v in (('รายการ', x['brief']), ('ยอดรวม', x['num']), ('หมายเหตุ', x['tone'])))
    return f'''<div class="card dn" style="background:{x['surface']};{x['card']};padding:12px">
    <div class="bar" style="{line}"><h3 style="font-family:{x['head']};color:{x['text']}">{x['title']}</h3>
      <div class="row">{x['chips']}</div></div>
    <table>{rows}</table>
    <div class="row">{x['buttons']}</div>
  </div>'''


PANELS = {'editorial': panel_editorial, 'bento': panel_bento, 'dense': panel_dense}


def render_panel(d, mode, industry, brief, today, radius, layout, thai_fonts):
    p, font, e = d['palette'][mode], d['font'], html.escape
    card, radius = card_style(d['look'], p, mode, radius)
    # numeric fonts mostly have no Thai glyphs, so follow them with the body font; Thai words on the same line (ต.ค. · น.) then use the body font instead of the system font
    head, body, num = css_lines(font, thai_fonts)
    swatches = ''.join(f'<span class="sw"><i style="background:{p[r]}"></i>{r}<br><code>{p[r]}</code></span>'
                       for r in ('bg', 'surface', 'text', 'primary', 'accent', 'border'))
    lh = font.get('line_height') or '1.6'
    size = font.get('min_body_px') or '16'
    text_style = f'font-family:{e(body)};font-size:{e(size)}px;line-height:{e(lh)}'

    def button(css):
        return f'style="{css};border-radius:{radius}px;font-family:{e(body)}"'

    solid = f'background:{p["primary"]};color:{p["on_primary"]}'
    outline = f'background:transparent;color:{p["text"]};border:1px solid {p["border"]}'
    x = {**p, 'muted': p['text_muted'], 'head': e(head), 'card': card, 'radius': radius,
         'title': e(industry.get('name_th', '')),
         'date': thai_date(today),
         'brief': f'<p style="{text_style}">{e(brief)}</p>',
         'tone': f'<p style="{text_style};color:{p["text_muted"]}">{TONE_LINE}</p>',
         'num': f'<p class="num" style="font-family:{e(num)}">{AMOUNT} · {thai_date(today)} · 09:30 น.</p>',
         'num_font': e(num), 'amount': AMOUNT, 'when': f'<span>{thai_date(today)}</span> <span>09:30 น.</span>',
         'chips': ''.join(f'<span class="chip" style="color:{p[r]};border-color:{p[r]}">{t}</span>'
                          for r, t in (('success', 'ชำระแล้ว'), ('warning', 'รอตรวจ'), ('danger', 'ยกเลิก'))),
         'buttons': f'<button {button(solid)}>ยืนยันคำสั่งซื้อ</button><button {button(outline)}>ดูรายละเอียด</button>'}
    return f'''<div class="panel" style="background:{p['bg']};color:{p['text']}">
  <p class="mode" style="color:{p['text_muted']}">{'สว่าง' if mode == 'light' else 'มืด'}</p>
  {PANELS[layout](x)}
  <div class="swatches" style="color:{p['text_muted']}">{swatches}</div>
</div>'''


def render_html(brief, industry, directions, today, thai_fonts):
    _, radius = personality(industry)
    e = html.escape
    cols = []
    for label, d, layout in zip(LABELS, directions, assign_layouts(directions)):
        look, font = d['look'], d['font']
        cols.append(f'''<section class="dir">
  <h2>แนว {label} · {e(look.get('name_th', ''))} <small>{e(look.get('name_en', ''))}</small></h2>
  {render_panel(d, 'light', industry, brief, today, radius, layout, thai_fonts)}
  {render_panel(d, 'dark', industry, brief, today, radius, layout, thai_fonts)}
  <dl>
    <dt>ฟอนต์</dt><dd>{e(font_line(font))}</dd>
    <dt>ความลึก · การเคลื่อนไหว</dt><dd>{e(look.get('depth', '-'))} · {e(look.get('motion', '-'))}</dd>
    <dt>ความแน่น</dt><dd>{e(look.get('density', '-'))}</dd>
    <dt>โครงหน้า</dt><dd>{LAYOUT_NAMES[layout]}</dd>
    <dt>ข้อห้าม</dt><dd>{e(look.get('avoid_th') or '-')}</dd>
    <dt>token</dt><dd><code>{e(d['palette_id'])}</code> · <code>{e(d['font_id'])}</code> · มุมโค้ง {card_style(look, d['palette']['light'], 'light', radius)[1]}px</dd>
  </dl>
</section>''')
    return f'''<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(industry.get('name_th', ''))} · เทียบ 3 แนว</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600&amp;family=IBM+Plex+Sans:wght@400;600&amp;display=swap">
{google_font_links(directions, thai_fonts)}
<style>
  body {{ margin: 0; padding: 24px 16px; background: #f4f3ef; color: #1c1b19;
         font-family: "IBM Plex Sans Thai", "IBM Plex Sans", sans-serif; line-height: 1.6; }}
  header {{ max-width: 1200px; margin: 0 auto 24px; }}
  header p {{ margin: 4px 0; color: #4a4843; }}
  .grid {{ display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); max-width: 1200px; margin: 0 auto; }}
  .dir h2 {{ font-size: 18px; margin: 0 0 8px; }}
  .dir h2 small {{ font-weight: 400; color: #4a4843; }}
  .panel {{ padding: 16px; margin-bottom: 8px; border-radius: 8px; }}
  .mode {{ margin: 0 0 8px; font-size: 12px; }}
  .card {{ padding: 16px; }}
  .card h3 {{ margin: 0 0 8px; font-size: 24px; line-height: 1.4; }}
  .card p {{ margin: 0 0 8px; }}
  .num {{ font-variant-numeric: tabular-nums; }}
  .row {{ display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }}
  button {{ padding: 10px 16px; min-height: 44px; font-size: 15px; cursor: pointer; }}
  .chip {{ border: 1px solid; border-radius: 4px; padding: 2px 8px; font-size: 13px; }}
  .col {{ display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }}
  .ed .eyebrow {{ margin: 0 0 4px; font-size: 12px; letter-spacing: .08em; }}
  .card.ed h3 {{ font-size: 36px; line-height: 1.05; margin: 0 0 16px; }}
  .ed .rule {{ border-top: 2px solid; margin-bottom: 16px; }}
  .ed .cols {{ display: grid; grid-template-columns: 1.8fr 1fr; gap: 20px; }}
  .ed aside .num {{ margin-top: 0; font-size: 13px; }}
  .bento {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }}
  .tile {{ box-sizing: border-box; min-width: 0; }}
  .tile p {{ margin: 0; }}
  .tile.wide {{ grid-column: span 2; }}
  .tile h3 {{ margin: 0 0 8px; font-size: 28px; line-height: 1.15; }}
  .tile .num b {{ font-size: 24px; font-weight: 600; }}
  .tile .num span {{ white-space: nowrap; font-size: 13px; }}
  .dn .bar {{ display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; padding-bottom: 8px; }}
  .dn h3 {{ margin: 0; font-size: 16px; }}
  .dn table {{ width: 100%; border-collapse: collapse; font-size: 13px; }}
  .dn th {{ text-align: left; font-weight: 400; width: 64px; vertical-align: top; padding: 6px 8px 6px 0; }}
  .dn td {{ padding: 6px 0; }}
  .dn td p {{ margin: 0; font-size: 13px !important; line-height: 1.4 !important; }}
  .dn button {{ min-height: 32px; padding: 4px 12px; font-size: 13px; }}
  .swatches {{ display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; font-size: 11px; }}
  .sw i {{ display: block; width: 40px; height: 24px; border: 1px solid rgba(127,127,127,.4); border-radius: 4px; }}
  dl {{ font-size: 14px; margin: 8px 0 0; }}
  dt {{ font-weight: 600; }}
  dd {{ margin: 0 0 6px; }}
</style>
</head>
<body>
<header>
  <h1>{e(industry.get('name_th', ''))} · ทิศทางภาพตั้งต้น 3 แนว</h1>
  <p>โจทย์: {e(brief)}</p>
  <p>จุดเริ่มจาก design-direction-lookup วันที่ {today.isoformat()} · ทำ mockup ทั้ง 3 แนว แล้วเลือกที่ด่านสวยของ ui-craft</p>
</header>
<div class="grid">
{''.join(cols)}
</div>
</body>
</html>
'''


def custom_industry(brief):
    """Temporary industry when none is in the data · look and font pair come from searching with the words of the brief"""
    return {'id': 'custom', 'name_th': brief, 'name_en': 'custom', 'keywords_th': brief, 'keywords_en': '',
            'personality': '', 'looks': '', 'palette_ids': '', 'font_pair_ids': ''}


NEAR_TIE_RATIO = 0.85  # rank 2 reaching this share of the rank 1 score = the query cannot decide, so the user chooses


def near_ties(match, others):
    """ids of the next ranks whose score is close to rank 1 · --industry skips the search, so there are none"""
    top = match.get('score')
    if not isinstance(top, (int, float)):
        return []
    return [o['id'] for o in others if o['score'] >= top * NEAR_TIE_RATIO]


def find_industry(lib, brief, industry_id):
    if industry_id:
        if industry_id not in lib.industries:
            raise SystemExit(f'No industry with id "{industry_id}"')
        return lib.industries[industry_id], {'score': '-', 'coverage': 1.0}, []
    found = lib.corpus.search('industry', brief, 3)
    if not found:
        return custom_industry(brief), {'score': '-', 'coverage': 0.0}, []
    return lib.industries[found[0]['id']], found[0], found[1:]


SPEC_ROLES = ['bg', 'surface', 'text', 'text_muted', 'primary', 'secondary', 'accent', 'border']
HEX6 = re.compile(r'#[0-9a-fA-F]{6}')


def parse_spec(spec):
    """"name:..." → (name, dict of 8 roles or a list of brand colors)
    name:bg=#..,surface=#..,... (every role except secondary is required) · name:8 colors in SPEC_ROLES order · name:1–7 brand colors"""
    name, _, body = spec.partition(':')
    parts = [c.strip() for c in body.split(',') if c.strip()]
    named = [c.partition('=') for c in parts if '=' in c]
    hexes = [v.strip() for _, _, v in named] if named else parts
    if not name.strip() or not hexes or not all(HEX6.fullmatch(h) for h in hexes):
        raise SystemExit(f'--palette "{spec}" must be "<name>:#RRGGBB,..." or "<name>:bg=#RRGGBB,surface=#RRGGBB,..."')
    if named:
        roles = {k.strip(): v.strip() for k, _, v in named}
        missing = [r for r in SPEC_ROLES if r != 'secondary' and r not in roles]
        unknown = [r for r in roles if r not in SPEC_ROLES]
        if missing or unknown:
            raise SystemExit(f'--palette "{name}" missing roles {missing} or unknown roles {unknown} · use {SPEC_ROLES}')
        return name.strip(), roles
    return name.strip(), dict(zip(SPEC_ROLES, hexes)) if len(hexes) == len(SPEC_ROLES) else hexes


def palette_from_spec(spec, today, reference_shift=None):
    """reference_shift: None = the user's own colors · degrees = brand colors of someone else's reference, hue shifted by that amount (used with the 8-role form)"""
    from brand_palette import build_palette, palette_from_roles  # imported on use because brand_palette imports this file
    name, colors = parse_spec(spec)
    if isinstance(colors, dict):
        return palette_from_roles(name, colors, today.isoformat(), reference_shift)
    site = {'host': name, 'brand': [{'hex': h.upper(), 'weight': len(colors) - i} for i, h in enumerate(colors)]}
    return build_palette(name, [site], today.isoformat())


def draft(brief, data_dir, out, html_path, industry_id=None, force=False, today=None,
          palette_ids=None, extra_palettes=None, palette_specs=None, reference_shift=None, voice=None):
    """Return (directions, rejected, paths written) · does not overwrite existing files without force
    Color source order: live-search colors (palette_specs · extra_palettes) always first · if there are none, the backup store in data/ with a warning
    palette_ids selects and orders some sets from the source in use (default is all)"""
    today = today or datetime.date.today()
    lib = Library(data_dir)
    if extra_palettes:
        lib.add_palettes(read_csv(Path(extra_palettes)))
    dropped = []
    for spec in palette_specs or []:
        parse_spec(spec)  # a bad format stops at once · a palette that fails contrast is only dropped
        try:
            lib.add_palettes(palette_from_spec(spec, today, reference_shift))
        except SystemExit as stop:
            dropped.append(f'--palette {spec.partition(":")[0]}: {stop}')
    if not lib.palettes:
        lib.palettes, lib.is_fallback = lib.stored, True
        print(f'Warning: {FALLBACK_NOTE}', file=sys.stderr)
    unknown = [p for p in palette_ids or [] if p not in lib.palettes]
    if unknown:
        raise SystemExit(f'No palette id {unknown} in the color source in use · available: {", ".join(lib.palettes)}')
    industry, match, others = find_industry(lib, brief, industry_id)
    if palette_ids:
        lib.palettes = {p: lib.palettes[p] for p in palette_ids}
        industry = {**industry, 'palette_ids': ';'.join(palette_ids)}
    html_path = Path(html_path or f'docs/design/{industry["id"]}-design-directions.html')
    out = Path(out)
    existing = [str(p) for p in (out, html_path) if p.exists()]
    if existing and not force:
        raise SystemExit(f'File already exists, not overwriting: {", ".join(existing)} · add --force if intended')
    directions, rejected = pick_directions(lib, industry, voice)
    rejected = dropped + rejected
    if len(directions) < 3:
        raise SystemExit(f'Only {len(directions)} directions passed · dropped: {rejected}')
    ties = near_ties(match, others)
    if ties:
        rejected.insert(0, f'อุตสาหกรรม `{industry["id"]}` กับ {" · ".join(f"`{t}`" for t in ties)} คะแนนใกล้กัน '
                           f'· ถ้าไม่ตรงโจทย์ ใส่ --industry <id> เลือกเอง')
    rules = ux_rules(lib, brief, industry)
    md = render_markdown(brief, industry, match, directions, rules, rejected, today, lib.thai_fonts, lib.is_fallback)
    page = render_html(brief, industry, directions, today, lib.thai_fonts)
    check_hype(md.replace(brief, ''))
    check_hype(page.replace(html.escape(brief), ''))
    for path, text in ((out, md), (html_path, page)):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding='utf-8')
    if ties:
        print(f'Close scores: {industry["id"]} · {" · ".join(ties)} → choose with --industry')
    elif others:
        print('Next-ranked industries: ' + ' · '.join(o['id'] for o in others))
    return directions, rejected, (out, html_path)


def shifted_copper_primary_ok():
    from brand_palette import palette_from_roles
    roles = {'bg': '#FAF7F2', 'surface': '#FFFFFF', 'text': '#2B2118', 'text_muted': '#6B5A48', 'primary': '#C4703A',
             'secondary': '#E8B04B', 'accent': '#0E7C86', 'border': '#E6DDD3'}
    try:
        light = palette_from_roles('copper', roles, '2026-11-06', 8)[0]
    except SystemExit:
        return False
    return contrast(light['primary'], light['bg']) >= 3.0


def no_silent_duplicate_tone_with_two_palettes():
    specs = ['green:bg=#F7FAF7,surface=#FFFFFF,text=#1B2A1F,text_muted=#4F6355,primary=#2E7D4F,accent=#B5462A,border=#D5E0D8',
             'plum:bg=#FAF7FA,surface=#FFFFFF,text=#2A1B2A,text_muted=#5F4F5F,primary=#8A2E6F,accent=#2F6F6A,border=#E0D5E0']
    with tempfile.TemporaryDirectory() as tmp:
        dirs, notes, _ = draft('dentist booking site', FIXTURES, Path(tmp, 'a.md'), Path(tmp, 'a.html'),
                               palette_specs=specs, today=datetime.date(2026, 11, 6))
    primaries = [d['palette']['light']['primary'] for d in dirs]
    has_close_pair = any(is_same_tone(a, b) for i, a in enumerate(primaries) for b in primaries[i + 1:])
    return not has_close_pair or any('สีหลักใกล้แนวก่อนหน้า' in n for n in notes)  # a duplicate is allowed when there is no choice, but it must be reported


def self_test():
    checks = []

    def check(name, ok):
        checks.append((name, bool(ok)))

    check('contrast white/black = 21', abs(contrast('#ffffff', '#000000') - 21) < 0.01)
    with tempfile.TemporaryDirectory() as tmp:
        out, page = Path(tmp, 'docs/DESIGN.md'), Path(tmp, 'docs/design/gs-design-directions.html')
        brief = 'เว็บขายทองรูปพรรณ ร้านเก่าในเยาวราช ลูกค้า 35–60 ซื้อผ่านมือถือ'
        test_palettes = FIXTURES / 'palettes.csv'  # test data, not the color store
        dirs, rejected, _ = draft(brief, FIXTURES, out, page, today=datetime.date(2026, 10, 26),
                                  extra_palettes=test_palettes)
        looks = [d['look']['id'] for d in dirs]
        check('gets 3 directions with distinct looks', len(dirs) == 3 and len(set(looks)) == 3)
        check('Tailwind-color palette is dropped', 'tw-indigo' not in [d['palette_id'] for d in dirs])
        check('low-contrast palette is dropped', 'low-contrast' not in [d['palette_id'] for d in dirs])
        check('font pair led by Inter is dropped', 'inter-pair' not in [d['font_id'] for d in dirs])
        check('Noto Sans Thai without a Latin partner is dropped', 'noto-only' not in [d['font_id'] for d in dirs])
        check('reasons for dropping are recorded', any('Tailwind' in r for r in rejected) and any('ละติน' in r for r in rejected))
        md, html_text = out.read_text(encoding='utf-8'), page.read_text(encoding='utf-8')
        check('DESIGN.md says it is a starting point', 'ไม่ใช่คำตัดสิน' in md and 'ด่านสวย' in md)
        check('DESIGN.md has 5 UX rules', len(re.findall(r'^\d\. \*\*', md, re.M)) == 5)
        check('HTML has the Thai sample and buttons', TONE_LINE in html_text and '<button' in html_text)
        p = {'text': '#111111', 'border': '#dddddd'}
        check('cards differ by look', card_style({'depth': 'ขอบหนา 2px'}, p, 'light', 8)
              != card_style({'depth': 'เงานุ่มสองชั้น', 'density': 'โปร่ง'}, p, 'light', 8)
              and 'box-shadow:none' in card_style({'depth': 'เรียบ ไม่มีเงา'}, p, 'light', 8)[0]
              and 'box-shadow:none' in card_style({'depth': 'tonal surface (แทนเงา)'}, p, 'light', 8)[0])
        check('the 3 directions on the comparison page use different layouts', {m for m in ('card ed', 'class="bento"', 'card dn') if m in html_text}
              == {'card ed', 'class="bento"', 'card dn'} and len(set(assign_layouts(dirs))) == 3)
        check('HTML has no Inter and no Tailwind colors', not re.search(r'family=Inter|"Inter"', html_text)
              and not any(f'#{h}' in html_text.lower() for h in TAILWIND_DEFAULTS))
        check('no ad words', not HYPE_WORDS.search(md + html_text))
        before = out.read_text(encoding='utf-8')
        try:
            draft(brief, FIXTURES, out, page, extra_palettes=test_palettes)
            refused = False
        except SystemExit:
            refused = True
        check('does not overwrite without --force', refused and out.read_text(encoding='utf-8') == before)
        draft('dentist booking site', FIXTURES, out, page, force=True, extra_palettes=test_palettes)
        check('--force overwrites, and an English query works', 'คลินิกทันตกรรม' in out.read_text(encoding='utf-8'))
        draft(brief, FIXTURES, Path(tmp, 'x.md'), Path(tmp, 'x.html'))
        check('no colors passed → uses the backup store and writes the warning in DESIGN.md',
              FALLBACK_NOTE in Path(tmp, 'x.md').read_text(encoding='utf-8'))
        check('passed colors → no backup-store warning', FALLBACK_NOTE not in out.read_text(encoding='utf-8'))
        spec = 'web-test:#B5462A,#0E7C86'
        dirs, _, _ = draft('quantum zebra spaceship', FIXTURES, Path(tmp, 'c.md'), Path(tmp, 'c.html'),
                           palette_specs=[spec], palette_ids=None)
        check('--palette brand colors → win over the backup store, pass the checks, use custom when no industry is found',
              len(dirs) == 3 and dirs[0]['palette_id'] == 'web-test' and not palette_problems(dirs[0]['palette'])
              and '`custom`' in Path(tmp, 'c.md').read_text(encoding='utf-8'))
        eight = ('web-eight:bg=#FAF7F2,surface=#FFFFFF,text=#2B2118,text_muted=#6B5A48,primary=#8A3B12,'
                 'secondary=#D9B26F,accent=#2F6F6A,border=#D8CBB8')
        rows = palette_from_spec(eight, datetime.date(2026, 10, 27))
        check('--palette 8 named roles → uses the colors as given, passes the checks, keeps secondary in notes',
              rows[0]['primary'] == '#8A3B12' and 'D9B26F' in rows[0]['notes_th']
              and not palette_problems({r['mode']: r for r in rows}))
        positional = 'web-pos:' + ','.join(re.findall(r'=(#\w+)', eight.partition(':')[2]))
        check('--palette 8 colors in order = the named form', palette_from_spec(positional, datetime.date(2026, 10, 27))[0]['accent'] == '#2F6F6A')
        failures = 0
        for bad in ('x:สีแดง', 'x:bg=#FAF7F2', 'x:bg=#FAF7F2,surface=#FFFFFF,text=#EEEEEE,text_muted=#F0F0F0,primary=#8A3B12,accent=#2F6F6A,border=#D8CBB8'):
            try:
                palette_from_spec(bad, datetime.date.today())
            except SystemExit:
                failures += 1
        check('--palette that is not hex · lacks roles · fails contrast is rejected', failures == 3)
        dirs, _, _ = draft('quantum zebra spaceship', FIXTURES, Path(tmp, 'd.md'), Path(tmp, 'd.html'),
                           palette_ids=['jade-paper'], extra_palettes=test_palettes)
        check('--palettes selects only the ids passed', {d['palette_id'] for d in dirs} == {'jade-paper'})
    lib = Library(DATA_DIR)  # real data · every industry must get distinct layouts and no 2 directions with primaries in the same tone
    lib.palettes, lib.is_fallback = lib.stored, True
    picks = {i: pick_directions(lib, ind)[0] for i, ind in lib.industries.items()}
    same_layout = [i for i, ds in picks.items() if len(set(assign_layouts(ds))) < 3]
    check(f'every industry gets 3 distinct layouts (duplicates: {same_layout})', not same_layout)
    same_tone = [i for i, ds in picks.items() for n, a in enumerate(ds) for b in ds[n + 1:]
                 if is_same_tone(a['palette']['light']['primary'], b['palette']['light']['primary'])]
    check(f'no industry has 2 directions with primaries in the same tone (found: {same_tone})', not same_tone)
    check('is_same_tone separates 2 blues and ignores grays', is_same_tone('#1D4C8C', '#1B2E58')
          and not is_same_tone('#1D4C8C', '#9E1F1A') and not is_same_tone('#1E1B1A', '#6B5A4E'))
    wrong_voice = [f'{i}:{v}' for i, ind in lib.industries.items() for v in ('rounded', 'angular', 'classic')
                   if pick_directions(lib, ind, v)[0][0]['font'].get('voice') != v]
    check(f'--voice gives direction A a font pair of that voice in every industry (missed: {wrong_voice[:5]})', not wrong_voice)
    heading = lambda d: families(d['font'].get('heading'))[0].lower()  # noqa: E731
    same_heading = [i for i, ds in picks.items() if len({heading(d) for d in ds}) < 3]
    check(f'every industry gets 3 distinct heading fonts (duplicates: {same_heading})', not same_heading)
    brief = 'marketplace ของ plugin Claude Code สำหรับนักพัฒนาไทย'
    found = lib.corpus.search('industry', brief, 3)
    check(f'a plugin-for-developers brief → dev-tool, not marketplace-shop (got {found[0]["id"] if found else "-"})',
          found and found[0]['id'] == 'dev-tool')
    check('close → returns the 2nd id · far → none · --industry → none',
          near_ties({'score': 10}, [{'id': 'a', 'score': 9}, {'id': 'b', 'score': 5}]) == ['a']
          and near_ties({'score': 10}, [{'id': 'b', 'score': 5}]) == [] and near_ties({'score': '-'}, [{'id': 'a', 'score': 9}]) == [])
    fixed = repair_on_primary({'primary': '#777777', 'on_primary': '#8A8A8A'})['on_primary']
    check('low-contrast on_primary → set to the white or black that passes', contrast(fixed, '#777777') >= 4.5)
    with tempfile.TemporaryDirectory() as tmp:
        bad_muted = ('bad-muted:bg=#FAF7F2,surface=#FFFFFF,text=#2B2118,text_muted=#E0E0E0,primary=#8A3B12,'
                     'accent=#2F6F6A,border=#D8CBB8')
        good = ('good-one:bg=#FAF7F2,surface=#FFFFFF,text=#2B2118,text_muted=#6B5A48,primary=#8A3B12,'
                'accent=#2F6F6A,border=#D8CBB8')
        _, notes, _ = draft('dentist booking site', FIXTURES, Path(tmp, 'a.md'), Path(tmp, 'a.html'),
                            palette_specs=[bad_muted, good], today=datetime.date(2026, 11, 6))
        check('--palette failing contrast does not stop the command · is noted in the dropped list', any('bad-muted' in n for n in notes))
    mid = {'bg': '#FAF7F2', 'surface': '#FFFFFF', 'text': '#2B2118', 'text_muted': '#6B5A48', 'primary': '#B5462A',
           'secondary': '#E8B04B', 'accent': '#0E7C86', 'border': '#E6DDD3'}
    from brand_palette import palette_from_roles
    own, ref = (palette_from_roles('t', mid, '2026-11-06', shift)[0] for shift in (None, 8))
    check('colors from a reference → hue shifted, and notes state the real source, not "user sent"',
          ref['primary'] != own['primary'] and 'ต้นแบบ' in ref['notes_th'] and 'ผู้ใช้ส่ง' not in ref['notes_th']
          and 'ผู้ใช้ส่ง' in own['notes_th'])
    th = lib.thai_fonts
    check('font without Thai → Thai fallback appended · font with Thai → none added',
          css_stack('JetBrains Mono', th).endswith(f'"{THAI_FALLBACK}", monospace')
          and THAI_FALLBACK not in css_stack('Taviraj', th))
    check('generic fallback matches the font kind: sans → sans-serif · serif → serif · mono → monospace',
          css_stack('IBM Plex Sans Thai', th).endswith('sans-serif') and css_stack('Noto Serif Thai; Noto Serif', th).endswith(', serif')
          and css_stack('Taviraj', th).endswith(', serif') and css_stack('IBM Plex Mono', th).endswith('monospace'))
    check('a hue-shifted palette whose contrast drops → lightness adjusted until it passes, not dropped',
          shifted_copper_primary_ok())
    check('2 directions in the same tone because no palette can be swapped → a warning is required, no silent duplicate', no_silent_duplicate_tone_with_two_palettes())
    failed = [n for n, ok in checks if not ok]
    for name, ok in checks:
        print(('pass     ' if ok else 'FAIL     ') + name)
    print(f'self-test: {len(checks) - len(failed)}/{len(checks)} passed')
    return not failed


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('brief', nargs='?', help='brief in Thai or English')
    ap.add_argument('--out', default='docs/DESIGN.md')
    ap.add_argument('--html', help='default docs/design/<industry id>-design-directions.html')
    ap.add_argument('--industry', help='force an industry id when the search finds none or the wrong one')
    ap.add_argument('--data', default=str(DATA_DIR))
    ap.add_argument('--force', action='store_true', help='overwrite existing files')
    ap.add_argument('--extra-palettes', help='CSV of palettes from live search (output of brand_colors.py --palette)')
    ap.add_argument('--palette', action='append', metavar='NAME:COLORS',
                    help='colors from live search, repeatable · NAME:bg=#..,surface=#..,text=#..,text_muted=#..,primary=#..,'
                    'secondary=#..,accent=#..,border=#.. · or 8 colors in this order · or 1-7 brand colors')
    ap.add_argument('--reference-colors', nargs='?', type=int, const=8, metavar='DEGREES',
                    help='the 8-role --palette is the brand colors of someone else\'s reference, not the user\'s · shifts hue by the degrees (default 8) '
                    'and states the real source in DESIGN.md · 0 = no shift')
    ap.add_argument('--palettes', help='palette ids separated by ; selected and ordered as directions A B C (default all sets of the source in use) · '
                    'if no live colors are passed, the backup store in data/ is used with a warning')
    ap.add_argument('--voice', choices=['rounded', 'angular', 'modern', 'formal', 'classic', 'hand'],
                    help='font voice from the project foundation (ui-craft references/font-voice.md) · direction A gets a font pair of this voice')
    ap.add_argument('--self-test', action='store_true')
    args = ap.parse_args()
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    if args.self_test:
        sys.exit(0 if self_test() else 1)
    if not args.brief:
        ap.error('give a brief or --self-test')
    directions, rejected, paths = draft(args.brief, args.data, args.out, args.html, args.industry, args.force,
                                        palette_ids=split_values(args.palettes), extra_palettes=args.extra_palettes,
                                        palette_specs=args.palette, reference_shift=args.reference_colors,
                                        voice=args.voice)
    for label, d in zip(LABELS, directions):
        print(f'Direction {label}: {d["look"].get("id")} · palette {d["palette_id"]} · font {d["font_id"]}')
    if rejected:
        print(f'Dropped {len(rejected)} items (see the end of DESIGN.md)')
    print('Written: ' + ' · '.join(str(p) for p in paths))


if __name__ == '__main__':
    main()
