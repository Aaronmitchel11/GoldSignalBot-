# GoldSignalBot Setup Logic

MARKET:

- Micro Gold Futures (MGC)

- SHORT ONLY

STEP 1 — HIGH EXHAUSTION

Wait for highs to be created.

Conditions:

- Daily highs / local highs tested 2–4 times

- Highs fail to continue higher

- Market shows exhaustion

Examples:

- Equal highs

- Multiple wick rejections

- Failed breakout attempts

STEP 2 — BOS CONFIRMATION

Entry only after:

5m candle CLOSES lower than previous structure.

Must confirm downside BOS.

No entry before candle close.

STEP 3 — TARGET LOGIC

PRIMARY TARGET:

If VWAP below price:

Target VWAP.

SECONDARY TARGET:

If price continues lower after VWAP:

Target 30m FVG.

If VWAP already broken:

Aim directly to nearest 30m FVG below.

STEP 4 — STOP LOSS

Place stop above:

Recent highs before BOS.

STEP 5 — RISK

Preferred:

3–5 micros.

Target RR:

1.2 – 1.5 minimum.

STEP 6 — ALERT

Trigger:

HIGH EXHAUSTION +

5m BOS +

VWAP/FVG TARGET VALID