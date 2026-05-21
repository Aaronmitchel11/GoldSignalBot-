export function calculateRiskPoints(
    entry:number,
    stop:number
  ){
  
    return Math.abs(stop - entry)
  
  }
  
  export function calculateRewardPoints(
    entry:number,
    target:number
  ){
  
    return Math.abs(entry - target)
  
  }
  
  export function calculateRiskReward(
    entry:number,
    stop:number,
    target:number
  ){
  
    const riskPoints = calculateRiskPoints(entry, stop)
    const rewardPoints = calculateRewardPoints(entry, target)
  
    if(riskPoints === 0){
      return 0
    }
  
    return rewardPoints / riskPoints
  
  }
  
  export function suggestMicros(
    entry:number,
    stop:number,
    target:number
  ){
  
    const rr = calculateRiskReward(entry, stop, target)
  
    if(rr >= 1.5){
      return 5
    }
  
    if(rr >= 1.3){
      return 4
    }
  
    if(rr >= 1.2){
      return 3
    }
  
    return 0
  
  }