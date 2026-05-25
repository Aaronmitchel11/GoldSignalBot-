"use client"

import { useEffect, useState } from "react"
import { detectSignal } from "../engine/signalEngine"
import { buildDashboardSignal } from "../engine/dashboardBuilder"
import { exampleMarketData } from "../market/marketData"
import { useChartData } from "../hooks/useChartData"

const IS_CREATOR_MODE = true

export default function Home() {
  const [logo, setLogo] = useState<string | null>(null)
  const { candles, loading } = useChartData()

  const chartCandles = candles.slice(-60)
  const latestCandle = chartCandles.length > 0 ? chartCandles[chartCandles.length - 1] : null

  const maxHigh =
    chartCandles.length > 0
      ? Math.max(...chartCandles.map((candle) => candle.high))
      : 1

  const minLow =
    chartCandles.length > 0
      ? Math.min(...chartCandles.map((candle) => candle.low))
      : 0

  const priceRange = maxHigh - minLow || 1

  useEffect(() => {
    const savedLogo = localStorage.getItem("dreamCatcherLogo")

    if (savedLogo) {
      setLogo(savedLogo)
    }
  }, [])

  const signal = detectSignal(
    exampleMarketData.failedHighTests,
    exampleMarketData.bosClose,
    exampleMarketData.previousCandleLows,
    exampleMarketData.currentPrice,
    exampleMarketData.vwap,
    exampleMarketData.fvgPrice,
    exampleMarketData.stop
  )

  const dashboard = buildDashboardSignal(signal)

  function handleLogoUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    const reader = new FileReader()

    reader.onload = () => {
      const imageData = reader.result as string

      localStorage.setItem("dreamCatcherLogo", imageData)

      setLogo(imageData)
    }

    reader.readAsDataURL(file)
  }

  const alerts = [
    {
      time: "8:31 PM",
      direction: "SHORT",
      entry: "4496.00",
      target: "4477.00",
      rr: "1:2.92",
      confidence: "70%",
      status: "ACTIVE",
    },
    {
      time: "6:15 PM",
      direction: "SHORT",
      entry: "4502.00",
      target: "4483.00",
      rr: "1:1.90",
      confidence: "78%",
      status: "HIT TARGET",
    },
    {
      time: "4:02 PM",
      direction: "SHORT",
      entry: "4508.00",
      target: "4489.00",
      rr: "1:1.90",
      confidence: "82%",
      status: "HIT TARGET",
    },
  ]

  return (
    <main className="page">
      <style>{styles}</style>

      <header className="topbar">
        <label className="logoUpload">
          {logo ? (
            <img src={logo} alt="Dream Catcher Logo" className="logoImage" />
          ) : (
            <span className="uploadText">UPLOAD CREATOR LOGO</span>
          )}

          {IS_CREATOR_MODE && (
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              style={{ display: "none" }}
            />
          )}
        </label>

        <div className="topActions">
          <div className="statusPill">● LIVE</div>
          <div className="marketPill">MGC ONLY</div>
        </div>
      </header>

      <section className="mainGrid">
        <div className="panel signalPanel">
          <PanelTitle title="SIGNAL CORE" />

          <div className="signalBody">
            <div className="signalBadge">SHORT_SIGNAL</div>

            <Metric label="MARKET" value={dashboard.market} />
            <Metric label="ENTRY" value={dashboard.entry.toFixed(2)} />
            <Metric label="STOP" value={dashboard.stop.toFixed(2)} />
            <Metric label="TARGET" value={dashboard.target.toFixed(2)} />

            <Divider />

            <Metric label="RISK POINTS" value={dashboard.riskPoints.toFixed(2)} />
            <Metric label="REWARD POINTS" value={dashboard.rewardPoints.toFixed(2)} />
            <Metric label="RISK/REWARD" value={`1:${dashboard.riskReward.toFixed(2)}`} green />

            <Divider />

            <Metric label="SUGGESTED MICROS" value={dashboard.micros} />
            <Metric label="DOLLAR RISK" value={`$${dashboard.dollarRisk}`} red />
            <Metric label="DOLLAR REWARD" value={`$${dashboard.dollarReward}`} green />
            <Metric label="CONFIDENCE" value={`${dashboard.confidence}%`} green />
          </div>
        </div>

        <div className="panel chartPanel">
          <PanelTitle title="LIVE CHART CHAMBER" />

          <div className="chartHeader">
            <div>
              <div className="chartName">MGC · 5m · ProjectX</div>

              {latestCandle && (
                <div className="ohlcLine">
                  O {latestCandle.open} &nbsp; H {latestCandle.high} &nbsp; L{" "}
                  {latestCandle.low} &nbsp; C {latestCandle.close}
                </div>
              )}
            </div>

            <div className="chartStatus">
              {loading ? "SYNCING" : `${chartCandles.length} CANDLES`}
            </div>
          </div>

          <div className="chartBox">
            {loading ? (
              <div className="loading">Loading ProjectX candles...</div>
            ) : (
              <>
                <div className="priceLabel high">{maxHigh.toFixed(1)}</div>
                <div className="priceLabel low">{minLow.toFixed(1)}</div>

                <div className="targetLine"></div>
                <div className="entryLine"></div>
                <div className="stopLine"></div>

                {chartCandles.map((candle, index) => {
                  const candleCount = chartCandles.length
                  const x =
                    candleCount <= 1
                      ? 50
                      : (index / (candleCount - 1)) * 94 + 3

                  const highY = ((maxHigh - candle.high) / priceRange) * 82 + 8
                  const lowY = ((maxHigh - candle.low) / priceRange) * 82 + 8
                  const openY = ((maxHigh - candle.open) / priceRange) * 82 + 8
                  const closeY = ((maxHigh - candle.close) / priceRange) * 82 + 8

                  const bodyTop = Math.min(openY, closeY)
                  const bodyHeight = Math.max(Math.abs(openY - closeY), 1.4)

                  const bullish = candle.close >= candle.open

                  return (
                    <div key={candle.time} className="candle" style={{ left: `${x}%` }}>
                      <div
                        className="wick"
                        style={{
                          top: `${highY}%`,
                          height: `${lowY - highY}%`,
                        }}
                      ></div>

                      <div
                        className={bullish ? "body bullish" : "body bearish"}
                        style={{
                          top: `${bodyTop}%`,
                          height: `${bodyHeight}%`,
                        }}
                      ></div>
                    </div>
                  )
                })}

                <div className="chartFooter">
                  <span>LIVE PROJECTX FEED</span>
                  <span>{latestCandle ? latestCandle.time : "NO DATA"}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="bottomGrid">
        <div className="panel">
          <PanelTitle title="MARKET STRUCTURE CHECKLIST" />

          <div className="checklist">
            {(dashboard.reason ?? [
              "High exhaustion detected",
              "5m bearish BOS confirmed",
              "30m FVG target below",
            ]).map((item) => (
              <div className="checkItem" key={item}>
                <span className="checkBox">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <PanelTitle title="ALERT HISTORY" />

          <div className="tableWrap">
            <table>
              <thead>
                <tr>
                  {["TIME", "DIRECTION", "ENTRY", "TARGET", "RR", "CONFIDENCE", "STATUS"].map(
                    (head) => (
                      <th key={head}>{head}</th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {alerts.map((alert) => (
                  <tr key={alert.time}>
                    <td>{alert.time}</td>
                    <td className="green">{alert.direction}</td>
                    <td>{alert.entry}</td>
                    <td>{alert.target}</td>
                    <td>{alert.rr}</td>
                    <td>{alert.confidence}</td>
                    <td className="green">{alert.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}

function PanelTitle({ title }: { title: string }) {
  return <div className="panelTitle">{title}</div>
}

function Metric({
  label,
  value,
  green,
  red,
}: {
  label: string
  value: string | number
  green?: boolean
  red?: boolean
}) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong className={green ? "green" : red ? "red" : ""}>{value}</strong>
    </div>
  )
}

function Divider() {
  return <div className="divider" />
}

const styles = `
* {
  box-sizing: border-box;
}

.page {
  min-height: 100vh;
  background:
    radial-gradient(circle at top center, rgba(34,255,85,.08), transparent 28%),
    linear-gradient(180deg, #050606, #000);
  color: #f4f4f5;
  padding: 14px;
  font-family: Inter, SF Pro Display, Arial, sans-serif;
}

.topbar {
  border: 1px solid #3f444c;
  background: linear-gradient(180deg, rgba(10,14,14,.98), rgba(0,0,0,.98));
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  box-shadow: 0 0 30px rgba(34,255,85,.04);
}

.logoUpload {
  min-height: 82px;
  min-width: 260px;
  display: flex;
  align-items: center;
  cursor: pointer;
  border: 1px solid transparent;
  transition: .2s ease;
}

.logoUpload:hover {
  border-color: rgba(34,255,85,.25);
  box-shadow: 0 0 24px rgba(34,255,85,.12);
}

.logoImage {
  max-height: 78px;
  max-width: 300px;
  object-fit: contain;
}

.uploadText {
  color: #71717a;
  letter-spacing: 2px;
  font-size: 12px;
}

.topActions {
  display: flex;
  gap: 10px;
}

.statusPill,
.marketPill {
  border: 1px solid #22ff55;
  color: #22ff55;
  padding: 12px 24px;
  font-weight: 800;
  letter-spacing: 1px;
  background: rgba(34,255,85,.04);
  transition: .2s ease;
}

.marketPill {
  color: #d4d4d8;
  border-color: #3f444c;
}

.statusPill:hover,
.marketPill:hover {
  box-shadow: 0 0 24px rgba(34,255,85,.28);
}

.mainGrid {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 14px;
}

.bottomGrid {
  display: grid;
  grid-template-columns: 1fr 1.45fr;
  gap: 14px;
  margin-top: 14px;
}

.panel {
  border: 1px solid #3f444c;
  background:
    linear-gradient(180deg, rgba(12,16,16,.92), rgba(2,3,3,.98));
  box-shadow: inset 0 0 30px rgba(255,255,255,.015);
  transition: .2s ease;
}

.panel:hover {
  border-color: rgba(34,255,85,.35);
  box-shadow: 0 0 34px rgba(34,255,85,.07);
}

.panelTitle {
  border-bottom: 1px solid #3f444c;
  padding: 13px 18px;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 2px;
  color: #f4f4f5;
  background: rgba(255,255,255,.015);
}

.panelTitle:hover {
  color: #22ff55;
  text-shadow: 0 0 12px rgba(34,255,85,.45);
}

.signalBody {
  padding: 22px;
}

.signalBadge {
  color: #22ff55;
  font-size: 34px;
  font-weight: 900;
  margin-bottom: 18px;
  text-shadow: 0 0 18px rgba(34,255,85,.45);
  letter-spacing: 1px;
}

.metric {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid rgba(255,255,255,.12);
  padding: 10px 0;
  font-size: 13px;
  letter-spacing: .8px;
}

.metric strong {
  text-align: right;
  font-weight: 800;
}

.divider {
  height: 18px;
}

.green {
  color: #22ff55;
}

.red {
  color: #ff3b3b;
}

.chartHeader {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 18px 18px 0;
}

.chartName {
  font-size: 13px;
  color: #d4d4d8;
}

.ohlcLine {
  color: #22ff55;
  font-size: 13px;
  margin-top: 8px;
  font-weight: 700;
}

.chartStatus {
  border: 1px solid #3f444c;
  padding: 7px 12px;
  font-size: 11px;
  color: #22ff55;
  letter-spacing: 1px;
}

.chartBox {
  height: 445px;
  margin: 16px 18px 18px;
  border: 1px solid #16202a;
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px),
    #020403;
  background-size: 70px 46px;
}

.loading {
  color: #71717a;
  padding: 24px;
}

.candle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 8px;
  transform: translateX(-50%);
}

.wick {
  position: absolute;
  left: 3px;
  width: 2px;
  background: rgba(255,255,255,.7);
}

.body {
  position: absolute;
  left: 0;
  width: 8px;
}

.bullish {
  background: #22ff55;
  box-shadow: 0 0 8px rgba(34,255,85,.45);
}

.bearish {
  background: #f4f4f5;
}

.stopLine,
.entryLine,
.targetLine {
  position: absolute;
  right: 0;
  height: 1px;
  left: 0;
}

.stopLine {
  top: 24%;
  background: rgba(255,59,59,.75);
}

.entryLine {
  top: 48%;
  background: rgba(255,255,255,.65);
}

.targetLine {
  bottom: 19%;
  background: rgba(34,255,85,.72);
}

.priceLabel {
  position: absolute;
  right: 10px;
  font-size: 11px;
  color: #71717a;
  z-index: 2;
}

.priceLabel.high {
  top: 8px;
}

.priceLabel.low {
  bottom: 28px;
}

.chartFooter {
  position: absolute;
  bottom: 10px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #71717a;
}

.checklist {
  padding: 22px;
}

.checkItem {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 18px;
  font-size: 13px;
  letter-spacing: .8px;
  transition: .2s ease;
}

.checkItem:hover {
  color: #22ff55;
  transform: translateX(4px);
}

.checkBox {
  border: 1px solid #22ff55;
  color: #22ff55;
  padding: 0 5px;
  box-shadow: 0 0 12px rgba(34,255,85,.15);
}

.tableWrap {
  overflow-x: auto;
}

table {
  width: 100%;
  min-width: 700px;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid rgba(255,255,255,.14);
  padding: 13px;
  text-align: center;
  font-size: 13px;
}

th {
  color: #d4d4d8;
  font-weight: 800;
  letter-spacing: 1px;
}

tbody tr {
  transition: .2s ease;
}

tbody tr:hover {
  background: rgba(34,255,85,.06);
}

@media (max-width: 900px) {
  .topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .mainGrid,
  .bottomGrid {
    grid-template-columns: 1fr;
  }

  .topActions {
    width: 100%;
    justify-content: space-between;
  }

  .chartBox {
    height: 320px;
  }
}
`