export const BOT_RULES = {
    market: "MGC",
    direction: "SHORT_ONLY",
  
    setup: {
      dailyHighExhaustion: true,
  
      failedHighTestsMin: 2,
      failedHighTestsMax: 4,
  
      require5mBOS: true,
  
      stopLoss: "RECENT_HIGHS",
  
      targetPriority: [
        "VWAP",
        "30M_FVG"
      ],
  
      noFvgNoTrade: true,
  
      vwapContinuation: true,
  
      preferredMicros: [3,4,5]
    }
  }