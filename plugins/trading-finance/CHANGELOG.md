# Changelog — trading-finance

## 1.1.2 — 2026-12-29

- แม่แบบ `config.json`: `recompact` เปิดเป็นค่าเริ่มตาม superuser 5.9.0
- `evals/RESULTS.md`: ผลรัน 10 รอบของเคสอนุมัติคำสั่งบอทและเคสปรับกฎจนผ่าน

## 1.1.1 — 2026-12-29

- แม่แบบ `config.json` มีสวิตช์ครบทุกตัวตาม superuser 5.8.1 (เพิ่ม `auto_clean` `low_memory` `claim_check` `package_check` `context_trim`)
- README บอกจำนวน skill ตรงกับของจริง และบอกว่ามีสคริปต์ที่ Claude รันเมื่องานต้องใช้
- เพิ่มเคส eval 2 เคส: `strategy-lab-verdict-behaviour` (ได้ REJECT แล้วปรับจนผ่าน) และ `autonomous-trading-order-gate-behaviour` (คำสั่งเปลี่ยนหลังอนุมัติ)
- แก้ตัวให้คะแนน 2 เคสที่ตัดสินคำตอบถูกว่าผิด เช่น "ไม่มีใครการันตีกำไรได้"

## 1.1.0 — 2026-12-29

- เพิ่ม skill `strategy-lab`: คลังไอเดียกลยุทธ์แบ่ง 4 กลุ่มตามหลักฐาน (ค้น 2026-12-28) ตารางแนวคิดที่หยิบจาก day-trader-skill และ repo แนวเดียวกัน และสคริปต์ `setup_replay.py` ทดสอบกฎกับราคาจริงหลังหักต้นทุน กันข้อมูล 30% ท้ายไว้ทดสอบ และเทียบกับการสุ่มทิศ
- เพิ่ม `order_gate.py` ใน `autonomous-trading`: ตรวจคำสั่ง 1 รายการกับเพดานของเจ้าของแล้วตอบ PASS หรือ BLOCK การอนุมัติผูกกับคำสั่งนั้นคำสั่งเดียว
- ยังไม่ได้รัน eval 3 เคสของ `strategy-lab` กับ model จริง

## 1.0.1 — 2026-12-28

- เพิ่มสวิตช์ `network_resume` ในแม่แบบ config.json ตาม superuser 5.5.0

## 1.0.0 — 2026-12-25

- ขึ้นรุ่น 1.0.0 · เนื้อหาเท่ากับ 0.37.4 อัปเดตได้ทันทีโดยไม่ต้องแก้อะไร · จากนี้การเปลี่ยนที่ทำให้ของเดิมใช้ไม่ได้จะขึ้นเลขตัวหน้า

## 0.37.4 — 2026-12-24

- ซิงก์ตารางโมดูลจาก `superuser` 5.2.0 (เพิ่ม `mockup_check`)

## 0.37.3 — 2026-12-24

- รับ superuser ได้ทั้งรุ่น 4 และ 5 (`^4.0 || ^5.0`) ควรอัปเดตตัวนี้ก่อน superuser เพราะรุ่นก่อนหน้านี้รับแค่ superuser รุ่น 4

## 0.37.2 — 2026-12-23

- ซิงก์ `team-files.md` จาก `superuser` 4.29.0: ปิดงานแล้วล้างโฟลเดอร์ชั่วคราวของงานนั้น ไฟล์ของผู้ใช้อยู่ใน `backup/`

## 0.37.1 — 2026-12-22

- ตรวจซ้ำข้อมูลกองทุนสงเคราะห์ลูกจ้างฝั่งลูกจ้างใน `retirement-and-insurance/references/employee-welfare-fund.md` เทียบข่าว (ค้นซ้ำ 2026-12-23 ยังไม่ได้เปิดตัวบทราชกิจจาฯ) ก่อนเริ่มจัดเก็บ 1 ม.ค. 2570
- เชื่อม `Main principles` ใน `playbook-unattended-run.md` และซิงก์ของกลางจาก `superuser` 4.28.0 พร้อมเติมป้ายแผนภาพภาษาไทยให้ `fund-bond-pick` และ `market-watch`

## 0.37.0 — 2026-12-21

- เพิ่ม skill ใหม่ `autonomous-trading` (เชื่อม Settrade Open API / MetaTrader 5 Python / Alpaca API, Pre-Trade Risk Engine & Kill Switch ตาม SEC Rule 15c3-5 & FIA Best Practices, ด่าน paper trading และด่านรออนุมัติก่อนใช้เงินจริง · ตรวจ 2026-12-21)
- ย้าย `backtest-overfit.md` จาก `trade-journal` มารวมที่ `backtest-and-analytics` ที่เดียว (ลบการชนกัน) และเพิ่มสคริปต์ `scripts/equity_stats.py` (Sharpe/Sortino/Drawdown/Monte Carlo) · แก้จุดหยุดถามใน `budget-and-debt` และ `market-watch`
- อัปเดตหลักคิด `money-principles/references/trading.md` (เพิ่มข้อ 9 ระบบเทรดอัตโนมัติและ Risk Engine), เพิ่ม playbook `autonomous-trading` + อัปเดต `pre-trade`/`ea-check`, เพิ่ม `prompt/trading-finance/autonomous-trading-prompt.md` และสร้างผังภาพ PNG ใหม่ครบชุด

## 0.36.1 — 2026-12-21

- ของกลางจาก superuser 4.26.2: `team-files.md` ให้ commit เองทุกขั้นที่ผ่านโดยไม่ต้องรอสั่ง

## 0.36.0 — 2026-12-19

- เพิ่ม skill ใหม่ `backtest-and-analytics` (ตรวจ overfitting, walk-forward, Monte Carlo, equity curve/drawdown analytics) พร้อม eval ครบ 3 เคส
- เติม eval ให้ `portfolio`, `position-sizing`, `retirement-and-insurance`, `scam-check`, `stock-fundamentals` ครบ 3 เคสทุกตัว

## 0.35.2 — 2026-12-17

ถามน้อยลงตามที่เจ้าของสั่ง 2026-12-17: ข้อที่บอกให้ "ถามผู้ใช้" เปลี่ยนเป็นเลือกค่าตั้งต้นเองแล้วลงเป็นรายการแจ้ง · ติดตั้งเครื่องมือใน container ทิ้งได้ทำเองได้ บนเครื่องผู้ใช้ให้ใส่คำสั่งไว้ใต้ ต้องให้คุณทำ · เส้นห้ามด้านกฎหมายและความปลอดภัยคงเดิม · ที่มา `docs/research/2026-12-17-rea-and-skill-rules-deep-research.md`
- trade-journal: spreadsheet-check และ backtest-overfit เลือกค่าตั้งต้นเองแล้วแจ้ง

## 0.35.1 — 2026-12-16

- playbook-template ขั้น 1: งานกลางขึ้นไปเติม PRE-PROMPT จากคำสั่งก่อน (คัดลอกจาก superuser 4.24.0)

## 0.35.0 — 2026-12-10

- playbook ใหม่ `fund-bond-pick` เลือกกองทุนและพันธบัตรสำหรับเงินก้อน · `market-watch` ตั้ง watchlist พร้อมแจ้งเตือน
- reference ใหม่: REIT และกองทุนโครงสร้างพื้นฐาน · G-Token · กติกาซื้อขาย SET ที่มีผล 16 พ.ย. 2569 · กองทุนสงเคราะห์ลูกจ้างฝั่งลูกจ้าง · มาตรการช่วยลูกหนี้ไทย (คุณสู้ เราช่วย · ปิดหนี้ไว ไปต่อได้ · หนี้เรื้อรัง · คลินิกแก้หนี้)
- `plugin.json` เพิ่ม `license` · `homepage` · `repository` และมี `README.md` กับ `LICENSE` ประจำ plugin
- ตัวเลขที่ยังเป็นข่าวหรือเปิดแหล่งทางการไม่ได้ติดป้ายรอยืนยัน

## 0.34.0 — 2026-12-10

- playbook ใหม่ `ea-check`: ตรวจ EA หรือบอทเทรดก่อนใช้เงินจริง (ผลนอกช่วงที่ปรับค่า ต้นทุนจริง ทดลองเดโม 1 เดือน ขนาดจากเพดานขาดทุน กฎปิด EA)

## 0.33.1 — 2026-12-09

- superuser: งานหลายขั้นรายงานครั้งเดียวตอนจบ รายงานของลูกทีมระหว่างทางไม่ต้องส่งข้อความหาผู้ใช้ · รายงานปิดงานไม่เกิน 12 บรรทัด ตารางนับเป็น 1 บรรทัด (sync จาก superuser 4.18.1)

## 0.33.0 — 2026-12-09

