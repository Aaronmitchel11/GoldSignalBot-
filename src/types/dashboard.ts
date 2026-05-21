export interface DashboardSignal {

    status:
      | "WAITING"
      | "SHORT_SIGNAL"
  
    market:string
  
    entry:number
  
    stop:number
  
    target:number
  
    riskPoints:number
  
    rewardPoints:number
  
    riskReward:number
  
    dollarRisk:number
  
    dollarReward:number
  
    micros:number
  
    confidence:number
  
    reason:string[]
  
  }