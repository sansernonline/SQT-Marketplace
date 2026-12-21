<!-- สร้างโดย scripts/diagrams/pages.py · แก้ที่สคริปต์ ไม่แก้ที่นี่ -->

# trading-finance

วางแผนเงิน ดูพอร์ต และเทรดอย่างมีวินัย ไม่ชี้นำ

agent 5 · skill 27 (ของ plugin 14 · ของกลางจาก superuser 13) · คำสั่ง 0 · playbook 14 · ส่งงานต่อให้ —

[← ทุก plugin](../README.md) · ต้นฉบับ: [`plugins/trading-finance/`](../../../plugins/trading-finance/)

## แผนผัง plugin

เรื่องเข้ามาทางไหน ไปถึง agent ไหน ใช้ skill อะไร

![แผนผัง plugin](map.png)

## SuperUser ทำงานอย่างไร

หัวหน้าทีมรับงาน → จัดขนาด → แจกงาน → ตรวจซ้ำจนผ่าน → ส่งมอบ → เรียนรู้

![SuperUser ขั้น 1 intake](flow/1-intake.png)

![SuperUser ขั้น 2 size](flow/2-size.png)

![SuperUser ขั้น 3 loop](flow/3-loop.png)

![SuperUser ขั้น 4 decide](flow/4-decide.png)

![SuperUser ขั้น 5 learn](flow/5-learn.png)

![SuperUser ขั้น 6 modules](flow/6-modules.png)

## playbook ทั้งหมด

| playbook | ทำอะไร | ขั้น |
|---|---|---|
| [`autonomous-trading`](#pb-autonomous-trading) | สร้างและทดสอบระบบเทรดอัตโนมัติ | 6 |
| [`ea-check`](#pb-ea-check) | ตรวจ EA และบอตเทรดก่อนใช้เงินจริง | 6 |
| [`fund-bond-pick`](#pb-fund-bond-pick) | shortlist funds, bonds or deposits for one sum | 6 |
| `learn-from-session` | เรียนรู้จากงานที่ผ่านมา (เหมือนต้นฉบับกลาง ดูที่ [`superuser`](../superuser/README.md)) | 7 |
| [`market-watch`](#pb-market-watch) | set up a watchlist with news and price alerts | 6 |
| [`money-plan`](#pb-money-plan) | วางแผนการเงินส่วนตัว | 5 |
| [`portfolio-check`](#pb-portfolio-check) | เช็กพอร์ตลงทุน | 5 |
| [`pre-trade`](#pb-pre-trade) | เตรียมก่อนเทรด | 6 |
| [`review`](#pb-review) | ตรวจงานก่อนส่ง | 8 |
| [`scam-check`](#pb-scam-check) | เช็กว่าโดนหลอกไหม | 4 |
| [`tax-season`](#pb-tax-season) | ภาษีประจำปี | 5 |
| `team-project` | งานใหญ่หลายวัน คนกับ agent ร่วมทีม (เหมือนต้นฉบับกลาง ดูที่ [`superuser`](../superuser/README.md)) | 9 |
| [`trade-review`](#pb-trade-review) | ทบทวนการเทรด | 5 |
| [`unattended-run`](#pb-unattended-run) | ให้ทำงานยาวเอง | 7 |

<a id="pb-autonomous-trading"></a>

### สร้างและทดสอบระบบเทรดอัตโนมัติ · `autonomous-trading`

![สร้างและทดสอบระบบเทรดอัตโนมัติ](playbooks/autonomous-trading.png)

<a id="pb-ea-check"></a>

### ตรวจ EA และบอตเทรดก่อนใช้เงินจริง · `ea-check`

![ตรวจ EA และบอตเทรดก่อนใช้เงินจริง](playbooks/ea-check.png)

<a id="pb-fund-bond-pick"></a>

### shortlist funds, bonds or deposits for one sum · `fund-bond-pick`

![shortlist funds, bonds or deposits for one sum](playbooks/fund-bond-pick.png)

<a id="pb-market-watch"></a>

### set up a watchlist with news and price alerts · `market-watch`

![set up a watchlist with news and price alerts](playbooks/market-watch.png)

<a id="pb-money-plan"></a>

### วางแผนการเงินส่วนตัว · `money-plan`

![วางแผนการเงินส่วนตัว](playbooks/money-plan.png)

<a id="pb-portfolio-check"></a>

### เช็กพอร์ตลงทุน · `portfolio-check`

![เช็กพอร์ตลงทุน](playbooks/portfolio-check.png)

<a id="pb-pre-trade"></a>

### เตรียมก่อนเทรด · `pre-trade`

![เตรียมก่อนเทรด](playbooks/pre-trade.png)

<a id="pb-review"></a>

### ตรวจงานก่อนส่ง · `review`

![ตรวจงานก่อนส่ง](playbooks/review.png)

<a id="pb-scam-check"></a>

### เช็กว่าโดนหลอกไหม · `scam-check`

![เช็กว่าโดนหลอกไหม](playbooks/scam-check.png)

<a id="pb-tax-season"></a>

### ภาษีประจำปี · `tax-season`

![ภาษีประจำปี](playbooks/tax-season.png)

<a id="pb-trade-review"></a>

### ทบทวนการเทรด · `trade-review`

![ทบทวนการเทรด](playbooks/trade-review.png)

<a id="pb-unattended-run"></a>

### ให้ทำงานยาวเอง · `unattended-run`

![ให้ทำงานยาวเอง](playbooks/unattended-run.png)
