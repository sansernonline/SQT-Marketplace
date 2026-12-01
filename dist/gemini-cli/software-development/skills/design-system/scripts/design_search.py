#!/usr/bin/env python3
"""Search the design data (industry · palette · font · look · UX rule · chart · landing · stack) with Thai or English words

Hand-written BM25 · Thai words are segmented with a dictionary built from the keywords columns of every file (longest word first)
Thai characters not in the dictionary split into character pairs (bigrams) · the query is expanded with a Thai-English synonym table
Score or coverage too low → answers "no match", never guesses · Python stdlib only

  python design_search.py "ร้านทองออนไลน์" --domain industry
  python design_search.py "date picker" --domain ux -n 5 --json
  python design_search.py "ฟอร์ม" --domain stack --stack blazor
  python design_search.py --eval ../references/relevance-cases.json
  python design_search.py --self-test
"""
import argparse
import csv
import json
import math
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA_DIR = HERE.parent / 'data'
FIXTURES = HERE / 'fixtures'

# domain → (file, weight-2 columns, weight-1 columns, columns shown)
DOMAINS = {
    'industry': ('industries.csv', ['name_th', 'name_en', 'keywords_th', 'keywords_en'], ['personality'], ['name_th', 'name_en']),
    'palette': ('palettes.csv', ['name_th', 'keywords'], ['notes_th'], ['name_th', 'primary', 'accent']),
    'font': ('font-pairs.csv', ['heading', 'body', 'keywords'], ['thai_style', 'notes_th'], ['heading', 'body', 'thai_style']),
    'look': ('looks.csv', ['name_th', 'name_en', 'keywords'], ['depth', 'density'], ['name_th', 'name_en']),
    'ux': ('ux-rules.csv', ['keywords_th', 'keywords_en', 'category'], ['rule_th', 'platform'], ['category', 'rule_th']),
    'chart': ('charts.csv', ['keywords', 'data_shape', 'goal'], ['chart', 'thai_notes'], ['goal', 'chart']),
    'landing': ('landing.csv', ['goal_th', 'keywords'], ['sections', 'cta_th'], ['goal_th', 'sections']),
    'stack': (None, ['topic', 'keywords'], ['rule_th', 'do'], ['topic', 'rule_th']),
    # data from ui-ux-pro-max-skill (MIT · data/upstream/uipro/README.md) · English, so English queries work better
    'style': ('UPSTREAM/styles.csv', ['Style Category', 'Keywords', 'Aliases', 'Best For'], ['AI Prompt Keywords', 'Effects & Animation'],
              ['Style Category', 'Best For', 'Do Not Use For', 'Primary Colors', 'Effects & Animation', 'CSS/Technical Keywords']),
    'product': ('UPSTREAM/ui-reasoning.csv', ['UI_Category', 'Style_Priority'], ['Color_Mood', 'Typography_Mood', 'Recommended_Pattern'],
                ['UI_Category', 'Recommended_Pattern', 'Style_Priority', 'Color_Mood', 'Typography_Mood', 'Key_Effects', 'Anti_Patterns']),
    'motion': ('UPSTREAM/motion.csv', ['Category', 'Keywords', 'Intensity Tier'], ['Trigger'], ['Category', 'Intensity Tier', 'Duration', 'Easing']),
    'slide': ('UPSTREAM/slide-layouts.csv', ['layout_name', 'keywords', 'use_case'], ['recommended_for'],
              ['layout_name', 'use_case', 'content_zones', 'visual_weight', 'cta_placement']),
    'slide-strategy': ('UPSTREAM/slide-strategies.csv', ['strategy_name', 'keywords', 'goal'], ['audience', 'tone'],
                       ['strategy_name', 'slide_count', 'structure', 'goal']),
    'slide-copy': ('UPSTREAM/slide-copy.csv', ['formula_name', 'keywords', 'use_case'], ['emotion_trigger'],
                   ['formula_name', 'components', 'example_template']),
}
DOMAINS = {k: (v[0].replace('UPSTREAM/', 'upstream/uipro/') if v[0] else None, *v[1:]) for k, v in DOMAINS.items()}
KEYWORD_COLUMNS = {'keywords', 'keywords_th', 'keywords_en', 'name_th', 'topic', 'category', 'goal_th',
                   'data_shape', 'goal', 'thai_style'}

