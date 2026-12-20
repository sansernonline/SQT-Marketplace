# Thai charts · data-analysis section 5

Open this when the report needs a chart. Moved from `SKILL.md` without changes.

## 5 · Charts: 1 figure, 1 message

- The chart title is a finding with a number, not a column name · the axis always states the unit (baht · million baht · % of total) · bar charts start the axis at 0.
- For months with incomplete data, leave a gap in the line and do not draw through it. Under the figure, say which month was skipped and why.
- Fonts: **Sarabun** has Thai, Latin and digits in one file · **Noto Sans Thai** has Thai letters only, so digits and Latin show as boxes unless you add a second font to catch them (both are under the SIL Open Font License: OFL). Put the font files beside the script and do not rely on fonts on the machine.
- **Use matplotlib 3.11 or later.** This version added complex text layout with libraqm. Earlier versions place tone marks on top of the upper vowels.

| matplotlib | Result on the words "เพิ่ม ที่ ปี่ ญี่ปุ่น" (ตรวจจริง 2026-10-23) |
|---|---|
| 3.10.6 | Sarabun · Noto Sans Thai · Tahoma · Leelawadee lose the tone mark when there is an upper vowel ("เพิ่ม" becomes "เพิม") · TH SarabunPSK shows correctly |
| 3.11.2 | All the fonts above show correctly |

```python
import matplotlib
matplotlib.use("Agg")                                   # no display needed
import matplotlib.pyplot as plt
from matplotlib import font_manager

FONT = "fonts/Sarabun-Regular.ttf"                      # font file sits beside the script, not on the machine
font_manager.fontManager.addfont(FONT)
plt.rcParams["font.family"] = [font_manager.FontProperties(fname=FONT).get_name(), "DejaVu Sans"]
plt.rcParams["pdf.fonttype"] = 42                       # PDF embeds the font as TrueType
fig, ax = plt.subplots(figsize=(8, 4.5))
ax.plot(months, share_pct, marker="o")
ax.set_title("สัดส่วนยอดขายออนไลน์เพิ่มจาก 36% (2567) เป็น 48% (2568)")   # title = the finding [F1]
ax.set_ylabel("สัดส่วนออนไลน์ (% ของยอดขายรวม)")          # the unit is on the axis
ax.set_ylim(0, 100)
fig.savefig("chart-f1.png", dpi=200, bbox_inches="tight")
```

The second font `"DejaVu Sans"` catches characters the first font lacks (needed when you use Noto Sans Thai). A PNG at 200 dpi is enough for Word. Always open the image and look at it before sending, and zoom in on words where a tone mark stacks on a vowel.