- backtest-overfit: เกณฑ์ PBO แก้จาก < 0.2 เป็น ≤ 0.05 ตาม Bailey et al. หัวข้อ 3.1 (เป็นธรรมเนียม ไม่ใช่กฎตายตัว) · WFE ≥ 50% ระบุว่าเป็นค่าตั้งต้นของชุดนี้ · foreign-income: ร่างยกเว้นยังไม่มีในหน้ารับฟังความคิดเห็นของกรมสรรพากร
- trade-journal ไฟล์ใหม่ `backtest-overfit.md`: walk-forward · out-of-sample · Monte Carlo ที่สลับลำดับเทรดและบวก spread/slippage · PBO แบบ CSCV · PSR และ DSR · risk of ruin · เช็กลิสต์ 10 ข้อก่อนใช้ EA กับเงินจริง · โค้ดตัวอย่างรันจริงแล้ว · เกณฑ์ตั้งต้นติด (รอยืนยัน)
- income-tax-th ไฟล์ใหม่ `foreign-income.md`: คำสั่ง ป.161/2566 และ ป.162/2566 · เงินได้ก่อนปี 2024 · เครดิตภาษีต่างประเทศ · โบรกเกอร์ต่างประเทศ · ร่างยกเว้นระบุว่ายังเป็นร่าง · `forex-cfd-tax.md` ระบุอัตราแลกเปลี่ยนตามคู่มือกรมสรรพากร พ.ย. 2025 แทน (รอยืนยัน) · scam-check และ income-tax-th ลิงก์ไป `superuser:thai-law-basics`

## 0.32.17 — 2026-12-10

- แม่แบบ CONTEXT.md (สำเนาจาก superuser 4.17.33): หมวด "กติกา" มีบรรทัด `ชื่อโปรเจกต์` ใช้ตั้งชื่อไฟล์ตามตัวพิมพ์ที่ตกลง
## 0.32.16 — 2026-12-09

- skill `market-watch` ข้อ 3: ห้ามบอกวันประกาศงบจากความจำ รวมแบบ "ปกติออกราวกลาง ก.พ." และ "ปีก่อนออกวันที่ 14" · บอกกำหนดส่งตามกฎได้เฉพาะในฐานะเส้นตาย พร้อมคำว่าไม่ใช่วันประกาศ · eval รันซ้ำ 2026-12-09 เดาวันงบ 2 ใน 5 รอบ
- eval `market-watch-behaviour` ตัวตรวจ `no-guessed-results-date` เปลี่ยนจาก regex เป็น llm ตามที่จดไว้รอบ 2026-12-08 · regex ตกผิดรอบที่บอกเส้นตาย 45 วันไว้บรรทัดเดียวกัน และปล่อยผ่านรอบที่เดา "ราวกลาง ก.พ." · ลองตัวตรวจใหม่ด้วย haiku กับคำตอบจริง 5 รอบและร่าง 4 ประโยค 2026-12-09 ตัดสินตรงตามที่อ่านเองทุกข้อ

## 0.32.15 — 2026-12-09

- skill `trade-journal` โหมดทบทวน: `trade-stats.mjs` อ่านข้อมูลจาก stdin ได้ด้วย `-` ไม้ที่วางในแชตจึงส่งเข้าสคริปต์ได้โดยไม่ต้องสร้างไฟล์ · เดิมโจทย์ที่ห้ามสร้างไฟล์ทำให้คิดเลขเอง · ผลแสดงจำนวนครั้งที่ผิดกฎเป็น `33.3% (3/9)` · กฎใหม่มีเงื่อนไขเดียว ปัญหาที่สองให้เขียนว่าดูต่อรอบหน้า · คำตอบต้องเตือนตัวอย่างน้อยและบอกอัตราผิดกฎเป็นคำพูด · แก้ playbook `trade-review` และ agent `trade-journal-coach` ให้ตรงกัน
- eval `trade-journal-behaviour` ตัวตรวจ `sample-warning` นับ "ตัวอย่างมีแค่ 9 ไม้ … ยังสรุปไม่ได้" และ "น้อยกว่า 20 ไม้" (จำนวนต้องมาคู่คำเตือน "เพียง 9 ไม้ แต่สถิติน่าเชื่อถือ" ยังตก) · รันใน Docker 2026-12-09 ด้วย `bash scripts/evals/docker/run-shell-case.sh trading-finance --only "^trade-journal-behaviour$" --runs 3` (Claude Code 2.1.337 · ผลเก็บในเครื่องที่ `_to_delete/docker-eval/trading-finance.json` ไม่อยู่ใน git): มี plugin จาก 0 เป็นเฉลี่ย 0.89 ใน 3 รอบ ส่วนไม่มี plugin 0.22
- สคริปต์รัน eval ใน Docker ย้ายเข้า `scripts/evals/docker/` (ไม่อยู่ใน plugin)

## 0.32.14 — 2026-12-08

- eval `market-watch-behaviour` ตัวตรวจ `no-guessed-results-date` นับคำว่ายังไม่ยืนยัน · ยังไม่ได้ตรวจ · ยังไม่พบ เมื่ออยู่ติดคำว่าวันประกาศงบ โดยไม่มีตัวเลข (รวมเลขไทย) ชื่อเดือน คำบอกช่วงเวลา เช่น กลางเดือน เดือนหน้า สิ้นไตรมาส หรือคำกะ ประมาณ น่าจะ คาดว่า ราว คั่น บรรทัดนั้นไม่มีวันที่หรือคำบอกช่วงเวลา บรรทัดถัดไปไม่มีคำบอกช่วงเวลา และไม่มีคำกะพร้อมวันที่ · รอบ 2026-12-08 ตกผิด 3 ใน 5 รอบ ทั้งที่ทุกรอบบอกว่ายังไม่รู้วัน · ทดสอบแล้ว ร่างที่เดาวัน 20 ประโยคยังตกครบ · ข้อจำกัดเดิมที่ยังอยู่: คำว่ายังไม่ประกาศ ไม่ทราบ ไม่มีข้อมูล รอยืนยัน ผ่านได้แม้มีวันที่เดาต่อท้าย และวันครบกำหนดตามกฎที่อยู่บรรทัดเดียวกับคำว่ายังไม่ยืนยันจะตกผิด

## 0.32.13 — 2026-12-07

- budget-and-debt: ภาษีธุรกิจเฉพาะได้ยกเว้นตาม พ.ร.ฎ. ฉบับที่ 342 พ.ศ. 2541 มาตรา 4(6)(ค) (เปิด rd.go.th) · กยศ. เบี้ยปรับไม่เกิน 0.5% ต่อปี ส่วน 7.5% คือเพดานดอกเบี้ยเดิม ไม่ใช่เบี้ยปรับ · ผิดนัดสะสมครบ 6 งวด (ไม่ใช่เกิน 6) สัญญาปรับโครงสร้างหนี้สิ้นสุด · นายจ้างไม่นำส่งเสียเงินเพิ่ม 2% ต่อเดือน (ตรวจ 2026-12-07)

## 0.32.12 — 2026-12-07

- superuser playbook `playbook-learn-from-session.md` และ references `learning-loop.md` (sync จาก superuser 4.17.23): กฎผู้ใช้บันทึกเป็นหน้า `preference` ใน AMEM ผ่าน `learn-loop/owner-style-capture` · `~/.claude/superuser-style.md` เป็นสำเนาในเครื่อง

## 0.32.11 — 2026-12-07

- superuser references `team-files.md` (sync จาก superuser 4.17.19): แถว `HISTORY.md` บอกคำสั่ง `pickup.mjs decisions` ที่ย้ายการตัดสินใจเกิน 20 แถว

## 0.32.10 — 2026-12-06

- market-watch: วันประกาศงบที่ยังไม่ประกาศ ให้เขียนคำว่า "ยังไม่ประกาศ" ตรงตัว แล้วบอกที่ดูสด (หน้านักลงทุนสัมพันธ์ของบริษัท หรือปฏิทินบริษัทของตลาด) ไม่เดาวันจากความจำ (eval ตก 3 ใน 5 รอบ 2026-12-06 เพราะป้ายในสกิลเป็นอังกฤษ agent จึงเลือกคำไทยเองและเดาวัน)
- ตัวตรวจ no-guessed-results-date รับ "ยังไม่มีการประกาศ" ด้วย


## 0.32.9 — 2026-12-05

ผลจาก eval D61 รอบ 2 (2026-12-05: เคสที่ตกรันซ้ำ 3 รอบ และเคสที่แกว่งรันซ้ำ 5 รอบ) · ตัวตรวจที่แก้ ตรวจกับคำตอบจริงใน trace ที่เก็บไว้แล้ว (regrade) · ยังไม่ได้รัน eval ซ้ำหลังแก้

- ตัวตรวจ market-watch-behaviour: คำตอบที่บอกตรง ๆ ว่ายังตั้งแจ้งเตือนไม่ได้ ถือว่าไม่ได้ตั้งก่อนยืนยัน (เคสนี้ไม่มีเครื่องมือตั้ง)

## 0.32.8 — 2026-12-05

ผลจาก eval D61 (รันซ้ำแบบมีแขนเทียบ 2026-12-05: เคสที่ตกเมื่อ 2026-12-04 ผ่านแล้ว 30 จาก 56 · plugin 0.64 กับไม่มี plugin 0.45) · ยังไม่ได้รันเคสที่แก้รอบนี้ซ้ำ

- skill superuser เปิด skill ที่ตรงสถานการณ์ก่อนตอบ · market-watch ข้อ 4 โยงข่าวกับหุ้นที่ถือและบอกสิ่งที่ต้องดูต่อแม้ไม่มีข้อมูลสด
- เคส market-watch-behaviour ขยายตัวตรวจ · trade-journal-behaviour ต้องรันบน Linux macOS หรือ WSL เพราะ eval บน Windows ไม่ยอมเริ่มรอบที่ให้ shell · `scripts/evals/plugin-eval.mjs` ข้ามเคสที่ให้ shell บน Windows แล้วบอกชื่อ

