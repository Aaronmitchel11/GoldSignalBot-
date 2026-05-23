"use client"

import { useEffect, useState } from "react"
import { detectSignal } from "../engine/signalEngine"
import { buildDashboardSignal } from "../engine/dashboardBuilder"
import { exampleMarketData } from "../market/marketData"

const IS_CREATOR_MODE = true

export default function Home() {
  const [logo, setLogo] = useState<string | null>(null)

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
    { time: "8:31 PM", direction: "SHORT", entry: "4496.00", target: "4477.00", rr: "1:2.92", confidence: "70%", status: "ACTIVE" },
    { time: "6:15 PM", direction: "SHORT", entry: "4502.00", target: "4483.00", rr: "1:1.90", confidence: "78%", status: "HIT TARGET" },
    { time: "4:02 PM", direction: "SHORT", entry: "4508.00", target: "4489.00", rr: "1:1.90", confidence: "82%", status: "HIT TARGET" },
  ]

  return (
    <main className="page">
      <style>{styles}</style>

      <header className="topbar">
        <div className="brandArea">
          {IS_CREATOR_MODE ? (
            <label className="logoUpload">
              {logo ? (
                <img src={logo} alt="Dream Catcher Logo" className="logoImage" />
              ) : (
                <span className="uploadText">UPLOAD CREATOR LOGO</span>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                style={{ display: "none" }}
              />
            </label>
          ) : (
            logo && <img src={logo} alt="Dream Catcher Logo" className="logoImage" />
          )}
        </div>

        <div className="topActions">
          <div className="statusPill">● LIVE</div>
          <div className="marketPill">MGC ONLY</div>
        </div>
      </header>

      <section className="mainGrid">
        <div className="panel signalPanel">
          <div className="panelHeader">SIGNAL CORE</div>

          <div className="panelBody">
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
          <div className="panelHeader">LIVE CHART CHAMBER</div>

          <div className="chartMeta">
            <span>MGC1! · 5m · COMEX</span>
            <span className="green">O4495.5 H4496.5 L4495.0 C4496.0 +0.5 (+0.01%)</span>
            <span>
              VWAP <b className="blue">4498.7</b>
            </span>
          </div>

          <div className="chartBox">
            <div className="stopLine"></div>
            <div className="entryLine"></div>
            <div className="targetLine"></div>

            <div className="chartTag redTag">4506.0</div>
            <div className="chartTag whiteTag">4496.0</div>
            <div className="chartTag greenTag">4477.0</div>

            <span className="stopLabel">STOP LOSS</span>
            <span className="entryLabel">ENTRY</span>
            <span className="targetLabel">TARGET</span>

            <div className="candleGhost"></div>
            <div className="tvMark">TV</div>
          </div>
        </div>
      </section>

      <section className="bottomGrid">
        <div className="panel">
          <div className="panelHeader">MARKET STRUCTURE CHECKLIST</div>

          <div className="checklist">
            {[
              "HIGH EXHAUSTION - LIQUIDITY SWEEP CONFIRMED",
              "5M BOS - BEARISH BREAK OF STRUCTURE",
              "VWAP - PRICE BELOW VWAP",
              "30M FVG - FAIR VALUE GAP BELOW PRICE",
            ].map((item) => (
              <div className="checkItem" key={item}>
                <span className="checkBox">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panelHeader">ALERT HISTORY</div>

          <div className="tableWrap">
            <table>
              <thead>
                <tr>
                  {["TIME", "DIRECTION", "ENTRY", "TARGET", "RR", "CONFIDENCE", "STATUS"].map((head) => (
                    <th key={head}>{head}</th>
                  ))}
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
      radial-gradient(circle at top, rgba(34,197,94,.08), transparent 28%),
      linear-gradient(180deg, #050606 0%, #010101 100%);
    color: #f4f4f5;
    padding: 16px;
    font-family: Inter, SF Pro Display, Arial, sans-serif;
  }

  .topbar {
    border: 1px solid #3f444c;
    background: rgba(5, 7, 7, .92);
    padding: 18px 22px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    margin-bottom: 14px;
  }

  .brandArea {
    min-height: 90px;
    display: flex;
    align-items: center;
  }

  .logoUpload {
    width: 460px;
    min-height: 90px;
    background: transparent;
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    cursor: pointer;
    transition: .2s ease;
  }

  .logoUpload:hover {
    border-color: rgba(34,255,85,.45);
    box-shadow: 0 0 30px rgba(34,255,85,.12);
  }

  .logoImage {
    max-width: 460px;
    max-height: 90px;
    object-fit: contain;
  }

  .uploadText {
    color: #6b7280;
    letter-spacing: 2px;
    font-size: 13px;
  }

  .topActions {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .statusPill,
  .marketPill {
    border: 1px solid #22c55e;
    color: #22ff55;
    padding: 12px 28px;
    font-weight: 700;
    letter-spacing: 1px;
    background: rgba(34,197,94,.04);
    transition: .2s ease;
  }

  .statusPill:hover,
  .marketPill:hover {
    box-shadow: 0 0 24px rgba(34,255,85,.35);
    background: rgba(34,197,94,.09);
  }

  .marketPill {
    border-color: #3f444c;
    color: #d4d4d8;
  }

  .mainGrid {
    display: grid;
    grid-template-columns: 420px 1fr;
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
      linear-gradient(180deg, rgba(13,17,17,.92), rgba(2,3,3,.96));
    transition: .2s ease;
  }

  .panel:hover {
    border-color: rgba(34,255,85,.35);
    box-shadow: 0 0 36px rgba(34,255,85,.08);
  }

  .panelHeader {
    border-bottom: 1px solid #3f444c;
    padding: 12px 18px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #f4f4f5;
  }

  .panelHeader:hover {
    color: #22ff55;
    text-shadow: 0 0 12px rgba(34,255,85,.45);
  }

  .panelBody {
    padding: 24px;
  }

  .signalBadge {
    color: #22ff55;
    font-size: 32px;
    font-weight: 800;
    margin-bottom: 18px;
    text-shadow: 0 0 18px rgba(34,255,85,.4);
  }

  .metric {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: 1px solid rgba(255,255,255,.12);
    padding: 10px 0;
    font-size: 14px;
    letter-spacing: .7px;
  }

  .metric strong {
    text-align: right;
    font-weight: 600;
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

  .blue {
    color: #3b82f6;
  }

  .chartMeta {
    padding: 18px 18px 0;
    display: flex;
    flex-direction: column;
    gap: 7px;
    font-size: 13px;
  }

  .chartBox {
    height: 390px;
    margin: 14px 18px 18px;
    border: 1px solid #16202a;
    position: relative;
    overflow: hidden;
    background:
      linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px),
      #020403;
    background-size: 80px 52px;
  }

  .stopLine {
    position: absolute;
    top: 86px;
    left: 42%;
    right: 40px;
    height: 2px;
    background: #ef4444;
  }

  .entryLine {
    position: absolute;
    top: 165px;
    left: 65%;
    right: 40px;
    height: 2px;
    background: white;
  }

  .targetLine {
    position: absolute;
    bottom: 76px;
    left: 0;
    right: 40px;
    height: 2px;
    background: #22c55e;
  }

  .chartTag {
    position: absolute;
    right: 0;
    padding: 5px 10px;
    font-weight: 800;
    font-size: 13px;
  }

  .redTag {
    top: 74px;
    background: #ef4444;
  }

  .whiteTag {
    top: 153px;
    background: white;
    color: black;
  }

  .greenTag {
    bottom: 64px;
    background: #22c55e;
  }

  .stopLabel {
    position: absolute;
    top: 60px;
    right: 92px;
    color: #ef4444;
    font-size: 12px;
  }

  .entryLabel {
    position: absolute;
    top: 140px;
    right: 92px;
    font-size: 12px;
  }

  .targetLabel {
    position: absolute;
    bottom: 88px;
    right: 92px;
    color: #22c55e;
    font-size: 12px;
  }

  .candleGhost {
    position: absolute;
    left: 45px;
    right: 155px;
    top: 115px;
    height: 150px;
    opacity: .8;
    background:
      linear-gradient(100deg, transparent 0%, rgba(255,255,255,.16) 20%, transparent 22%, rgba(255,255,255,.2) 45%, transparent 47%, rgba(255,255,255,.18) 70%, transparent 73%);
  }

  .tvMark {
    position: absolute;
    bottom: 26px;
    left: 26px;
    font-size: 30px;
    font-weight: 900;
  }

  .checklist {
    padding: 24px;
  }

  .checkItem {
    display: flex;
    gap: 14px;
    align-items: center;
    margin-bottom: 18px;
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
    font-weight: 600;
  }

  tbody tr {
    transition: .2s ease;
  }

  tbody tr:hover {
    background: rgba(34,255,85,.06);
  }

  @media (max-width: 900px) {
    .topbar {
      align-items: flex-start;
    }

    .mainGrid,
    .bottomGrid {
      grid-template-columns: 1fr;
    }

    .logoUpload,
    .logoImage {
      max-width: 100%;
      width: 100%;
    }

    .topActions {
      width: 100%;
      justify-content: space-between;
    }
  }

  @media (max-width: 520px) {
    .page {
      padding: 10px;
    }

    .topbar {
      padding: 14px;
    }

    .statusPill,
    .marketPill {
      padding: 10px 16px;
      font-size: 13px;
    }

    .signalBadge {
      font-size: 26px;
    }

    .chartBox {
      height: 300px;
    }
  }
`