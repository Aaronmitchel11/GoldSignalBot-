import { DashboardSignal } from "../types/dashboard"
import { Signal } from "../types/signal"
import {
  calculateRiskPoints,
  calculateRewardPoints,
  calculateRiskReward
} from "../risk/riskCalculator"
import {
  calculateDollarRisk,
  calculateDollarReward
} from "../risk/dollarCalculator"

export function buildDashboardSignal(
  signal: Signal | null
): DashboardSignal {

  if(signal === null){

    return {
      status: "WAITING",
      market: "MGC",
      entry: 0,
      stop: 0,
      target: 0,
      riskPoints: 0,
      rewardPoints: 0,
      riskReward: 0,
      dollarRisk: 0,
      dollarReward: 0,
      micros: 0,
      confidence: 0,
      reason: [
        "No valid short setup yet"
      ]
    }

  }

  const riskPoints = calculateRiskPoints(signal.entry, signal.stop)
  const rewardPoints = calculateRewardPoints(signal.entry, signal.target)

  return {
    status: "SHORT_SIGNAL",
    market: "MGC",
    entry: signal.entry,
    stop: signal.stop,
    target: signal.target,
    riskPoints,
    rewardPoints,
    riskReward: calculateRiskReward(signal.entry, signal.stop, signal.target),
    dollarRisk: calculateDollarRisk(riskPoints, signal.micros),
    dollarReward: calculateDollarReward(rewardPoints, signal.micros),
    micros: signal.micros,
    confidence: signal.confidence,
    reason: signal.reason
  }

}