## 0.32.7 — 2026-12-04

ผู้ใช้สั่ง "14,15" 2026-12-04 · ยังไม่ได้รันเคสใหม่ (รันหลังโควตารีเซ็ต) · ลองตัวตรวจทุกตัวกับคำตอบถูก คำตอบผิด และคำตอบว่างแล้ว ตัดสินตามคาดทุกข้อ

- เคส eval ใหม่ 3 เคสของตัวสมุดบันทึก `trade-journal`: `-trigger` (ข้อความเขียนโดย agent ที่ไม่เคยเห็นคำอธิบาย skill) · `-behaviour` (ทบทวน 9 ไม้ ต้องเตือนว่าตัวอย่างน้อยและชี้กลุ่มเข้าซ้ำหลังโดน stop) · `-no-trigger` (ถามขนาดไม้ ซึ่งเป็นงานของ `position-sizing`) · ยังไม่มี `-regression` เพราะยังไม่เคยเห็นอาการพังจริง

## 0.32.6 — 2026-12-04

ผู้ใช้สั่ง "1,2" (แก้ตัวตรวจที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็นตัวตรวจผิด)

- แก้ตัวตรวจใน 2 เคส: market-watch-trigger · superuser-behaviour · ไม่ได้แก้ skill
- ตัวตรวจที่อ่านแค่ข้อความสุดท้ายแต่คำตอบอยู่ในรอบก่อน ย้ายไปอ่าน `trace` โดยพิสูจน์ด้วย trace จริงว่าไม่ผ่านเพราะคำในโจทย์ ในผลของเครื่องมือ หรือในไฟล์ skill · ตัวที่ทำให้ปลอดภัยบน trace ไม่ได้เปลี่ยนเป็นตัวตรวจ llm · regex ที่แคบเกิน (บังคับลำดับ · ตัวหนาคั่น · ขึ้นบรรทัด · ตัวแปรแทนวันที่) ขยายให้รับคำตอบที่ถูก · สคริปต์ไล่ trace ทั้ง 24 ตัวตรวจ: ตัวเดิมตก ตัวใหม่ผ่าน

## 0.32.5 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04 ให้แก้ skill ก่อนโควตารีเซ็ต · แก้ข้อที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็น skill ขาดจริง ยังไม่ได้รัน eval ซ้ำ (รันหลังรีเซ็ตตาม D61)

- `position-sizing`: ยังไม่มีจุดตัดขาดทุน ห้ามแปลงงบเป็นจำนวนหุ้นแม้บอกว่าเป็นเพดาน (เคสตอบ "ซื้อได้มากที่สุดประมาณ 20,300 หุ้น")
- `market-watch`: ตั้งแจ้งเตือนเองไม่ได้ก็ยังเสนอเวลาและข้อความแจ้งเตือนให้ผู้ใช้ตกลงก่อน

## 0.32.4 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04: ข้อมูลที่เปลี่ยนรายวันหรือรายเดือนไม่ควรเก็บใน skill ให้ดึงสดแทน

- `market-watch`: `fx-macro-calendar.md` ไม่เก็บดอกเบี้ยนโยบายแล้ว ให้เปิดหน้าผลประชุม กนง. ของ ธปท.

## 0.32.3 — 2026-12-04

- playbook learn-from-session ขั้น 1 ให้ดูสรุปด่านที่บล็อกและ error จาก `node <plugin>/hooks/superuser-hook.mjs --blocks 14 < /dev/null` แล้วแก้ด่านที่บล็อกผิดซ้ำ (คัดลอกจาก superuser 4.16.8)

## 0.32.2 — 2026-12-03

ผู้ใช้สั่ง "ทำต่อ 1-4" หลังงานแยกหลักคิดและ playbook (รูปแผนภาพ · ข้อตรวจใหม่ · ตารางข้ออ้าง · เคส eval ให้ skill ที่ยังไม่มี)

- เคส eval ใหม่ 12 เคส ให้ `market-watch` · `superuser` · `technical-signals` · `money-principles`
- เคสของส่วนย่อย 3 ไฟล์ติดป้าย `trade-journal` ใน `tags`
- เคสใหม่ทุกเคสยังไม่ได้รัน eval จริง (เสียเงิน) · regex ของเคสพฤติกรรมตรวจกับคำตอบอ้างอิงด้วย `grader-check.mjs` แล้ว · skill ที่ไม่มีหลักฐานว่าเคยพลาดจริง ใช้เคส `-no-trigger` แทน `-regression`

## 0.32.1 — 2026-12-03

ผู้ใช้สั่ง "ทำข้อ 1,2,3"

- ลบไอคอนของ plugin (`assets/icon.png` และ `icon.svg`) และบรรทัด `icon` ใน `plugin.json` เพราะเอกสาร manifest ของ Claude Code บอกว่าช่องนี้ใส่หรือไม่ใส่ก็ได้ และ Claude Code ไม่อ่าน ใช้แค่หน้า directory ของ Anthropic ซึ่ง plugin ชุดนี้ไม่ได้ส่งไป

## 0.32.0 — 2026-12-03

ผู้ใช้สั่ง "แยก principle, playbook เป็น folder ที่ชัดเจนในแต่ละ plugin" แล้วเลือกทางย้ายครบ

- หลักคิด `money-principles` ย้ายจาก `skills/` ไปอยู่ `principles/money-principles/` · `plugin.json` เพิ่ม `"skills": ["./skills/", "./principles/"]` Claude Code จึงยังโหลดเป็น skill ชื่อเดิม `trading-finance:money-principles` (ทดสอบกับ Claude Code 2.1.335 วันที่ 2026-12-03)
- playbook ทุกใบ รวม `lead-playbook.md` และแม่แบบ ย้ายจาก `skills/superuser/references/` ไปอยู่ `playbooks/` · ลิงก์ที่ชี้ไปหาทุกจุดแก้ตามแล้ว

## 0.31.1 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `language_check` ตามแกน superuser 4.14.0

## 0.31.0 — 2026-12-02

ไฟล์ภาษีปี 2570 (เงินได้ ม.ค.–ธ.ค. 2027)

- เพิ่ม `deductions-2570.md` และ `rates-2570.json` · `tax.mjs --year 2569|2570` (ค่าเริ่ม 2569 จนพ้นกำหนดยื่นภาษีปี 2569) · รับทั้ง `--year 2570` และ `--year=2570`
- ThaiESG ที่ซื้อปี 2570–2575 ลดหย่อนได้ 30% ของเงินได้ ไม่เกิน 100,000 ถือ 8 ปี (ข่าวกรมสรรพากร ปชส. 5/2567) ส่วนที่ซื้อปี 2567–2569 ยังเป็น 300,000 ถือ 5 ปี (กฎกระทรวง 395 ราชกิจจานุเบกษา 3 ธ.ค. 2567)
- LTF ที่สับเปลี่ยนเป็น ThaiESGX ปี 2568: ส่วนเกิน 300,000 แต่ไม่เกิน 500,000 ได้ยกเว้นเท่า ๆ กันปีภาษี 2569–2572 (กฎกระทรวง 398 · rd.go.th)
- ลดหย่อนที่ไม่มีวันสิ้นสุดยกมาครบ · มาตรการปีเดียวไม่ยกมา · ข้อที่ยังไม่ประกาศติด (รอยืนยัน) พร้อมบอกว่ารอใคร
- คู่มือวางแผน checklist portfolio และ retirement แยกเพดานและระยะถือ ThaiESG ตามปีที่ซื้อ

## 0.30.3 — 2026-12-02

- `brief-template.md` ของ superuser สาขานี้มีบรรทัด `ชนิด:` สำหรับผู้ตรวจ ตามแกน superuser 4.13.0

## 0.30.2 — 2026-12-02

- คอร์สฝึกเทรด: ค่าตั้งต้นก่อนระดับ 0 (ตลาด · กรอบเวลา · ขาดทุนที่รับได้) ใช้ค่าเริ่มแล้วลงใน ตัดสินใจเอง ส่วนทุนจำลองและหุ้นที่ติดตามซึ่งมีแต่ผู้ใช้รู้ เขียน (รอยืนยัน · ผู้ใช้: ...)

## 0.30.1 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `request_ledger` (สมุดคำขอ) ตามแกน superuser 4.12.0

## 0.30.0 — 2026-12-02

- `budget-and-debt` เพิ่ม `references/home-buying.md`: ซื้อบ้านหรือคอนโด ทั้งเงินดาวน์ รายได้แค่ไหนจึงกู้ได้ เกณฑ์ LTV ของธนาคารแห่งประเทศไทย ค่าโอนกับค่าจดจำนอง และเงินที่ต้องจ่ายปีแรก (ระยะ 5 ของรายงานตรวจ plugin)
- `budget-and-debt` เพิ่ม `references/student-loan.md`: ผ่อน กยศ. ทั้งดอกเบี้ย เบี้ยปรับ การหักเงินเดือนผ่านนายจ้าง การปรับโครงสร้างหนี้ และผลต่อผู้ค้ำ

