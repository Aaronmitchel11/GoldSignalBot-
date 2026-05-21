export function getVwapDistance(
    currentPrice:number,
    vwap:number
  ){
  
  return Math.abs(currentPrice - vwap)
  
  }
  
  export function isVwapTargetValid(
    currentPrice:number,
    vwap:number
  ){
  
  const distance = getVwapDistance(currentPrice, vwap)
  
  if(distance >= 10){
    return true
  }
  
  return false
  
  }