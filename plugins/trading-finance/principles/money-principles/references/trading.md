# Principle · Active trading
> Help the trader survive until there is data proving a real edge, without wiping out the account first (general principles, not trade signals or personal advice).

## What good work looks like
1. **Set loss caps per trade, per day and per account in advance, from money you can truly afford to lose.** Most day traders lose at first and many never make a net profit. About 2 in 3 copy traders lose money net. Check by eye: the plan states, in baht or as a % of the account, how much you accept losing, and does not use money needed for living costs or retirement (S1, S2, S17)
2. **Size positions from the loss cap, not from confidence, and cut size when data is uncertain or you use leverage.** Betting beyond the optimal point adds risk and can make long-run growth negative. Edge estimates are easily wrong, and borrowed money magnifies both gains and losses. Check by eye: the size bought can be worked back from the exit point and the loss cap, no single position is heavier than the limit, and there is a reason whenever margin is used (S1, S4, S5, S6)
3. **Write the loss exit before entering, and know that a stop order does not guarantee the price.** Investors tend to hold losers too long and sell winners too early. A stop order may fill far from its trigger price when the market gaps, or be shaken out by a short swing. Check by eye: the plan has an exit point before entry, and you know whether it is a stop or a stop-limit and what that does to order fills (S7, S8, S9, S10, S11)
4. **Record every trade with the reason and your emotional state, review in cycles, and judge the process, not only the outcome.** Profit is mixed with luck, and memory picks out wins. Those who once made a net profit are more likely to do so again than those who never did (S2). Check by eye: the log has the entry and exit reasons, the real result and the emotion, and there is a review summary at least every quarter (S2, S10, S11, S12)
5. **Practise with a paper account or small size first, and know that simulated results are not the same as real ones.** Heavy losses in the first months are normal. Simulated results do not pass through real order placement, may miss liquidity effects, and are designed with hindsight. Check by eye: simulated results are logged separately from real results, and the limits of the paper account are written down (S1, S2, S13)
6. **Treat technical signals as probabilities, not certainties, and test them out of sample with real costs.** A review of 95 studies reported positive results in 56, but with data-mining problems, and the in-sample profit vanished once costs were included. Tuning parameters over many rounds makes backtest results look better than they are. Check by eye: the strategy has out-of-sample results, the number of parameter sets tried, and trading costs included in the result (S14, S15, S16)
7. **Check the leader being copied and the platform before doing copy trading.** A platform listing a trader is not an endorsement, track records may not be verified, leaderboards can mislead, fees from frequent trading eat the principal, and a leader may change strategy or have a conflict of interest. Check by eye: you check the platform's licence yourself, check the track record from independent sources, know every layer of fees, set your own loss cap, and the offer has no guaranteed return (Thailand only: check with the สำนักงานคณะกรรมการกำกับหลักทรัพย์และตลาดหลักทรัพย์ (ก.ล.ต., the Thai Securities and Exchange Commission), hotline 1207, and the SEC Check First app) (S6, S17, S18, S19)
8. **Count costs and trading frequency.** Commissions, transaction taxes, and course or equipment costs eat profit. Households that trade often earn less net than the market. Check by eye: you know how much profit is needed to break even, and the total cost per month is logged (S1, S3, S15, S20)

## Common mistakes
- Moving the stop-loss point further away as the price gets close → holding a loser too long (S10, S11)
- Raising size or leverage to "win it back" → higher risk of wiping out the account, and borrowed money can make losses exceed the principal (S1, S4, S6)
- Using a backtest tuned until it looks good as proof of an edge → live results decay (S14, S16)
- Believing that a copied trader shown at the top of a platform has been vetted → a misreading (S6)
- Counting paper-account results as real results → overestimating your ability (S13)
- Not keeping a log → you remember only the wins and cannot fix repeated mistakes (S11, S12)

## Use with
skills: `position-sizing` · `trade-journal` · `technical-signals` · `market-watch` · playbook: `pre-trade` · `trade-review`