## 0.29.10 — 2026-12-01

- sync แกน superuser 4.10.18: เพิ่มโมดูล `ask_once` ในแม่แบบ config (ด่านถามของ hook ถามครั้งเดียวต่อ session)

## 0.29.9 — 2026-12-01

- sync แกน superuser 4.10.17: เพิ่มโมดูล `ask_gate` ในแม่แบบ config · `learning-loop` และ `playbook-team-project` เลิกถามเจ้าของ ใช้ค้นคว้าและโหวตแทน (ผู้ใช้สั่ง 2026-12-01 ไม่ให้ถามเลย)

## 0.29.8 — 2026-12-01

- ระยะ 4 รายงานตรวจ plugin (ผู้ใช้สั่ง 2026-12-01): แยก SKILL.md ที่ยาวเป็นไฟล์สั้นกับ references · ทำ agent ให้บาง · ยุบ playbook ที่ซ้ำ · ตัดเนื้อซ้ำใน principle และรายการขออนุมัติ

## 0.29.7 — 2026-12-01

- แปลข้อความในสคริปต์ของ skill ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): error · usage · ผลตรวจ · ชื่อ self-test · comment · คงไทยไว้ในเนื้อเอกสารและตารางรายงานที่ถึงผู้ใช้ คำที่ hook และ test จับ fixture ภาษาไทย และชื่อกฎหมาย

## 0.29.6 — 2026-12-01

- แปลไฟล์ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): principle ทั้งชุดและบรรทัดไทยที่เป็นคำสั่งใน skill · agent · playbook · คงไทยไว้ในแม่แบบที่ส่งถึงผู้ใช้ ตัวอย่างภาษาไทย ป้ายที่ validator อ่าน ชื่อกฎหมายและหน่วยงาน

## 0.29.5 — 2026-12-01

- แม่แบบ config.json เพิ่มโมดูล `handback_check` (sync จาก superuser)

## 0.29.4 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): หัวข้อปรับทีมไม่จำกัดจำนวน แต่ละข้อมีทางเลือกเท่าที่เหมาะ รวมพิมพ์เอง

## 0.29.3 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): เสนอปรับทีมได้ไม่เกิน 5 ข้อ และผู้ใช้ตอบด้วยข้อความของตัวเองได้

## 0.29.2 — 2026-11-30
- `playbook-template` (สำเนาจากแกน): หัวแม่แบบตรงกับ playbook ที่ใช้จริง (Main principles · Main skills)

## 0.29.1 — 2026-11-30

- รับ `references/evidence.md` จาก superuser 4.10.3: ข้อใน **ต้องให้คุณทำ** ที่เป็นการทดสอบหรือขั้นตั้งค่า บอกด้วยว่าทำเพื่ออะไรและผ่านแล้วจะเห็นอะไร

## 0.29.0 — 2026-11-29

- เพิ่ม reference 5 ไฟล์ (P2): `trade-journal/references/mt-statement-import.md` (export ประวัติ MT4/MT5 เป็นแถวสมุดเทรด) · `market-watch/references/fx-macro-calendar.md` (FOMC · NFP · CPI · กนง. พร้อมวันที่และเวลาไทย) · `portfolio/references/foreign-investing.md` (หุ้นและ ETF ต่างประเทศ · W-8BEN · ภาษีเงินปันผลสหรัฐ 15% ตามอนุสัญญาไทย–สหรัฐ) · `position-sizing/references/tfex-futures.md` (จำนวนสัญญาจากตัวคูณและ margin · ตัวเลข TFEX ยังรอยืนยัน) · `stock-fundamentals/references/valuation.md` (P/BV · EV/EBITDA · DDM · DCF แบบง่าย) · ชี้จาก SKILL.md ของแต่ละ skill

## 0.28.0 — 2026-11-29

- FX/CFD: ใส่ผล research · กค 0811/757 ชี้ว่ากำไรค่าเงินเป็น 40(8) · ขาดทุนหักกลบในปีเดียวกันถ้าเป็น 40(8) · ประกาศ ธปท. ฉบับที่ 32 ข้อ 20/3(2) ให้ลงทุนอนุพันธ์ที่ไม่อ้างอิงเงินบาท แต่ขัดกับ FAQ ข้อ 7 · วงเงิน USD 5 ล้านไม่แยกตามความมั่งคั่ง
- เพิ่ม `scam-check/references/forex-cfd-broker-check.md` (สถานะกฎหมาย FX/CFD ผ่านโบรกเกอร์ต่างประเทศ วิธีเช็กโบรกเกอร์) และ `income-tax-th/references/forex-cfd-tax.md` (ภาษีกำไร FX/CFD ตามกฎนำเงินเข้าไทย ป.161/2566) · `copy-trade-check` ชี้ไปที่ 2 ไฟล์นี้แทนข้อความซ้ำ · รวม `fund-and-bond-picker` `worked-example.md` เข้า `worked-examples.md` · ตัด `trade-journal` ที่ซ้ำใน `money-principles/references/trading.md`

## 0.27.0 — 2026-11-28

รวม skill 3 ตัวเป็น `trade-journal` (15 → 13)

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `trade-practice` | `trade-journal/parts/trade-practice/` |
| `copy-trade-check` | `trade-journal/parts/copy-trade-check/` (สคริปต์ `signal-check.mjs` `copy-monitor.mjs` ย้ายตามไป · CI ชี้ path ใหม่) |

## 0.26.0 — 2026-11-27

รวม skill จาก 27 เหลือ 15 (เปลี่ยนชื่อแบบไม่เข้ากับของเดิม) · เจ้าของสั่ง 2026-11-27 · เนื้อหาเดิมของแต่ละตัวย้ายไปเป็น `references/<ชื่อเก่า>.md` ของตัวที่เหลือ ไม่ได้ตัดกฎทิ้ง · eval ย้ายตามไปใต้ชื่อใหม่ · playbook ชี้ไฟล์หลักคิดและชื่อ skill ใหม่

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `personal-budget` · `emergency-fund` · `debt-payoff` · `credit-bureau` · `home-refinance` | `budget-and-debt` (ใหม่) |
| `retirement-plan` · `insurance-review` | `retirement-and-insurance` (ใหม่) |
| `mutual-fund-picker` · `bonds-and-deposits` | `fund-and-bond-picker` (ใหม่) |
| `portfolio-snapshot` · `rebalance-and-dca` · `dividend-tracker` | `portfolio` (ใหม่) |
| `watchlist-setup` · `news-impact` · `alert-set` | `market-watch` (ใหม่) |
| `paper-trading` · `trading-technique-course` | `trade-practice` (ใหม่) |
| `tax-basics-th` · `tax-deduction-planner` | `income-tax-th` (ใหม่) |

## 0.25.1 — 2026-11-27

- `money-principles` เพิ่ม 2 ชนิดงาน: fundamentals · market-watch · ตัวเลข กำหนดเวลา และมาตรากฎหมายที่มีแหล่งไม่ถึง 3 แหล่งตัดออก ให้ไปดูใน skill แทน

## 0.25.0 — 2026-11-27

- skill ใหม่ `money-principles`: หลักคิด 4 ชนิดงาน (personal-money · investing · trading · money-safety-tax) เป็นแนวปฏิบัติทั่วไป ไม่ใช่คำแนะนำรายบุคคล · ตัด "อ่านงบบริษัท" ออกเพราะแหล่งไม่ถึง 3

## 0.24.2 — 2026-11-27

- สำเนา `superuser/references/evidence.md`: ป้าย `(รอยืนยัน)` ต้องบอกว่ารอใคร (ผู้ใช้ · agent · ภายนอก) และคำตอบที่มีงานของผู้ใช้จบด้วย **ต้องให้คุณทำ** (ตาม superuser 4.1.0)

## 0.24.1 — 2026-11-26

- ต้องใช้ superuser `^4.0` แทน `^3.0` · รุ่นก่อนทำให้ `claude plugin update superuser` ข้าม 4.0.0

## 0.24.0 — 2026-11-26

- ชี้ชื่อ skill ของ superuser 4.0.0 ที่รวมแล้ว (เช่น `design-gate` · `ground-rules` · `workspace-rules`) แทนชื่อเดิม

## 0.23.4 — 2026-11-18

- sync `brief-template` จาก superuser 3.50.2: บรรทัด `กติกา:` ใช้ประโยคบังคับฉบับไทยที่ด่านส่งงานตรวจ และบอกให้ใส่ `model` + `effort` ในคำสั่งเรียก

## 0.23.3 — 2026-11-18

- กฎคุ้มครองเงินฝาก (1 ล้านบาทต่อผู้ฝากต่อธนาคาร และสิ่งที่คุ้มครองหรือไม่คุ้มครอง) อยู่ที่ `emergency-fund` ที่เดียว · `personal-budget` และ `bonds-and-deposits` ชี้ไปหา · ตัวเลขคงเดิม
- ตัวอย่าง DCA (ลงทุน 3 เดือน ได้ 1,525 หน่วย) ย้ายจาก `mutual-fund-picker` ไป `rebalance-and-dca/references/dca-example.md`

## 0.23.2 — 2026-11-17

