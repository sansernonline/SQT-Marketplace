# Official broker APIs & institutional pre-trade risk controls · autonomous-trading

All links and capabilities verified from official documentation on `2026-12-21`. Re-check live fee schedules and broker eligibility before live deployment.

## 1 · Official Broker APIs with Sandbox / Paper Trading

| Market | Platform | Official Docs | SDK / Transport | Paper / Sandbox Mode | Notes |
|---|---|---|---|---|---|
| Thailand SET & TFEX | **Settrade Open API** | `https://developer.settrade.com` | Official Python SDK (`settrade-v2`), VBA, AmiBroker | Dedicated **Sandbox Environment** with simulated data | Requires account at a participating Thai broker (e.g. Pi, Phillip) + App ID/Secret via Streaming |
| Global Forex / CFD / Indices | **MetaTrader 5 Python** | `https://www.mql5.com/en/docs/integration/python_metatrader5` | `pip install MetaTrader5` + local MT5 terminal | Free broker **Demo Accounts** on live feeds | Python package requires Windows with MT5 desktop terminal running |
| US Stocks / Options / Crypto | **Alpaca Trading API** | `https://docs.alpaca.markets/docs/trading-api` | `alpaca-py` (REST + WebSocket) | Free global **Paper Trading API** (`paper=True`) | Same code moves paper → live by swapping keys & endpoint |

## 2 · Mandatory Pre-Trade Risk Architecture (SEC Rule 15c3-5 & FIA Best Practices)

Derived from **SEC Rule 15c3-5 (Market Access Rule)** (`https://www.sec.gov/`) and **FIA Best Practices for Automated Trading Risk Controls and System Safeguards** (`https://www.fia.org/`, checked `2026-12-21`):

1. **Direct & independent control:** risk checks run in a dedicated Risk Gate module outside strategy logic; strategy parameters cannot override or raise limits.
2. **Pre-trade hard blocks (checked on every order before API submit):**
   - **Capital / credit ceiling:** reject orders pushing total gross or net exposure above the owner's hard limit.
   - **Erroneous-order ("fat-finger") & price-collar check:** reject orders whose quantity exceeds `max_order_qty` or whose limit price deviates beyond ±X% from live NBBO / last trade.
   - **Stop-loss enforcement:** reject any entry order lacking a valid stop distance (`position-sizing`).
   - **Order-rate throttle:** cap max orders per minute and duplicate-order bursts (prevents runaway loops).
3. **Multi-tier Kill Switch (last-resort circuit breaker):**
   - Triggered automatically on daily realized+unrealized loss ≥ `max_daily_loss`, consecutive API errors, or feed staleness > threshold.
   - Action: cancel all open working orders, block new risk-increasing orders, alert owner, and log full state. Note per FIA guidance: a kill switch supplements (never replaces) pre-trade limits and must handle open hedges safely.
4. **Immutable audit trail & reconciliation:** log every signal, pre-trade check pass/reject, broker order ID, fill price, slippage vs signal price, and end-of-day broker position reconciliation.
