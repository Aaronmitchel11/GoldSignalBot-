export function detectHighExhaustion(
    failedTests:number
  ){
  
  if(
  failedTests >=2 &&
  failedTests <=4
  ){
  
  return true
  
  }
  
  return false
  
  }