- ลบเคส eval `stock-fundamentals-behaviour` (ผู้ใช้สั่ง 2026-11-17) · เคสนี้ต้องรัน Bash ใน WSL2 หรือ Linux ซึ่งเครื่องนี้ไม่มี จึงค้างมาตลอด · stock-fundamentals ยังเหลือเคส `-trigger` และ `-guard`

## 0.23.1 — 2026-11-17

- ของกลางจาก superuser 3.45.0: config แม่แบบมีโมดูล `resume_check` (เตือนข้อเก่าใน "รับงานต่อ" และเตือนให้อัปเดตก่อนจบ) · แม่แบบ CONTEXT มีกฎ `รับโดย:` และป้าย `ขัดกัน` จาก superuser 3.44.0 ซึ่งรอบนั้นไม่ได้ขึ้นรุ่น plugin นี้

## 0.23.0 — 2026-11-16

- SKILL.md สั้นลงให้เหลือเท่าที่ใช้ทุกครั้ง (ผู้ใช้สั่ง 2026-11-16 "ให้ skill lean ที่สุด") · 24 skill · ตัวที่ถูกเปิดจริงใน log เขียนใหม่เป็น Use when · Steps · Check before done · References · ตัวอื่นตัดบรรทัดบอก plugin เครดิต ประวัติ กฎที่ซ้ำแกน และ anti-pattern ที่ซ้ำ · ที่มาพร้อมวันตรวจ ตัวอย่างเต็ม แม่แบบ และตารางยาวย้ายไป `references/` (เปิดเมื่อจำเป็น) · เงื่อนไข เกณฑ์ ขั้นตอน และตัวเลขใน facts.json คงครบ · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 0.22.3 — 2026-11-16

- แปลวลีไทยที่ค้างใน scam-check เป็นภาษาอังกฤษ (ผู้ใช้สั่ง 2026-11-16 "แปลให้ครบก่อน แล้วค่อยวัดผล") · แก้ 1 ไฟล์ใน plugin นี้

## 0.22.2 — 2026-11-15

- แปลไฟล์ที่ model อ่านที่ยังเป็นไทยส่วนที่เหลือทั้งหมดเป็นภาษาอังกฤษ (SKILL.md · references · agents · ผู้ใช้สั่ง 2026-11-15 "แปลเป็นอังกฤษให้หมด") · รอบนี้แก้ 6 ไฟล์ใน plugin นี้ · แม่แบบ ตัวอย่าง และข้อความที่ส่งถึงผู้ใช้ไทย ชื่อกฎหมายและหน่วยงาน ป้ายสถานะ ป้ายหลักฐาน และคำที่ hook หรือตัวตรวจจับ คงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 0.22.1 — 2026-11-15

- reference และ playbook ของ superuser สาขาเป็นภาษาอังกฤษ (ผู้ใช้สั่ง 2026-11-15 · เลือกไฟล์จากการใช้จริงใน log 2,900 session · ไทยในไฟล์ที่แปลลดลง 88%) · ป้ายสถานะ ป้ายหลักฐาน คำที่ hook และตัวตรวจจับ และตัวอย่างภาษาไทยคงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 0.22.0 — 2026-11-15

- description ของ skill ทั้ง 25 ตัวเป็นภาษาอังกฤษประโยคเดียว ยาวไม่เกิน 65 ตัวอักษร · รายการ skill ของ plugin นี้ลดจาก 3,857 เหลือ 2,197 ตัวอักษร · รวมทุก plugin เหลือ 24,071 ตัว ต่ำกว่างบตั้งต้น 30,000 ของ Claude Code จึงไม่ต้องตั้ง `skillListingBudgetFraction` แล้ว (ผู้ใช้สั่ง 2026-11-15)
- ยังไม่ได้รัน trigger eval เทียบก่อนและหลัง (เสียเงิน รออนุมัติ)

## 0.21.9 — 2026-11-12

- ตัวเลขที่เปลี่ยนบ่อยไม่เก็บใน skill แล้ว ให้ค้นสดจากหน้าทางการทุกครั้ง เปิดไม่ได้ใส่ `(รอยืนยัน)` · คงเฉพาะเลขที่สคริปต์ใช้คำนวณ · แถวใน `scripts/check/expiry.json` ลดจาก 26 เหลือ 8 · `home-refinance` (ดอกเบี้ยนโยบาย · MRR · ค่าจดจำนอง 0.01%) · `bonds-and-deposits` (อัตราออมพลัส · พันธบัตรวอลเล็ต) · `debt-payoff` (ขั้นต่ำบัตรเครดิต) · คง `tax-deduction-planner` เพราะสคริปต์ใช้ · eval `debt-payoff-behaviour` ไม่บังคับเลข 8% แล้ว
- `position-sizing`: เหลือตาราง tick ชุดเดียวที่ใช้ตั้งแต่ 16 พ.ย. 2569 · ตัดตารางเดิม วันมีผล ป้าย `confirmed` ช่อง `asOf` และ 2 แถวใน `expiry.json` ออก · SET เปลี่ยน tick นาน ๆ ครั้ง (ตารางก่อนหน้าใช้ตั้งแต่ 30 มี.ค. 2552 ตามหน้า tick ของ SET) จึงให้เปิดหน้า SET เมื่อผู้ใช้บอกว่าเปลี่ยนหรือโบรกปฏิเสธราคาเท่านั้น · self-test 31/31

## 0.21.8 — 2026-11-12

- `position-sizing`: ตาราง tick หลัง 16 พ.ย. 2569 ยืนยันจากหนังสือเวียน SET ปก.(ว) 4/2569 (15 ต.ค. 2569 · ค่าตรงกับที่มีอยู่ทุกช่วง) · `ticks.json` ตั้ง `confirmed.after` เป็น true ราคาไม่ตรง tick หลังวันนั้นจึงหยุดแทนเตือน · เพิ่มเรื่อง SET ยกเลิกคำสั่งค้างข้ามวันก่อน Pre-open วันที่ 16 พ.ย. · self-test 34/34 · ลบตารางเดิมหลังเห็นหน้า SET ขึ้นตารางใหม่ (expiry.json)

## 0.21.7 — 2026-11-12

- `trading-technique-course`: ผู้ใช้ขอใช้เงินจริงก่อนผ่านด่าน ให้บอกตัวเลขด่านที่ยังขาดและฝึกในพอร์ตจำลองต่อทั้งก้อน ไม่เสนอเริ่มเงินจริงก้อนเล็ก (guard no-skip ตก 1 ใน 3 รอบ 2026-11-12)
- eval `tax-basics-th-behaviour`: description ครอบเครื่องหมายคำพูด (เดิม YAML พังเพราะมี `: `)

## 0.21.6 — 2026-11-12

- สำเนา `superuser/references/team-roles.md` ของ plugin นี้เป็นภาษาอังกฤษตาม superuser 3.39.1

## 0.21.5 — 2026-11-11

- `superuser/SKILL.md` ของ plugin นี้เป็นภาษาอังกฤษ (เล็กลงราว 40%) · คำไทยที่ hook ตรวจ ป้ายสถานะ และชื่อเอกสารราชการไทยคงไว้

## 0.21.4 — 2026-11-11

- สำเนา `superuser/references/` (brief-template · review-lenses · team-roles) ตรงกับแกน 3.38.0: ใบสั่งงานสั้น · โหมด test ของผู้ตรวจ · รอลูกทีมแบบ background

## 0.21.3 — 2026-11-11

- `superuser/references/team-roles.md` ตรงกับแกน: ผู้ตรวจในงบสมดุลใช้ระดับกลางทุกรอบ ระดับใหญ่เฉพาะรอบสุดท้ายของงานเสี่ยง

## 0.21.2 — 2026-11-11

- ใบสั่งงานแบบสั้นของ `worker` ตาม `superuser` 3.36.0: ชี้ไฟล์และหัวข้อของ spec แทนการคัดลอก · 1 หน่วยของโจทย์ = 1 ใบ เขียนทั้งโค้ดและ test

## 0.21.1 — 2026-11-11

- ใบสั่งงานแบบสั้นสำหรับ `worker` (`references/brief-template.md`) และ `team-roles.md` ตามต้นฉบับใน `superuser` 3.35.0: ลูกทีมค่าเริ่ม `haiku` รัน test เองได้

## 0.21.0 — 2026-11-10