# Thai ↔ English synonym groups · words in one group expand each other (with a lower weight than the typed word)
SYNONYM_GROUPS = [
    'ร้านทอง|ทอง|ทองคำ|gold|jewelry|jewellery', 'เครื่องประดับ|jewelry|jewellery',
    'ร้านกาแฟ|คาเฟ่|กาแฟ|cafe|coffee', 'ร้านอาหาร|อาหาร|restaurant|food', 'เบเกอรี่|ขนม|bakery|dessert',
    'คลินิก|clinic', 'ทันตกรรม|ทำฟัน|ฟัน|dental|dentist', 'โรงพยาบาล|hospital', 'สุขภาพ|health|healthcare',
    'ร้านยา|ยา|pharmacy|drugstore', 'ความงาม|บิวตี้|beauty|cosmetics', 'สปา|นวด|spa|massage',
    'ฟิตเนส|ยิม|fitness|gym', 'สัตว์เลี้ยง|pet', 'ธนาคาร|bank|banking', 'การเงิน|finance|fintech',
    'ประกัน|insurance', 'สหกรณ์|cooperative', 'ราชการ|รัฐ|หน่วยงานรัฐ|government|public', 'อสังหา|คอนโด|บ้าน|property|realestate',
    'โรงแรม|ที่พัก|hotel|resort', 'ท่องเที่ยว|ทัวร์|travel|tour', 'การศึกษา|โรงเรียน|คอร์ส|เรียน|education|school|course',
    'เด็ก|kids|children', 'เกม|game|gaming', 'แฟชั่น|เสื้อผ้า|fashion|apparel', 'ดอกไม้|florist|flower',
    'ร้านค้าออนไลน์|อีคอมเมิร์ซ|ขายของออนไลน์|ecommerce|shop|store', 'ขาย|sell|shop', 'ซื้อ|buy|purchase',
    'ตะกร้า|cart', 'ชำระเงิน|จ่ายเงิน|checkout|payment', 'พร้อมเพย์|promptpay', 'จองคิว|จอง|นัดหมาย|booking|appointment',
    'ลงทะเบียน|สมัคร|register|signup', 'เข้าสู่ระบบ|ล็อกอิน|login|signin', 'มือถือ|โทรศัพท์|mobile|phone',
    'แอป|แอพ|app|application', 'เว็บ|เว็บไซต์|website|web|site', 'แดชบอร์ด|dashboard', 'แอดมิน|หลังบ้าน|admin|backoffice',
    'ฟอร์ม|form', 'ปุ่ม|button', 'วันที่|ปฏิทิน|date|calendar', 'พ.ศ.|พศ|buddhist', 'ที่อยู่|address', 'บัตรประชาชน|nationalid|idcard',
    'ตาราง|table', 'กราฟ|แผนภูมิ|chart|graph', 'แนวโน้ม|trend', 'สัดส่วน|proportion|share', 'เปรียบเทียบ|เทียบ|compare|comparison',
    'ยอดขาย|รายได้|sales|revenue', 'สี|พาเลต|color|colour|palette', 'ฟอนต์|ตัวอักษร|แบบอักษร|font|typeface|typography',
    'มีหัว|looped', 'ไม่มีหัว|loopless', 'มืด|ดาร์ก|dark', 'สว่าง|light', 'หรู|พรีเมียม|luxury|premium|upscale',
    'เรียบ|มินิมอล|minimal|clean|simple', 'ขี้เล่น|สนุก|playful|fun', 'ทางการ|formal|corporate', 'อบอุ่น|warm', 'นิตยสาร|magazine|editorial',
    'ผู้สูงอายุ|สูงวัย|คนแก่|elderly|senior', 'การเข้าถึง|accessibility|a11y', 'เคลื่อนไหว|อนิเมชัน|แอนิเมชัน|motion|animation',
    'กระจก|glass', 'หัตถกรรม|งานมือ|craft|handmade', 'ไทย|thai', 'ไลน์|line', 'ข้อผิดพลาด|error', 'ค้นหา|search',
    'แจ้งเตือน|notification|alert', 'โหลด|loading', 'ว่างเปล่า|empty', 'รูปภาพ|ภาพ|image|photo', 'ราคา|price|pricing',
    'สินค้า|product', 'รีวิว|review', 'ตัดบรรทัด|ตัดคำ|linebreak|wrap', 'ขนส่ง|จัดส่ง|delivery|shipping|logistics',
    'โรงงาน|การผลิต|factory|manufacturing', 'เกษตร|ฟาร์ม|agriculture|farm', 'กฎหมาย|ทนาย|law|legal|lawyer',
    'วัด|ศาสนา|temple|religion', 'กีฬา|sport|sports', 'ดนตรี|เพลง|music', 'ข่าว|news', 'รับสมัครงาน|หางาน|job|jobs|recruitment',
    'ประกาศ|announcement', 'บริจาค|donation|charity', 'อีเวนต์|งานอีเวนต์|event', 'รถ|รถยนต์|car|automotive',
    'สไลด์|นำเสนอ|เด็ค|slide|slides|presentation|deck|pitch', 'แบนเนอร์|banner|hero', 'นักลงทุน|investor|fundraising',
    'กล้า|bold', 'โปร่ง|spacious|airy', 'แน่น|dense|compact',
]
STOPWORDS = set('ที่ และ ของ ใน ให้ เป็น การ แบบ อยาก ได้ มี กับ สำหรับ หรือ ไม่ คือ จะ ก็ ทำ ด้วย แล้ว ซึ่ง โดย '
                'ความ ผ่าน อยากได้ ต้องการ หน่อย ช่วย the a an of for and or to in on with my our we i is are '
                'need needs want wants that this'.split())