## Sources (checked 2026-11-27)
- S1 · Day Trading: Your Dollars at Risk, U.S. Securities and Exchange Commission (SEC) · https://www.sec.gov/investor/pubs/daytips.htm · Principles 1, 2, 5, 8
- S2 · A study of Taiwanese day traders' skill 2535–2549 (Barber, Lee, Liu, Odean) · https://faculty.haas.berkeley.edu/odean/papers/day%20traders/Day%20Trading%20Skill%20110523.pdf · Principles 1, 4, 5 (net profit 13–15%; those who kept it up were under 1%)
- S3 · Just How Much Do Individual Investors Lose by Trading?, Review of Financial Studies 2009 · https://faculty.haas.berkeley.edu/odean/papers%20current%20versions/justhowmuchdoindividualinvestorslose_rfs_2009.pdf · Principle 8
- S4 · Good and bad properties of the Kelly criterion (MacLean, Thorp, Ziemba) · https://www.stat.berkeley.edu/~aldous/157/Papers/Good_Bad_Kelly.pdf · Principle 2
- S5 · The Kelly Criterion in Blackjack, Sports Betting and the Stock Market (Thorp) · https://sites.oxy.edu/lengyel/M330/thorp/paper.htm · Principle 2
- S6 · Online Imitative Trading Practices: Copy, Mirror, Social Trading, International Organization of Securities Commissions (IOSCO), พ.ค. 2568 · https://www.iosco.org/library/pubdocs/pdf/IOSCOPD793.pdf · Principles 1, 2, 7
- S7 · Investor Bulletin: Stop, Stop-Limit, Trailing Stop, U.S. SEC · https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-stop-stop-limit-trailing-stop · Principle 3
- S8 · Stop orders: factors to consider, Financial Industry Regulatory Authority (FINRA) · https://finra.org/investors/insights/stop-orders-factors-consider-during-volatile-markets · Principle 3
- S9 · When do stop-loss rules stop losses? (Kaminski & Lo) · https://dspace.mit.edu/handle/1721.1/114876 · Principle 3 (the result depends on the data frequency used to measure it)
- S10 · Are Investors Reluctant to Realize Their Losses? (Odean 1998) · https://faculty.haas.berkeley.edu/odean/papers/disposition/disposition.html · Principles 3, 4
- S11 · Improving investment decisions through better decision governance, Chartered Financial Analyst (CFA) Institute · https://blogs.cfainstitute.org/blog/2015/04/29/improving-investment-decisions-through-better-decision-governance/ · Principles 3, 4
- S12 · How to Measure Your Success as an Investor, CFA Institute · https://rpc.cfainstitute.org/blogs/enterprising-investor/2014/how-to-measure-your-success-as-an-investor · Principle 4
- S13 · 17 CFR 4.41 (the simulated-results warning statement), Cornell Legal Information Institute · https://www.law.cornell.edu/cfr/text/17/4.41 · Principle 5
- S14 · What do we know about the profitability of technical analysis? (Park & Irwin 2007) · https://econpapers.repec.org/RePEc:bla:jecsur:v:21:y:2007:i:4:p:786-826 · Principle 6 (56 of 95)
- S15 · Technical trading revisited (Bajgrowicz & Scaillet 2012) · https://ideas.repec.org:443/a/eee/jfinec/v106y2012i3p473-491.html · Principles 6, 8
- S16 · The Probability of Backtest Overfitting (Bailey, Borwein, López de Prado, Zhu) · https://papers.ssrn.com/abstract=2326253 · Principle 6
- S17 · Risky business: Contract for Difference (CFD) issuers' distribution practices (Report 828), Australian Securities and Investments Commission (ASIC), ม.ค. 2569 · https://download.asic.gov.au/media/tq0he35c/rep828-published-20-january-2026.pdf · Principles 1, 7 (66.53% of copy traders lost net)
- S18 · เล่าให้รู้กับ ก.ล.ต. (28–31 พ.ค. 2569), ก.ล.ต. · https://www.sec.or.th/TH/Template3/Articles/2569/280569.pdf · Principle 7
- S19 · Thai ScamCenter สัญญาณเตือนหลอกลงทุน, ก.ล.ต. · https://www.sec.or.th/TH/Pages/SCAMCENTER-01-01.aspx · Principle 7
- S20 · Trading Is Hazardous to Your Wealth (Barber & Odean 2000) · https://faculty.haas.berkeley.edu/odean/papers/returns/returns.html · Principle 8