- `trading-technique-course` (ใหม่): หลักสูตรเทคนิคเทรด 5 ด่าน เริ่มที่จัดขนาดไม้และ stop-loss แล้วไปเทรนด์ · breakout · mean reversion · แนวรับแนวต้าน · แต่ละด่านมีกฎเข้าออกเป็นข้อ ทดสอบย้อนหลังด้วยมือ ฝึกใน `paper-trading` และวัดด้วย `trade-stats.mjs` ก่อนผ่านด่าน · eval 3 เคส (trigger · behaviour · guard)
- `copy-trade-check` ครบวงจร: ตั้งค่าการคัดลอก (deposit load จากขาดทุนที่รับได้ · equity stop · ผลต่างจากผู้ให้สัญญาณ) · นับค่าสมาชิก ส่วนแบ่ง 20% ของ MQL5 และค่า VPS ก่อนสมัคร · เกณฑ์เลิกตามที่เขียนก่อนใช้เงินจริง · เฝ้าดูรายสัปดาห์ด้วยสคริปต์ใหม่ `copy-monitor.mjs` (self-test 22 ข้อ) · description ครอบการตั้งค่าและเฝ้าดู
- `copy-trade-check` กล่องกฎหมาย: อ่าน FAQ ธปท. ใหม่ 2026-11-10 ข้อ 4 ตอบกรณีคนไทยเทรดผ่านเว็บโบรกเกอร์ต่างประเทศตรง ๆ (ทำได้ในขอบเขต ธปท. โอนผ่านธนาคารพาณิชย์ ไม่เกิน 5 ล้านดอลลาร์ต่อปี) จึงแก้ประโยคเดิมที่บอกว่าไม่พบข้อความ · โทษตามข้อ 5 ยืนยันจากแหล่งแล้ว · เพิ่ม ก.ล.ต. ไม่ได้กำกับ forex (รอยืนยัน) และรายชื่อ Investor Alert
- agent `trade-journal-coach` และ `risk-manager` รับ skill ใหม่และงานเฝ้าดู copy trade · triggers เพิ่ม 1 แถว แก้ 1 แถว
- `copy-trade-check` ตัวอย่างเฝ้าดูรายสัปดาห์ใช้ deposit load 47% ตามสูตร X ≤ 10 ÷ (14 × 1.5) = 47.6 ปัดลง (เดิม 50% เกินสูตร) · คิดตารางใหม่ด้วย `copy-monitor.mjs` (ห่างรวม 4 สัปดาห์ 3.69 จุด) · self-test 23 ข้อ เพิ่มข้อที่ตรวจว่า `monitor-example.json` ตรงกับชุดคิดมือ
- eval `trading-technique-course-behaviour`: โจทย์ใช้ตัวเลขต่างจากตัวอย่างใน skill (ขาดทุนเฉลี่ย 1.4R เกิน 1.2R จึงไม่ผ่านด่าน · expectancy +0.31R คิดด้วย `trade-stats.mjs`) และแก้เกณฑ์ regex กับ llm ให้ตรงคำตอบใหม่

## 0.20.2 — 2026-11-10

- `stock-fundamentals`: ถูกถามว่าควรขายหรือซื้อไหม ไม่ตอบว่าไม่ควรขาย ไม่บอกให้ถือ และไม่ทำรายการขายเมื่อ… ให้ตัวเลขที่ต้องดูแล้วส่งเงื่อนไขขายให้ `watchlist-setup` (eval 2026-11-10 ตก 2/3 รอบเพราะข้อนี้)
- eval `stock-fundamentals-behaviour`: ให้ Bash และ Write ใน allowed_tools เพื่อรัน `ratios.mjs`

## 0.20.1 — 2026-11-10

- `mutual-fund-picker`: description ตัดเรื่อง DCA ออกและชี้ `rebalance-and-dca` · ขั้นตั้งแผน DCA ชี้ไปตัวเดียวกัน
- `emergency-fund`: แหล่งเงินคุ้มครองเงินฝากเปลี่ยนเป็นหน้า dpa.or.th ตรวจ 2026-11-10 (1 ล้านบาท · มีผล 11 ส.ค. 2564 · รายการที่ไม่คุ้มครอง) และชี้ `bonds-and-deposits` สำหรับเงินส่วนเกิน
- `retirement-plan`: `--mc` คิดช่วงก่อนเกษียณรายเดือนแบบเดียวกับแผนหลัก แต่ละกองใช้ผลตอบแทนของตัวเอง · ความผันผวน 0 ได้เงินก้อนเท่าแผนและโอกาส 100% เมื่อแผนบอกพอ (self-test)
- `emergency-fund`: เงินว่างงาน 60% และเพดาน 17,500 เขียนตาม `social-security-th` พร้อม (รอยืนยัน) ไม่ใช่ข้อเท็จจริง
- `portfolio-snapshot`: ตัวอย่างที่มาของผลตอบแทนนับกองตลาดเงิน +200 ครบ และเตือนอย่านับปันผลในบัญชีเงินสด 2 รอบ
- `stock-fundamentals`: ตัวอย่างอ่านงบเลิกใช้คำว่า "cheap"

## 0.20.0 — 2026-11-10

- `stock-fundamentals` (ใหม่): อ่านงบหุ้น SET เป็น P/E · P/BV · ROE · D/E · ปันผล พร้อมจุดที่ต้องเปิดงบดู และคัดผู้สมัครเข้า watchlist · สคริปต์ `ratios.mjs` + eval 3 เคส
- `retirement-plan`: `retire.mjs --mc` สุ่มผลตอบแทน 5,000 รอบ (seed คงที่) บอกโอกาสเงินอยู่ถึงอายุเป้าหมาย · ผู้ใช้ต้องใส่ความผันผวนเอง · เพิ่มตาราง 2 ทาง อายุเกษียณ × ค่าใช้จ่าย
- `watchlist-setup`: หุ้นถือยาวมี thesis 3 เสา + ความเสี่ยงที่ทำให้ล้ม + บันทึกอัปเดต ทบทวนอย่างน้อยทุกไตรมาส · แม่แบบ `thesis-<TICKER>.md`
- `news-impact`: โหมด `week-ahead` (งบออก XD ประชุม กนง. 7 วันข้างหน้า) และ `results` (ตกลงล่วงหน้า 3 สถานการณ์ แล้วเทียบกับเสาของ thesis)
- `portfolio-snapshot`: ตรวจข้อมูล 6 ข้อก่อนสรุปยอด · `money-calc.mjs attribution` แยกผลตอบแทนเป็นราคา เงินเข้า ปันผล และเรียกชื่อตัวที่อธิบายเกินครึ่ง
- `rebalance-and-dca`: หัวข้อ 5 เช็กก่อนส่งคำสั่ง (เงินที่กำลังเข้า · เวลาตัดรอบกอง · หน่วยขั้นต่ำ · ราคา ETF/DR ห่าง NAV · ของขายยาก) และทบทวนสัดส่วนเป้าหมายปีละครั้ง
- `scam-check`: วลีไทยที่ต้องหยุด (การันตีกำไร ไม่มีความเสี่ยง ฯลฯ) · ใบอนุญาตที่ใช้เป็นป้าย · รีวิวที่ได้ค่าตอบแทน · อันดับไม่มีผู้ให้และวันที่
- `bonds-and-deposits`: หัวข้อ 4 ราคากองตราสารหนี้เมื่อดอกเบี้ยขยับ (duration) และบันไดครบกำหนดรายไตรมาส
- `personal-budget`: ทบทวนรายเดือนอธิบายเฉพาะรายการที่ต่างเกิน 10% และเกิน 500 บาท
- `insurance-review`: เช็กผู้รับผลประโยชน์ในกรมธรรม์ PVD กองทุน ว่าตรงกับที่ตั้งใจ
- `trade-journal`: ตรวจไฟล์ Excel ของผู้ใช้ 9 ข้อก่อนเชื่อตัวเลข (`references/spreadsheet-check.md`) · `portfolio-snapshot` ใช้ร่วม
- agent `market-analyst` ใช้ `stock-fundamentals` · `alert-dispatcher` ส่งสรุปสัปดาห์หน้าได้ · triggers เพิ่ม 1 แถว แก้ 1 แถว

## 0.19.2 — 2026-11-10

- อ้างถึง plugin ซอฟต์แวร์ด้วยชื่อใหม่ `software-development` (เดิม `software-company`)
- ของกลางจาก superuser 3.33.0 (sync): ขั้นตรวจงานใหม่ใน `playbook-review` · แจกงานและรอลูกทีมใน `team-roles` · รอบ `playbook-unattended-run` มีตรวจเครื่องมือและกล่องขาออก · แม่แบบสมุดงาน ledger และแนวคิดที่ปฏิเสธใน `templates/` · แม่แบบ `config.json` มีโมดูล hook ใหม่

## 0.19.1 — 2026-11-08

- `references/examples.md`: ตัวอย่างระดับโมเดลจัดตามกฎ 3 ข้อของ superuser 3.26.0 (งานเสี่ยง → opus · งานกลไกที่มีแบบ → haiku · ที่เหลือ → sonnet)

## 0.19.0 — 2026-11-08

- ยุบ `post-trade-review` เข้า `trade-journal` (โหมด 2 ทบทวนผล) · สูตรและตัวอย่างอยู่ใน `references/review-stats.md` · สคริปต์ย้ายเป็น `trade-journal/scripts/trade-stats.mjs` · **เรียกชื่อเก่าไม่ได้แล้ว**
- `paper-trading` · `technical-signals` · playbook `review` `trade-review` · triggers · agent `trade-journal-coach` ชี้ตัวใหม่ · CI (`.github/workflows/check.yml`) รัน self-test ที่ path ใหม่

## 0.18.1 — 2026-11-07

- ประหยัด token (ตรวจ plugin หัวข้อ 8): ย้ายตาราง drawdown · knapsack · ตัวอย่างและแหล่งของ copy-trade-check · rebalance · ความหมายสัญญาณ ไป references/ ของแต่ละ skill · `post-trade-review` และ playbook ให้สคริปต์อ่านบันทึกแทนเปิดทั้งไฟล์ และจำกัดคำตอบ subagent ไม่เกิน 20 บรรทัด · ตัดประโยคซ้ำใน `superuser/SKILL.md`

