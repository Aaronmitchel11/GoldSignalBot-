export const MGC_DOLLARS_PER_POINT = 10

export function calculateDollarRisk(
  riskPoints:number,
  micros:number
){

  return riskPoints * MGC_DOLLARS_PER_POINT * micros

}

export function calculateDollarReward(
  rewardPoints:number,
  micros:number
){

  return rewardPoints * MGC_DOLLARS_PER_POINT * micros

}