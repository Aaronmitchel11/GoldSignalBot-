export function detectBearishBOS(
    bosClose:number,
    previousCandleLows:number[]
  ){
  
  const lowestPreviousLow = Math.min(...previousCandleLows)
  
  if(bosClose < lowestPreviousLow){
    return true
  }
  
  return false
  
  }