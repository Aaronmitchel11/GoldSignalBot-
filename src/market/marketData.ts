export type MarketSnapshot = {
    currentPrice: number
    vwap: number
    fvgPrice: number | null
    stop: number
    failedHighTests: number
    bosClose: number
    previousCandleLows: number[]
  }
  
  export const exampleMarketData: MarketSnapshot = {
    currentPrice: 4496,
    vwap: 4484,
    fvgPrice: 4477,
    stop: 4502.5,
    failedHighTests: 3,
    bosClose: 4496,
    previousCandleLows: [4505, 4501, 4499]
  }