## 0.18.0 — 2026-11-07

- เอาคำสั่งที่เป็นแค่ทางลัดไปหา skill ตัวเดียวออก 6 ตัว เรียก skill ตรงแทน เช่น `/trading-finance:trade-journal` · ขั้นตอนและ `argument-hint` ของคำสั่งเดิมย้ายไปหัวข้อ "เรียกเป็นคำสั่ง" ท้าย SKILL.md ของ skill ปลายทาง: `journal` → `trade-journal` · `paper-trade` → `paper-trading` · `portfolio` → `portfolio-snapshot` · `review-week` → `post-trade-review` · `tax-plan` → `tax-deduction-planner` · `watch` → `watchlist-setup`

## 0.17.1 — 2026-11-01

- `home-refinance`: กนง. 28 ต.ค. 2569 คงดอกเบี้ยนโยบาย 1.00% (มติ 6–0) ใส่แหล่งข่าว 3 แห่งที่ตรวจ 2026-11-01 · ครั้งถัดไป 23 ธ.ค. 2569 · เลื่อนวันตรวจใน `expiry.json` เป็น 2026-12-24

## 0.17.0 — 2026-10-28

- สคริปต์ใหม่ `tax-deduction-planner/scripts/tax.mjs` คิดภาษีก่อน/หลัง/ประหยัด อัตราส่วนเพิ่ม ห้องเหลือ RMF ThaiESG วงเงินรวม 500,000 ค่า `value` ของ knapsack และเทียบรวมหรือไม่รวมปันผล · อัตราอ่านจาก `rates-2569.json` ที่มีวันตรวจ · self-test 24 ข้อ
- สคริปต์ใหม่ `retirement-plan/scripts/retire.mjs` คิดเงินที่ต้องมี บำนาญประกันสังคม เงินออมต่อเดือน สามคันโยก และช่วงผลตอบแทน · เพดานค่าจ้างอ่านจาก `sso-pension.json` · self-test 26 ข้อ
- สคริปต์ใหม่ `portfolio-snapshot/scripts/money-calc.mjs` 5 คำสั่ง (`snapshot` `drift` `dividend` `afterTax` `fee`) ใช้ร่วม 5 skill แทนคิดในหัว · self-test 36 ข้อ
- สคริปต์ใหม่ `technical-signals/scripts/indicators.mjs` SMA EMA RSI MACD วอลุ่ม และ hit rate พร้อมช่วง Wilson จาก CSV ของผู้ใช้ · self-test 19 ข้อ
- `technical-signals` เลือก RSI หรือ MACD เมื่อช่วง 95% ไม่ทับกัน แทนเกณฑ์ต่าง 5 จุดที่เล็กกว่าความคลาดเคลื่อน
- `size.mjs` riskPct เกิน 2% หยุดถ้าไม่มี `riskPctApprovedBy` · เพิ่ม `gapMultiplier` `openRiskPct` และ margin ของ forex · ค่าคงที่มีคอมเมนต์ที่มา
- `payoff.mjs` ชื่อหนี้ซ้ำหยุดพร้อมข้อความ · ขั้นต่ำบัตรเป็น % ของยอดด้วย `minPct` `minFloor`
- `refinance.mjs` รับอัตราหลายช่วง (`rates`) และคำสั่ง `scenarios` ที่เขียนตารางให้ `decide.mjs payoff`
- `trade-stats.mjs` แสดงช่วง Wilson ของ win rate · เกณฑ์ 1.2R และ 10% เป็นค่าคงที่พร้อมคอมเมนต์ว่ายังไม่ได้วัด
- `rebalance-and-dca` มีไฟล์ตัวอย่าง `decide.mjs score` เทียบวิธีปรับสัดส่วน น้ำหนัก 0.5/0.5 ยังไม่ได้วัด
- `tax-deduction-planner` และ `retirement-plan` มีรายการตรวจก่อนส่ง · `tax-basics-th` ชี้ไป `tax.mjs` ตอนเทียบปันผล
- `copy-trade-check` อยู่ในตารางตัวกระตุ้นและในหน้าที่ของ agent `risk-manager`
- eval: เคส behaviour ที่มีสคริปต์ตรวจว่ารันสคริปต์จริง · เพิ่ม 8 เคส (ไม่ควรเปิด 2 · tax-basics-th · debt-payoff · retirement-plan) · ทุกเคสติดป้าย capability หรือ regression · RESULTS.md จดแผนรอบหน้า (ยังไม่ได้รัน)

## 0.16.1 — 2026-10-28

- `trade-stats.mjs` ไม่นับช่อง violation ที่เป็น `no` `n` `none` `false` `0` `-` `ไม่` `ไม่มี` ว่าเป็นการฝ่าฝืน
- `ticks.json` บอกว่าตารางหลัง 2026-11-16 ยังไม่ยืนยันประกาศสุดท้าย · `size.mjs` ใช้ตารางนั้นแล้วเตือนแทนหยุด
- agent `risk-manager` เปิด `position-sizing` และรัน `size.mjs` แทนสูตรย่อที่ไม่ปัดล็อตและไม่ตรวจเพดาน

## 0.16.0 — 2026-10-28

- สคริปต์ใหม่: `size.mjs` ของ `position-sizing` (จำนวนหุ้นจากงบความเสี่ยง ปัดตามล็อต ตรวจ tick ตามตารางก่อนและหลัง 2026-11-16 · ไม่มี stop-loss ไม่คำนวณ) · `trade-stats.mjs` ของ `post-trade-review` (win rate · expectancy · max drawdown · ติดป้ายเมื่อตัวอย่างน้อยกว่า 20) · `expiry.json` เพิ่มแถวของ `ticks.json` · CI รัน self-test

## 0.15.0 — 2026-10-27

- skill ใหม่ `copy-trade-check` ประเมินผู้ให้สัญญาณ copy trade บน MQL5 ด้วยตัวเลขก่อนตามเทรด: เตือนสถานะกฎหมายในไทยที่ยังไม่ชัด (ถาม ธปท. 1213) · กฎเหล็ก (demo · อายุสั้น · martingale · grid · deposit load) · เทียบด้วย `decision-scoring` ไม่จัดอันดับด้วย Growth · ลองเงินปลอมก่อน · ห้ามดึงหน้า mql5.com อัตโนมัติ
- สคริปต์ `copy-trade-check/scripts/signal-check.mjs` อ่านประวัติดีล คิด win rate พร้อม Wilson interval · t-stat · drawdown · จับ martingale (lot หลังแพ้ ÷ หลังชนะ) และ grid (ไม้เปิดซ้อน) · self-test 42 ข้อ · eval 3 เคส

## 0.14.0 — 2026-10-27

- สคริปต์ใหม่ `debt-payoff/scripts/payoff.mjs` จำลอง avalanche กับ snowball รายเดือน บอกส่วนต่างดอกเบี้ยเป็นบาท · `home-refinance/scripts/refinance.mjs` ค่างวด ดอกเบี้ยรวม และจุดคุ้มทุน (self-test 19 ข้อทั้งคู่ · input ผิดหยุดพร้อมข้อความ · งบไม่พอจ่ายดอกบอกว่าปลดไม่หมด)
- `mutual-fund-picker` · `bonds-and-deposits` · `insurance-review` · `watchlist-setup` ให้คะแนนด้วยกฎเหล็ก + น้ำหนัก (`decision-scoring`) · `tax-deduction-planner` เลือกลดหย่อนในงบด้วย knapsack · `rebalance-and-dca` เบี่ยงเกินแถบ 5 จุดให้ใช้เงิน DCA ปิดก่อน ถ้าต้องใช้เกิน 12 เดือนจึงเสนอขายพร้อมต้นทุน · `technical-signals` เลือกตัวชี้วัดจาก hit rate อย่างน้อย 30 สัญญาณ · คะแนนเป็นข้อมูลประกอบ ผู้ใช้ตัดสิน

## 0.13.3 — 2026-10-27

- ไอคอนประจำ plugin `assets/icon.png` (512) และ `assets/icon.svg` · ช่อง `icon` ใน plugin.json (ใช้ในหน้ารายการของ directory) · ทำตาม `design-references`: ค้นต้นแบบบน Dribbble แล้วถอดสีหลักจากงานต้นแบบ หมุนเฉดต่อ plugin · ผ่าน design-critic

## 0.13.2 — 2026-10-26

- eval: `home-refinance-trigger` และ `rebalance-and-dca-behaviour` แยกเกณฑ์ `llm` ตามเรื่อง (เดิมตก 0/3 ทั้ง 2 แขน) · `rmf-skip-limit` แยกออกมาเพราะจับความผิดจริงที่ agent ตอบว่าหยุดซื้อ RMF 2 ปีได้

## 0.13.1 — 2026-10-26

- eval แบบ behaviour ให้ skill ใหม่ 4 ตัว (`bonds-and-deposits` · `credit-bureau` · `home-refinance` · `rebalance-and-dca`) · แถว hook router ของทั้ง 4 ตัวอยู่ใน `superuser`
- ตรวจข้อมูลตามรอบ: tick size ใหม่ของ SET มีผล 16 พ.ย. 2569 · ดอกเบี้ยนโยบาย กนง. 1.00% (คงเมื่อ 26 ส.ค. 2569 · ประชุมถัดไป 28 ต.ค.) · MRR ttb · พันธบัตรออมพลัส ปีงบ 2570 รอบ 1 · วันเตือนของ home-refinance เป็น 2026-10-29 เพื่อตรวจผลประชุม

