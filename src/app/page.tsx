import { detectSignal } from "../engine/signalEngine"
import { buildDashboardSignal } from "../engine/dashboardBuilder"
import { exampleMarketData } from "../market/marketData"

export default function Home() {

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

  return (

    <main
      style={{
        padding:"40px",
        background:"#000",
        color:"white",
        minHeight:"100vh",
        fontFamily:"Arial"
      }}
    >

      <h1 style={{fontSize:"42px"}}>
        Gold Signal Bot
      </h1>

      <p style={{color:"#aaa"}}>
        MGC short-only futures signal dashboard
      </p>

      <div
        style={{
          border:"1px solid gray",
          padding:"24px",
          marginTop:"30px",
          borderRadius:"12px"
        }}
      >

        <h2>Status: {dashboard.status}</h2>

        <p>Market: {dashboard.market}</p>
        <p>Entry: {dashboard.entry}</p>
        <p>Stop: {dashboard.stop}</p>
        <p>Target: {dashboard.target}</p>

        <hr />

        <p>Risk Points: {dashboard.riskPoints}</p>
        <p>Reward Points: {dashboard.rewardPoints}</p>
        <p>Risk/Reward: 1:{dashboard.riskReward.toFixed(2)}</p>

        <hr />

        <p>Suggested Micros: {dashboard.micros}</p>
        <p>Dollar Risk: ${dashboard.dollarRisk}</p>
        <p>Dollar Reward: ${dashboard.dollarReward}</p>
        <p>Confidence: {dashboard.confidence}%</p>

        <h3>Reasons:</h3>

        <ul>
          {dashboard.reason.map((item) => (
            <li key={item}>
              {item}
            </li>
          ))}
        </ul>

      </div>

    </main>

  )

}