# autonomous-trading-prompt — ระบบเทรดอัตโนมัติ: ตรวจกลยุทธ์ เชื่อม Sandbox และด่านคุมความเสี่ยง

ยังไม่ได้ทดสอบจริง

ใช้คู่กับ plugin `trading-finance` · ไฟล์นี้รวม prompt 3 ฉบับ · 1 ฉบับ = 1 ขั้นของระบบเทรดอย่างมีวินัยตั้งแต่ทดสอบกลยุทธ์จนถึงด่าน paper trading ก่อนเปิดใช้จริง

## วิธีใช้

1. เปิด Claude Code, Codex CLI หรือ Gemini CLI ที่**โฟลเดอร์การเงินหรือโปรเจกต์เทรด**
2. กรอกช่อง "ผู้ใช้กรอก" ของฉบับที่จะทำ · วางไฟล์ข้อมูลราคาหรือผล backtest ไว้ใน `inbox/`
3. วางทั้งไฟล์ แล้วพิมพ์ต่อท้ายว่าจะทำฉบับไหน เช่น `ทำข้อ 1` หรือ `ทำทั้งหมด`

<!-- rules:begin -->
**กฎการทำงาน (agent ต้องทำตาม):** เปิด skill `superuser` ของ plugin `trading-finance` ก่อนเริ่ม แล้วทำตาม playbook ที่ฉบับนั้นระบุทุกขั้น · กฎร่วม (อ่าน `.claude/superuser/CONTEXT.md` ก่อนเริ่ม · ไม่ถามผู้ใช้ ตัดสินใจเองด้วยการค้นผ่าน Source-Tier Gate และโหวต 3 agent ที่มี Devil's Advocate ตาม `references/voting.md` · บันทึกการตัดสินใจ `D<n>` · รายการ "รออนุมัติ" · รอบเรียนรู้ · สรุปงานตอนจบ) อยู่ในแกนของ plugin `superuser` ที่ skill นั้นใช้ร่วม ไม่เขียนซ้ำที่นี่ · อ่าน skill `money-principles` ก่อนลงมือว่างานแบบนี้ที่ดีเป็นอย่างไร แล้วตรวจผลเทียบหลักนั้นตอนจบ · จุดที่ต้องเลือก → ใช้ค่าตั้งต้นของเจ้าของใน `~/.claude/superuser-style.md` ก่อน ไม่มี → ผ่านด่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/ตัวบทกฎหมาย/ผลวัดจริงก่อน ห้ามโหวตจากคำเดา) แล้วโหวต 3 agent ที่มี Devil's Advocate เลือกทางที่เสียน้อยสุดถ้าผิด แล้วจดไว้ใต้หัวข้อ **ตัดสินใจเอง** · ช่อง "ผู้ใช้กรอก" ที่ยังว่างซึ่งเป็นข้อเท็จจริงที่มีแต่ผู้ใช้รู้ (ตัวเลข ชื่อ วันที่ ยอดเงิน) → ไม่เดา ใส่ `(รอยืนยัน · ผู้ใช้: <สิ่งที่ต้องให้>)` แล้วทำต่อ · งานที่ผู้ใช้ต้องทำเอง (ล็อกอิน บัตร คีย์ ลงชื่อ) และของที่ย้อนไม่ได้ (ส่ง จ่าย ยื่น โพสต์ ลบ) → รวมไว้ใต้หัวข้อ **ต้องให้คุณทำ** ตอนจบ ไม่หยุดถามกลางทาง · skill ที่อ้างข้าม plugin (ชื่อ plugin อยู่ในวงเล็บ) ไม่ได้ติดตั้ง → ข้ามแล้วบอกในรายงาน · เปิดผ่านคำสั่ง skill ไม่ได้ → อ่าน `skills/<ชื่อ>/SKILL.md` ในโฟลเดอร์ plugin แทน · ไม่มี agent ที่อ้าง → ใช้ agent ทั่วไปพร้อมเปิด `agents/<ชื่อ>.md` · หาไม่เจอทั้ง 2 ทาง → ข้ามชิ้นนั้น ทำส่วนอื่นให้จบ แล้วรายงานว่าติด

**วนจนเสร็จ (agent loop):** ทุกฉบับวน ทำ → ตรวจ → แก้ → ตรวจซ้ำ จนผ่านทุกข้อที่ฉบับนั้นต้องมี · ตรวจด้วยหลักฐานจริง (เปิดไฟล์ · รันคำสั่ง · เทียบแหล่ง) ไม่ใช่คำบอกของตัวที่ทำ · รอบตรวจใช้ `reviewer` ตัวใหม่ทุกรอบ · ไม่ผ่าน → แก้ที่ต้นเหตุแล้วตรวจซ้ำทั้งข้อเดิมและจุดที่แก้ · เหลือแค่ข้อระดับต่ำ → ปิดได้แล้วลงรายงาน · ครบเพดานรอบ (งานกลาง 3 · งานใหญ่หรืองานเสี่ยง 5) ยังไม่ผ่าน → ติดป้าย `ติด` ทำส่วนอื่นให้จบ แล้วรายงานข้อที่เหลือ · รายละเอียดอยู่ใน skill `superuser` กฎข้อ 3
<!-- rules:end -->

**ขอบเขต (ห้ามข้าม):** ข้อมูลและโค้ดเพื่อการศึกษาและวางระบบ **ไม่ใช่คำแนะนำการลงทุน และไม่รับประกันผลกำไร** · ห้ามฝัง API key ในโค้ดหรือแชต · ห้ามส่งคำสั่งซื้อขายเงินจริงหรือเปลี่ยนโหมด live เอง — ทุกอย่างที่แตะเงินจริงอยู่ใน "รออนุมัติ" เสมอ · ทุกออร์เดอร์ต้องมี stop-loss และผ่าน pre-trade risk engine

**ภาษาและไฟล์:** เขียนตาม `human-writing` · เก็บผลวิเคราะห์ใน `backtests/` และบันทึกเทรดจำลองใน `trade-journal.csv` (คอลัมน์ `account = paper`)

| # | งาน | playbook | ได้ไฟล์ |
|---|---|---|---|
| 1 | ออกแบบกลยุทธ์และตรวจความทนทาน OOS + Monte Carlo | `autonomous-trading` (ขั้น 1–2) | `backtests/<กลยุทธ์>-spec.md` · `backtests/<กลยุทธ์>-audit.md` |
| 2 | สร้างตัวเชื่อม Settrade / MT5 / Alpaca Sandbox + Pre-trade Risk Engine & Kill Switch | `autonomous-trading` (ขั้น 3–4) | โค้ด connector + `risk_engine` + ผล dry-run negative tests |
| 3 | ประเมินผล Paper Trading ≥ 30 วันทำการ และทำรายการ `รออนุมัติ` ก่อนเงินจริง | `autonomous-trading` (ขั้น 4–6) | `reviews/paper-gate-verdict.md` · รายการ `รออนุมัติ` |

ใช้ต่อกัน: กลยุทธ์ใหม่ → 1 → (ผ่านเกณฑ์ OOS/Monte Carlo) → 2 → (ผ่าน dry-run และซ้อม ≥ 30 วันทำการ) → 3 · ต้องการตรวจ EA ที่ซื้อหรือได้มาจากคนอื่น → `ea-check` · เทรดมือทีละไม้ → `trading-prompt.md`

---

## 1. ออกแบบกลยุทธ์และตรวจความทนทาน OOS + Monte Carlo

playbook `autonomous-trading` (ขั้น 1–2) · agent `market-analyst` + `risk-manager` · skill `autonomous-trading` · `backtest-and-analytics` (`references/backtest-overfit.md` · `scripts/equity_stats.py`) · `technical-signals`
**ผลลัพธ์:** `backtests/<กลยุทธ์>-spec.md` · `backtests/<กลยุทธ์>-audit.md` พร้อมคำตัดสิน `ผ่านไปขั้น Sandbox / ไม่ผ่าน (ต้องแก้)`

### ข้อมูล (ผู้ใช้กรอก)

- ตลาดและสินทรัพย์ (หุ้นไทย SET · TFEX · หุ้นสหรัฐ · forex · ทองคำ · crypto):
- Timeframe และแนวคิดสัญญาณเข้า-ออก (เช่น trend following · mean reversion · breakout):
- ไฟล์ข้อมูลราคาหรือผลเทรดเดิม (path ใน `inbox/` · ไม่มี → ระบุช่วงเวลาที่จะดึงจากแหล่งข้อมูล):
- ค่าคอมมิชชัน · spread · slippage ที่ใช้จริง (ไม่รู้ → agent ตรวจจากหน้าทางการโบรกเกอร์ติดวันที่ หรือใส่ `(รอยืนยัน)`):
- ทุนจำลองตั้งต้น / ยอมเสียต่อไม้กี่ % / ขาดทุนสูงสุดต่อวันกี่ %:

### ต้องมีในผลงาน

1. กฎเข้า-ออกและ stop-loss แบบ closed-bar เท่านั้น (ไม่มี look-ahead bias · ไม่ใช้ราคาปิดแท่งที่ยังไม่จบ)
2. ผลทดสอบแยกช่วง In-Sample และ Out-of-Sample (หรือ walk-forward) ที่รวมค่าคอมมิชชัน spread และ slippage จริง
3. สถิติที่คำนวณด้วย `scripts/equity_stats.py`: Sharpe · Sortino · Max Drawdown · Profit Factor · Expectancy (R) · Monte Carlo 1,000 รอบ (p95 Drawdown) · จำนวนชุดพารามิเตอร์ที่ลองทั้งหมด
4. ผลทดสอบความไวเมื่อขยับพารามิเตอร์หลัก ±10–20% — ถ้าผลพังเมื่อขยับนิดเดียวให้ตีตกทันที
5. คำตัดสินชัดว่า `ผ่านไปขั้น Sandbox` หรือ `ไม่ผ่าน` พร้อมเหตุผลตัวเลข

---

## 2. สร้างตัวเชื่อม Settrade / MT5 / Alpaca Sandbox + Pre-trade Risk Engine & Kill Switch

playbook `autonomous-trading` (ขั้น 3–4) · agent `risk-manager` + `worker` (หรือ `developer` ถ้าติดตั้ง `software-development`) · skill `autonomous-trading` (`references/broker-apis-and-risk.md`) · `position-sizing`
**ผลลัพธ์:** โมดูลเชื่อม API โหมด Sandbox/Paper ที่แยกขาดจาก Pre-trade Risk Engine · ชุดเทสต์พิสูจน์การปฏิเสธออร์เดอร์เสี่ยง · **รออนุมัติ:** กรอก API key บัญชีจริง

### ข้อมูล (ผู้ใช้กรอก)

- โบรกเกอร์ / แพลตฟอร์ม (Settrade Open API · MetaTrader 5 Python · Alpaca Trading API):
- ภาษาโปรแกรมที่ต้องการ (ค่าตั้งต้น: Python):
- เพดานความเสี่ยง: % เสี่ยงต่อไม้ · % ขาดทุนสูงสุดต่อวัน (kill switch) · ขนาดสูงสุดต่อออร์เดอร์ · จำนวนออร์เดอร์สูงสุดต่อนาที (order-rate throttle) · ช่วงเบี่ยงเบนราคาสูงสุด (price collar):
- ช่องทางแจ้งเตือนเมื่อ kill switch ทำงาน (log · LINE · อีเมล):

### ต้องมีในผลงาน

1. โครงสร้างแยก 2 ชั้นชัดเจน: Signal Generator ↔ Independent Pre-trade Risk Engine ↔ Broker Adapter (อ้าง SEC Rule 15c3-5 และ FIA Best Practices ใน `broker-apis-and-risk.md`)
2. เชื่อมต่อตามเอกสารทางการของโบรกเกอร์ที่เลือก (`developer.settrade.com` · `mql5.com` · `docs.alpaca.markets`) โดยอ่านคีย์จาก environment variable เท่านั้น และบังคับค่าเริ่มต้นเป็นโหมด Sandbox/Paper
3. Automated dry-run tests ที่พิสูจน์ว่า Risk Engine ปฏิเสธทุกกรณีต่อไปนี้: (ก) ไม่มี stop-loss (ข) ขนาดไม้เกินเพดาน `position-sizing` (ค) ราคาหลุด price collar (ง) ยิงออร์เดอร์ถี่เกิน throttle (จ) ขาดทุนสะสมรายวันชน kill switch
4. บันทึกทุกสัญญาณ ออร์เดอร์ที่ถูกบล็อก และออร์เดอร์ที่ส่งเข้า `trade-journal.csv` (`account = paper`)

---

## 3. ประเมินผล Paper Trading ≥ 30 วันทำการ และทำรายการ `รออนุมัติ` ก่อนเงินจริง

playbook `autonomous-trading` (ขั้น 4–6) · agent `risk-manager` + `reviewer` · skill `autonomous-trading` · `backtest-and-analytics` · `trade-journal`
**ผลลัพธ์:** `reviews/paper-gate-verdict.md` · เช็กลิสต์ `รออนุมัติ` สำหรับเจ้าของบัญชีตัดสินใจเองว่าจะเปิดโหมดเงินจริงหรือไม่

### ข้อมูล (ผู้ใช้กรอก)

- ไฟล์บันทึกเทรดจำลอง (`trade-journal.csv` หรือ log ของบอต) และผล backtest ที่ใช้เทียบ:
- จำนวนรอบ/วันทำการที่รัน paper trading แล้ว:
- เงินทุนจริงที่ตั้งใจเริ่ม (ถ้าผ่านเกณฑ์):

### ต้องมีในผลงาน

1. ตรวจเกณฑ์ขั้นต่ำ: รันครบ ≥ 30 วันทำการบน paper หรือยัง และรันต่อจนมี 30 ไม้หรือครบ 3 เดือน แล้วแต่อะไรถึงก่อน · ถ้ายังไม่ครบ ให้สรุปผลระหว่างทางและสถานะ `ยังไม่ครบเกณฑ์`
2. เทียบผล paper จริงกับ backtest ในช่วงเดียวกัน (win rate · Expectancy R · drawdown · slippage จริง · จำนวนครั้งที่ kill switch หรือ risk check ทำงาน)
3. ตรวจรายการความพร้อมระบบ (reconnect · idempotent order ID · log rotation · ไม่เก็บ secret ใน repo)
4. รายการ `รออนุมัติ` ให้เจ้าของบัญชีทำเอง: กรอก API key จริงในระบบความลับของเครื่อง · ยืนยันเพดานขาดทุนรายวัน/รายบัญชี · กดสลับโหมดเงินจริงด้วยขนาดเริ่มต้นเล็กสุด