# common Thai words put in the dictionary so the brief is split in the right places (not used for scoring)
COMMON_TH = ('เว็บ เว็บไซต์ แอป แอพ ร้าน ขาย ซื้อ ลูกค้า มือถือ ใช้ งาน หน้า ระบบ ออนไลน์ เก่า ใหม่ ปี อายุ คน '
             'โทน ภาษาไทย ไทย บริษัท องค์กร บริการ เมนู ข้อมูล จัดการ ผู้ใช้ วัยรุ่น ครอบครัว').split()

THAI_DEPENDENT = set(chr(c) for c in [0x0E31, *range(0x0E34, 0x0E3B), *range(0x0E47, 0x0E4F)])
THAI_LEADING = set('เแโใไ')
TOKEN_RE = re.compile(r'[฀-๿]+|[a-z0-9]+(?:[.\-][a-z0-9]+)*')
ABSTAIN_COVERAGE = 0.25
BIGRAM_WEIGHT = 0.4
SYNONYM_WEIGHT = 0.6


def read_csv(path):
    with open(path, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def normalize(text):
    """Lowercase · drop the dots in Thai abbreviations (พ.ศ. → พศ)"""
    return re.sub(r'(?<=[฀-๿])\.', '', (text or '').lower())


def split_values(value):
    return [v.strip() for v in re.split(r'[;|]', value or '') if v.strip()]


def stem(word):
    """Simple English plural stripping (contracts → contract · stories → story) so the query matches the data"""
    if word in ('news', 'series', 'ios', 'sms', 'kpis'):
        return word
    if len(word) > 4 and word.endswith('ies'):
        return word[:-3] + 'y'
    if len(word) > 3 and word.endswith('s') and not word.endswith(('ss', 'us', 'is')):
        return word[:-1]
    return word


class Tokenizer:
    """Segment Thai with the dictionary (longest word first) · Latin is split by letters and digits"""

    def __init__(self, words):
        self.words = {w for w in words if re.search(r'[฀-๿]', w) and len(w) > 1}
        self.max_len = max((len(w) for w in self.words), default=1)

    def is_boundary(self, run, i):
        if i == 0 or i == len(run):
            return True
        return run[i] not in THAI_DEPENDENT and run[i - 1] not in THAI_LEADING

    def longest_word(self, run, i, exclude=None):
        if not self.is_boundary(run, i):
            return None
        for size in range(min(self.max_len, len(run) - i), 1, -1):
            piece = run[i:i + size]
            if piece != exclude and piece in self.words and self.is_boundary(run, i + size):
                return piece
        return None

    def split_compound(self, word):
        """A compound made entirely of dictionary words → return the parts (ร้านทอง → ร้าน ทอง)"""
        parts, i = [], 0
        while i < len(word):
            piece = self.longest_word(word, i, exclude=word)
            if not piece:
                return []
            parts.append(piece)
            i += len(piece)
        return parts

    def thai(self, run):
        """Return [(token, is it a dictionary word)]"""
        out, unknown, i = [], '', 0

        def flush():
            nonlocal unknown
            chars = unknown.replace('ๆ', '').replace('ฯ', '')
            out.extend((chars[k:k + 2], False) for k in range(len(chars) - 1))
            unknown = ''

        while i < len(run):
            word = self.longest_word(run, i)
            if word:
                flush()
                out.append((word, True))
                out.extend((p, True) for p in self.split_compound(word))
                i += len(word)
            else:
                unknown += run[i]
                i += 1
        flush()
        return out

    def tokens(self, text):
        """Return [(token, is it a whole word)] · a Thai bigram is not a whole word"""
        out = []
        for m in TOKEN_RE.finditer(normalize(text)):
            tok = m.group()
            if re.match(r'[฀-๿]', tok):
                out.extend(self.thai(tok))
            else:
                parts = [stem(p) for p in re.split(r'[.\-]', tok)]
                out.extend((p, True) for p in parts if p)
                if len(parts) > 1:
                    out.append((''.join(parts), True))
        return [(t, whole) for t, whole in out if t not in STOPWORDS]


def synonym_map(tokenize_word):
    table = {}
    for group in SYNONYM_GROUPS:
        members = [tokenize_word(w) for w in group.split('|')]
        for m in members:
            table.setdefault(m, set()).update(x for x in members if x != m)
    return table


class Corpus:
    """Every file in the data folder · builds one shared Thai dictionary"""

    def __init__(self, data_dir=DATA_DIR):
        self.data_dir = Path(data_dir)
        self.tables = {}
        words = set(COMMON_TH)
        for group in SYNONYM_GROUPS:
            words.update(normalize(w) for w in group.split('|'))
        for path in sorted(self.data_dir.rglob('*.csv')):
            for row in read_csv(path):
                for col, value in row.items():
                    if col in KEYWORD_COLUMNS:
                        for v in split_values(value):
                            words.add(normalize(v))
                            words.update(normalize(v).split())
        self.tokenizer = Tokenizer(words)
        self.synonyms = synonym_map(lambda w: normalize(w).replace(' ', ''))
        self.indexes = {}

    def table(self, rel):
        if rel not in self.tables:
            path = self.data_dir / rel
            self.tables[rel] = read_csv(path) if path.exists() else []
        return self.tables[rel]

    def rows(self, domain, stack=None):
        return self.table(domain_file(domain, stack))

    def index(self, domain, stack=None):
        key = (domain, stack)
        if key not in self.indexes:
            self.indexes[key] = Index(self, domain, stack)
        return self.indexes[key]

    def search(self, domain, query, n=3, stack=None, min_coverage=None):
        return self.index(domain, stack).search(query, n, min_coverage)


def domain_file(domain, stack=None):
    if domain not in DOMAINS:
        raise SystemExit(f'Unknown domain "{domain}" · available: {", ".join(DOMAINS)}')
    if domain == 'stack':
        if not stack:
            raise SystemExit('domain stack needs --stack <name>, e.g. --stack blazor')
        return f'stacks/{stack}.csv'
    return DOMAINS[domain][0]


class Index:
    """BM25 (k1 1.5 · b 0.75) · rows with the same id (a palette has 2 modes) merge into one document"""
    K1, B = 1.5, 0.75

    def __init__(self, corpus, domain, stack=None):
        self.corpus = corpus
        _, strong, weak, self.show = DOMAINS[domain]
        rows = corpus.rows(domain, stack)
        if not rows and domain == 'stack':
            names = sorted(p.stem for p in (corpus.data_dir / 'stacks').glob('*.csv'))
            raise SystemExit(f'No stack file "{stack}" · available: {", ".join(names) or "(none yet)"}')
        self.docs = {}
        for n, row in enumerate(rows):
            if row.get('Status', '').strip().lower() == 'deprecated':  # styles the source has deprecated
                continue
            row.setdefault('id', row.get('Style ID') or row.get('No') or str(n + 1))
            doc = self.docs.setdefault(row['id'], {'rows': [], 'tf': {}})
            doc['rows'].append(row)
            for col in strong + weak:
                weight = 2 if col in strong else 1
                for tok, _ in corpus.tokenizer.tokens(row.get(col, '').replace(';', ' ')):
                    doc['tf'][tok] = doc['tf'].get(tok, 0) + weight
        for doc in self.docs.values():
            doc['len'] = sum(doc['tf'].values())
        self.avg_len = sum(d['len'] for d in self.docs.values()) / max(len(self.docs), 1)
        self.df = {}
        for doc in self.docs.values():
            for tok in doc['tf']:
                self.df[tok] = self.df.get(tok, 0) + 1

    def idf(self, tok):
        n, df = len(self.docs), self.df.get(tok, 0)
        return math.log(1 + (n - df + 0.5) / (df + 0.5)) if df else 0.0

    def query_terms(self, query):
        """Return [(concept, {token: weight})] · 1 concept = 1 typed word + its synonyms"""
        concepts = []
        for tok, whole in self.corpus.tokenizer.tokens(query):
            terms = {tok: 1.0 if whole else BIGRAM_WEIGHT}
            for syn in self.corpus.synonyms.get(tok, ()):
                for s, _ in self.corpus.tokenizer.tokens(syn):
                    terms.setdefault(s, SYNONYM_WEIGHT)
            if all(c != tok for c, _ in concepts):
                concepts.append((tok, terms))
        return concepts

    def score(self, doc, concepts):
        total, covered, possible = 0.0, 0.0, 0.0
        for tok, terms in concepts:
            best_idf = max(self.idf(t) for t in terms)
            if best_idf == 0:
                continue  # this word is nowhere in the data, so it does not count toward coverage
            concept_weight = best_idf * max(terms.values())
            possible += concept_weight
            hit = 0.0
            for t, w in terms.items():
                tf = doc['tf'].get(t, 0)
                if tf:
                    norm = tf * (self.K1 + 1) / (tf + self.K1 * (1 - self.B + self.B * doc['len'] / self.avg_len))
                    total += w * self.idf(t) * norm
                    hit = max(hit, w * self.idf(t))
            covered += min(hit, concept_weight)
        return total, (covered / possible if possible else 0.0)

    def search(self, query, n=3, min_coverage=None):
        """min_coverage below the default is allowed when the query is long and many results are wanted (the drafter finds UX rules from a whole paragraph of brief)"""
        floor = ABSTAIN_COVERAGE if min_coverage is None else min_coverage
        concepts = self.query_terms(query)
        results = []
        for doc_id, doc in self.docs.items():
            total, coverage = self.score(doc, concepts)
            if total > 0 and coverage >= floor:
                results.append({'id': doc_id, 'score': round(total, 3), 'coverage': round(coverage, 2),
                                'row': doc['rows'][0], 'rows': doc['rows']})
        results.sort(key=lambda r: (-r['score'], r['id']))
        return results[:n]


def has_thai(text):
    return bool(re.search(r'[฀-๿]', text))


PALETTE_BANNER = 'Backup palette store · color trends change fast, so search live with the superuser design-references first and use this store only when live search is not possible'


def print_results(domain, query, results, show):
    if domain == 'palette':
        print(PALETTE_BANNER)
    if not results:
        print(f'No match for "{query}" in {domain} · try other words (2–5 words, Thai or English) or another domain · do not invent a result')
        return
    for rank, r in enumerate(results, 1):
        detail = ' · '.join(r['row'].get(c, '') for c in show if r['row'].get(c))
        print(f'{rank}. {r["id"]}  (score {r["score"]} · coverage {int(r["coverage"] * 100)} %)  {detail}')


def run_eval(corpus, path):
    cases = json.loads(Path(path).read_text(encoding='utf-8'))['cases']
    groups, misses = {}, []
    for case in cases:
        ids = [r['id'] for r in corpus.search(case['domain'], case['query'], 3, case.get('stack'))]
        hit = any(e in ids for e in case['expect_ids'])
        lang = 'th' if has_thai(case['query']) else 'en'
        for key in (case['split'], f'{case["split"]}/{lang}'):
            g = groups.setdefault(key, [0, 0])
            g[0] += hit
            g[1] += 1
        if not hit:
            misses.append(f'  [{case["split"]}] {case["domain"]} "{case["query"]}" expected {case["expect_ids"]} got {ids or "none"}')
    for key in sorted(groups):
        ok, total = groups[key]
        print(f'{key:<18} {ok}/{total} = {ok / total * 100:.1f} %')
    if misses:
        print('Not in the top 3:')
        print('\n'.join(misses))
    holdout = groups.get('holdout', [0, 1])
    return holdout[0] / holdout[1]


def self_test():
    corpus = Corpus(FIXTURES)
    tok = corpus.tokenizer
    checks = []

    def check(name, ok):
        checks.append((name, ok))

    words = [t for t, _ in tok.tokens('ร้านกาแฟมินิมอล')]
    check('segments run-together Thai: ร้านกาแฟ + มินิมอล', 'ร้านกาแฟ' in words and 'มินิมอล' in words)
    check('a compound splits into parts: ร้านทอง → ทอง', 'ทอง' in [t for t, _ in tok.tokens('ร้านทอง')])
    check('does not cut mid-syllable (ท่องเที่ยว does not yield ทอง)', 'ทอง' not in [t for t, _ in tok.tokens('ท่องเที่ยว')])
    check('Latin with a hyphen: e-commerce → ecommerce', 'ecommerce' in [t for t, _ in tok.tokens('E-commerce')])

    def top(domain, q, stack=None):
        res = corpus.search(domain, q, 3, stack)
        return res[0]['id'] if res else None

    check('Thai query finds an industry', top('industry', 'เว็บขายทองรูปพรรณ ร้านเก่าในเยาวราช') == 'gold-shop')
    check('English query finds a Thai row through synonyms', top('industry', 'coffee shop website') == 'coffee-shop')
    check('อังกฤษ dentist → dental-clinic', top('industry', 'dentist booking site') == 'dental-clinic')
    check('Thai query finds the UX rule for พ.ศ.', top('ux', 'ช่องวันที่ปีพ.ศ.') == 'th-date-be')
    check('English query finds the UX rule for buttons', top('ux', 'touch target size for elderly') == 'touch-target')
    check('a 2-mode palette merges into 1 result', len([r for r in corpus.search('palette', 'gold', 5) if r['id'] == 'gold-ink']) == 1)
    check('stack blazor', top('stack', 'ฟอร์ม validation', 'blazor') == 'blazor-form')
    check('trend chart', top('chart', 'ยอดขายรายเดือน แนวโน้ม') == 'trend-line')
    check('no match → abstains (English nonsense)', corpus.search('industry', 'quantum zebra spaceship', 3) == [])
    check('no match → abstains (Thai nonsense)', corpus.search('industry', 'ภูเขาไฟระเบิดกลางทะเลสาบ', 3) == [])
    real = Corpus(DATA_DIR)  # the uipro source data is not in the fixtures · check against the real files

    def top_real(domain, q):
        res = real.search(domain, q, 3)
        return res[0]['id'] if res else None
    check('uipro style glass → glassmorphism', top_real('style', 'glass frosted blur') == 'glassmorphism')
    check('uipro style skips what the source deprecated', all(r['rows'][0].get('Status', '').lower() != 'deprecated'
                                               for r in real.search('style', 'minimal clean', 20)))
    check('uipro slide-strategy: Thai query through synonyms (สไลด์ขอทุน)', top_real('slide-strategy', 'สไลด์ขอทุนนักลงทุน') is not None)
    check('uipro motion scroll reveal', top_real('motion', 'scroll reveal') is not None)
    failed = [n for n, ok in checks if not ok]
    for name, ok in checks:
        print(('pass     ' if ok else 'FAIL     ') + name)
    print(f'self-test: {len(checks) - len(failed)}/{len(checks)} passed')
    return not failed


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('query', nargs='?')
    ap.add_argument('--domain', default='industry', choices=list(DOMAINS))
    ap.add_argument('--stack')
    ap.add_argument('-n', type=int, default=3)
    ap.add_argument('--json', action='store_true')
    ap.add_argument('--data', default=str(DATA_DIR), help='data folder (default ../data)')
    ap.add_argument('--eval', metavar='CASES_JSON')
    ap.add_argument('--self-test', action='store_true')
    args = ap.parse_args()
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    if args.self_test:
        sys.exit(0 if self_test() else 1)
    corpus = Corpus(args.data)
    if args.eval:
        run_eval(corpus, args.eval)
        return
    if not args.query:
        ap.error('give a query, or --eval, or --self-test')
    results = corpus.search(args.domain, args.query, args.n, args.stack)
    if args.json:
        print(json.dumps([{k: r[k] for k in ('id', 'score', 'coverage', 'rows')} for r in results],
                         ensure_ascii=False, indent=2))
    else:
        print_results(args.domain, args.query, results, DOMAINS[args.domain][3])


if __name__ == '__main__':
    main()
