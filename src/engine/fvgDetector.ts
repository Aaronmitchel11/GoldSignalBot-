export function hasFvgTargetBelow(
    currentPrice:number,
    fvgPrice:number | null
  ){
  
  if(fvgPrice === null){
    return false
  }
  
  if(fvgPrice < currentPrice){
    return true
  }
  
  return false
  
  }