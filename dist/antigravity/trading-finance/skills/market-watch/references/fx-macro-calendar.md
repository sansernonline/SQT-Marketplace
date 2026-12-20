# Macro events for FX, gold and indices

Use when the user trades FX, gold or index CFDs and asks which scheduled events can move price this week, or when to avoid holding through news. Thai stock news stays in [news-impact.md](news-impact.md). General information, not investment advice.

Contents: 1 The 4 events · 2 Dates on file · 3 Thai time · 4 What to do around an event · 5 Where to check

## 1 · The 4 events that matter most

| Event | Who publishes | How often | What moves | Release time |
|---|---|---|---|---|
| FOMC rate decision (Federal Open Market Committee, the US Federal Reserve's rate-setting meeting) | Federal Reserve | 8 scheduled meetings a year, each 2 days; statement on day 2 | USD pairs, gold, US indices | statement **2:00 p.m. US Eastern** (Fed press release of 2026-10-28, viewed 2026-11-29) |
| NFP (Nonfarm Payrolls, in the Employment Situation report) | US Bureau of Labor Statistics (BLS) | monthly, usually the first Friday | USD pairs, gold | 8:30 a.m. US Eastern (รอยืนยัน · agent: bls.gov blocked automated reads 2026-11-29; open the BLS release schedule in a browser) |
| US CPI (Consumer Price Index) | BLS | monthly | USD pairs, gold, US indices | 8:30 a.m. US Eastern (รอยืนยัน · same as above) |
| Thai policy rate (ประชุม กนง., Monetary Policy Committee) | Bank of Thailand (ธปท.) | 6 meetings a year, plus special meetings if needed | USDTHB, Thai bank shares, SET50 | announced on the meeting day; minutes 2 weeks later (ธปท. MPC page, viewed 2026-11-29). Hour not stated on that page (รอยืนยัน) |

Other central banks (European Central Bank, Bank of Japan, Bank of England) matter for their own pairs. Take their dates from their own sites; they were not opened this round.

## 2 · Dates on file (checked 2026-11-29)

Re-check before using: the Fed says each date is tentative until confirmed at the meeting before it, and ธปท. can add special meetings.

**FOMC** (Federal Reserve calendar page, last updated 2026-11-18)

| Year | Meetings (2 days each; decision on the second day) |
|---|---|
| 2026, still ahead | Dec 8–9 (with economic projections) |
| 2027 | Jan 26–27 · Mar 16–17 · Apr 27–28 · Jun 8–9 · Jul 27–28 · Sep 14–15 · Oct 26–27 (the page also labels this "Monetary Policy Strategy Meeting") · Nov 16–17 |

The 2027 list on the page has no December meeting and a note that the next meeting is Jan 25–26, 2028. That differs from the usual pattern; re-read the page before relying on it (รอยืนยัน).

**กนง. (ธปท. schedule page)**

| Year | Decision days (all Wednesdays) |
|---|---|
| 2569 (2026), still ahead | 23 ธ.ค. 2569 |
| 2570 (2027) | 3 มี.ค. · 28 เม.ย. · 23 มิ.ย. · 25 ส.ค. · 27 ต.ค. · 22 ธ.ค. |

The current policy rate is not stored here. Read it on the ธปท. MPC page (https://www.bot.or.th/th/our-roles/monetary-policy/mpc-meeting.html) or in the latest press release. If you cannot open it, say so and mark it (รอยืนยัน · ภายนอก: ธปท.). The last decision date on file is 28 ต.ค. 2569.

## 3 · Converting to Thai time

Thailand is UTC+7 and has no daylight saving. US Eastern time is UTC−4 in summer (EDT) and UTC−5 in winter (EST). The US switch dates move each year; check them for the week in question.

| US Eastern time | Thai time in US summer (EDT) | Thai time in US winter (EST) |
|---|---|---|
| 8:30 a.m. (NFP, CPI) | 19:30 same day | 20:30 same day |
| 2:00 p.m. (FOMC statement) | 01:00 next day | 02:00 next day |

`ตัวอย่าง` FOMC Dec 8–9, 2026 falls in US winter, so the statement comes at about 02:00 Thai time on 10 Dec 2026.

MetaTrader charts show broker **server time**, which is neither Thai nor US time. Convert using the broker's stated server offset.

## 4 · What to do around an event

1. List the week's events from section 5 sources on Friday or Sunday, beside the `week-ahead` list in [news-impact.md](news-impact.md).
2. For each open or planned trade, decide one of: close before · hold with the planned stop · do not enter until after. Write the choice in the journal `notes`.
3. Expect a wider spread and slippage in the minutes around the release and at the daily rollover. Size with the real spread at that time ([position-sizing/references/forex-cfd-crypto.md](../../position-sizing/references/forex-cfd-crypto.md) section 4).
4. A stop can be skipped in a fast move. If holding through, plan for 1.5–2 times the normal loss (same rule as a weekend gap in that file).
5. A prop-firm account may ban trading near news. Read the firm's rule and its time window before the event.
6. Judge the result against the forecast, not the previous figure. The first move after a release often reverses; this skill does not predict direction.

## 5 · Where to check

| Need | Official source |
|---|---|
| FOMC dates, statements, minutes | Federal Reserve FOMC calendar page |
| NFP and CPI release dates | BLS release schedule pages (Employment Situation · CPI) |
| กนง. dates, results, minutes | ธปท. MPC meeting page |
| All of these in one list inside the platform | MT5 Toolbox → **Calendar** tab: release time, priority, actual, forecast and previous values for over 600 indicators of 15 large economies (MT5 help, viewed 2026-11-29). Times follow the platform clock; confirm key dates against the official pages above |

Third-party calendars (broker sites, news portals) are convenient, but they are second-hand. When one disagrees with the official page, the official page wins.

## Sources

- [Federal Reserve · Meeting calendars, statements and minutes](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) · viewed 2026-11-29
- [Federal Reserve · FOMC statement press release 2026-10-28 ("For release at 2:00 p.m. EDT")](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm) · viewed 2026-11-29
- [ธปท. · การประชุม กนง. กำหนดการ 2569 และ 2570](https://www.bot.or.th/th/our-roles/monetary-policy/mpc-meeting.html) · viewed 2026-11-29
- [ธปท. · ผลการประชุม กนง. 28 ต.ค. 2569](https://www.bot.or.th/th/news-and-media/news/mpc/news-20261028-5FWvBPSf.html) · viewed 2026-11-29
- [MetaTrader 5 help · Fundamental analysis and Economic Calendar](https://www.metatrader5.com/en/terminal/help/charts_analysis/fundamental) · viewed 2026-11-29
- [BLS · Employment Situation schedule](https://www.bls.gov/schedule/news_release/empsit.htm) and [CPI schedule](https://www.bls.gov/schedule/news_release/cpi.htm) · not readable by script on 2026-11-29 (HTTP 403); times above are รอยืนยัน