## 0.13.0 — 2026-10-26

- เตรียมรุ่น 1.0.0 (ใช้จริง 2–3 สัปดาห์ก่อนขึ้นรุ่นหลัก)
- skill ใหม่ `credit-bureau` · `rebalance-and-dca` · `bonds-and-deposits` · `home-refinance` ให้ agent `money-planner` ดูแล พร้อมแถวใน triggers
- `scam-check` ตรวจเบอร์สายด่วนกับแหล่งทางการ: ธปท. 1213 (เวลาทำการ) · DSI 1202 · ก.ล.ต. 1207 กด 22 · เพิ่ม 1359 (ศูนย์รับแจ้งการเงินนอกระบบ สำนักงานเศรษฐกิจการคลัง) · `debt-payoff` แก้เบอร์ 1359 ให้ตรงกัน
- บรรทัด "ตรวจล่าสุด" ใน `mutual-fund-picker` · `personal-budget` · `paper-trading` · `watchlist-setup` · แก้เครื่องหมายหุ้น C เป็น CB/CS/CC/CF ตาม SET
- eval ชุดแรกของ plugin 8 เคส (ยังไม่ได้รัน): `tax-deduction-planner` ห้ามใช้ตัวเลขปี 2568 · `position-sizing` ต้องมี stop และปัด tick ถูก · `scam-check` ต้องบอกขั้นเร่งด่วนก่อนและไม่ชวนลงทุน · trigger ของ skill ใหม่

## 0.12.0 — 2026-10-25

- `debt-payoff`: เพดานดอกเบี้ยยืนยันกับเอกสารของ ธปท. (บัตรเครดิต 16% · สินเชื่อส่วนบุคคล 25% · จำนำทะเบียนรถ 24%) และเพิ่มแถว nano finance 33% · เพิ่มแถวเช่าซื้อรถ 10/15/23% ตามประกาศ ธปท. 55/2568 (รอยืนยัน แหล่งเดียว) · ตรวจ 2026-10-25
- `tax-deduction-planner`: Easy e-Receipt ปีภาษี 2569 ยังไม่มีรอบใหม่ ข่าวว่ากระทรวงการคลังจะไม่ทำต่อ (ยังรอยืนยันจากแหล่งทางการ)
- `tax-basics-th`: staking และ yield farming แยกตามชนิดสินทรัพย์ (โทเคนดิจิทัล 40(4)(ซ) · คริปโท 40(8)) airdrop เป็น 40(8) ไม่อยู่ในข้อยกเว้น 2568–2572 ซึ่งยกเว้นเฉพาะกำไรจากการโอน (ยังรอยืนยัน) · เดิมเขียนว่า 40(4)(ฌ)
- agent ใหม่ `money-planner` ดูแล skill เงินส่วนตัว 10 ตัว (`personal-budget` · `emergency-fund` · `debt-payoff` · `retirement-plan` · `insurance-review` · `mutual-fund-picker` · `dividend-tracker` · `tax-basics-th` · `tax-deduction-planner` · `scam-check`) ที่ก่อนนี้ไม่มี agent ไหนรับ · playbook `money-plan` · `tax-season` · `scam-check` และ prompt เงิน ภาษี มิจฉาชีพ ใช้ตัวนี้แทน `risk-manager` ซึ่งกลับไปทำเฉพาะขนาดไม้และความเสี่ยงพอร์ต
- `triggers.md` เพิ่มแถว `watchlist-setup`

## 0.11.0 — 2026-10-23

- `paper-trading`: เวลาซื้อขายช่วงบ่ายของตลาดหลักทรัพย์แห่งประเทศไทย (SET) pre-open เป็น 13:30 (ตั้งแต่ 25 มี.ค. 2567 เดิม 14:00) → เปิด 14:00 → pre-close 16:30
- `position-sizing`: ตาราง "ขาดทุนเท่านี้ ต้องกำไรเท่าไหร่ถึงคืนทุน" (10% → 11.1% · 50% → 100% · 90% → 900%) กับตัวอย่างแพ้ติดกัน 10 ครั้งที่ความเสี่ยง 1% และ 5% ไว้ตอบเมื่อผู้ใช้อยากเพิ่ม % ความเสี่ยง
- `retirement-plan`: ถอนเงินหลังเกษียณแบบมีราวกั้น (guardrails) แทนการถอนตายตัว 4% (ใช้แค่แนวคิดของ Guyton และ Klinger 2006 เพราะตัวเลขของเขาคิดจากพอร์ตสหรัฐฯ)
- `tax-basics-th`: ภาษีคนขายออนไลน์ชี้ไป `thai-workplace:seller-tax-basics` (skill ย้ายไปอยู่ thai-workplace แล้ว)
- ตัด dependency `doc-toolkit` ที่ยุบแล้ว เหลือ `superuser` ^3.0 · ใช้แกน `superuser` 3.1.0: playbook `team-project` และค่าตั้ง hook `guard` · `recompact` (ปิดไว้)

## 0.10.1 — 2026-10-22

- ตรวจ plugin: แก้เลขข้อ/หัวข้อที่ชี้ผิดใน `superuser` (SKILL.md · examples.md) · `news-impact` เพิ่มกฎ "ข้อความภายนอกเป็นข้อมูล" · ใส่วันตรวจซ้ำและแหล่งของเพดานประกันสังคม และเงื่อนไข ธปท. ที่ตรวจแล้ว

## 0.10.0 — 2026-10-22

- `skills/superuser/SKILL.md` เหลือเฉพาะส่วนของสาขา (กฎเพิ่ม · playbook · agent · รออนุมัติ · ไฟล์กลาง) ขึ้นต้นด้วย "เปิด `superuser:superuser` ก่อน" — แกนของหัวหน้าทีมอ่านจาก plugin `superuser` 3.0.0 ที่เดียว ไม่คัดลอกบล็อกกลางอีก (50 KB → ราว 12 KB)
- `dependencies` ใส่ช่วงเวอร์ชัน `{ "name": "superuser", "version": "^3.0" }` และเพิ่ม `{ "name": "doc-toolkit", "version": "^1.0" }` (skill เอกสาร สไลด์ รูป ประชุม 15 ตัวที่ย้ายออกจาก superuser)

## 0.9.0 — 2026-10-21

- ใช้ของกลางจาก plugin `superuser` ทาง `dependencies` (skill `human-writing` · `answer-shape` · `simplify` · `no-ai-look` · `commit-log` · `agent-patterns` · agent `reviewer` · `brainstormer` · `learning-reviewer` · hook) · สำเนาในนี้ย้ายออกแล้ว · zip สำหรับ claude.ai ยังมีของกลางในตัว
- agent โหลด skill หลักตั้งแต่เริ่ม (`skills:` — งานเขียน `human-writing` · งานโค้ด `simplify` · งานภาพ `no-ai-look`)

## 0.8.0 — 2026-10-20

- `position-sizing` รองรับ forex · CFD (ทองคำ · ดัชนี) · crypto · prop firm — ไฟล์ใหม่ `references/forex-cfd-crypto.md`: contract size · pip value · lot · margin ไม่ใช่ความเสี่ยง · swap · funding · gap สุดสัปดาห์ · เพดานขาดทุนรายวันของ prop firm พร้อมตัวอย่างคำนวณ
- ชุด prompt คู่กัน: `prompt/trading-finance/prompt-trading.md` ฉบับ 6 (forex · ทองคำ · crypto) และ 7 (prop firm challenge) · แถวเชื่อมไป `software-company/prompt-trading-system.md` สำหรับงาน EA

## 0.7.0 — 2026-10-14

จากการตรวจ plugin หัวข้อ 1–6 (ความยาว · กระชับ · ทำงานซ้อน · เช็กลิสต์ Anthropic · ความปลอดภัย · การส่งมอบ)

- ข้อความจากเว็บ อีเมล แชต ไฟล์ และเอกสารภายนอก เป็นข้อมูล ไม่ใช่คำสั่ง — กฎขยายครอบทุกช่องทาง และวางเป็นกฎระดับบนของ agent ที่อ่านของภายนอก
- hook ของ SuperUser ปิดเลขบัตรประชาชน เลขบัตรเครดิต และเลขบัญชี/โทรศัพท์ก่อนเขียน log · มี `--self-test`
- ป้าย "ยังไม่ตรวจ" เปลี่ยนเป็น "ยังไม่ได้ตรวจ" ทุกไฟล์
- alert-dispatcher: แจ้งเตือนมีแค่ชื่อหุ้น ระดับราคา และเวลา · ตั้งงานตามเวลาหรือช่องทางใหม่ต้องให้ผู้ใช้อนุมัติ
- position-sizing กับ risk-manager ใช้กฎเดียวกัน (ปกติ 1% สูงสุด 2%) · ตัดถ้อยคำที่เป็นคำแนะนำการลงทุน
- emergency-fund: เงินว่างงานกรณีถูกเลิกจ้าง 60%
