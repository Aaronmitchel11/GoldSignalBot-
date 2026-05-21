import { Signal } from "../types/signal"
import { detectHighExhaustion } from "./highExhaustion"
import { detectBearishBOS } from "./bosDetector"
import { isVwapTargetValid } from "./vwapDetector"
import { hasFvgTargetBelow } from "./fvgDetector"
import { suggestMicros } from "../risk/riskCalculator"

export function detectSignal(
  failedHighTests:number,
  bosClose:number,
  previousCandleLows:number[],
  currentPrice:number,
  vwap:number,
  fvgPrice:number | null,
  stop:number
): Signal | null {

  const exhaustion = detectHighExhaustion(failedHighTests)
  const bos = detectBearishBOS(bosClose, previousCandleLows)
  const vwapTarget = isVwapTargetValid(currentPrice, vwap)
  const fvgTarget = hasFvgTargetBelow(currentPrice, fvgPrice)

  if(!exhaustion) return null
  if(!bos) return null
  if(!vwapTarget && !fvgTarget) return null

  const target = fvgTarget ? fvgPrice! : vwap
  const risk = stop - currentPrice
  const micros = suggestMicros(currentPrice, stop, target)

  if(micros === 0) return null

  return {
    entry: currentPrice,
    stop,
    target,
    risk,
    micros,
    confidence: 70,
    reason: [
      "High exhaustion detected",
      "5m bearish BOS confirmed",
      fvgTarget ? "30m FVG target below" : "VWAP target valid",
      `${micros} micros suggested based on risk/reward`
    ]
  }
}