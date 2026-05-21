import { DashboardSignal } from "../types/dashboard"

export function buildAlertMessage(
  dashboard: DashboardSignal
){

  if(dashboard.status === "WAITING"){
    return "No valid Gold short setup yet."
  }

  return `
SHORT SIGNAL DETECTED

Market: ${dashboard.market}

Entry: ${dashboard.entry}
Stop: ${dashboard.stop}
Target: ${dashboard.target}

Risk: ${dashboard.riskPoints} points
Reward: ${dashboard.rewardPoints} points
Risk/Reward: 1:${dashboard.riskReward.toFixed(2)}

Suggested Micros: ${dashboard.micros}

Dollar Risk: $${dashboard.dollarRisk}
Dollar Reward: $${dashboard.dollarReward}

Reasons:
${dashboard.reason.map((item) => `- ${item}`).join("\n")}
`
}