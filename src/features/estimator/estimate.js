// Queue estimator [2415666]
export function estimateMinutes(prepMinutes, openOrders) {
  if (!prepMinutes) return null // vendor has not set it
  return prepMinutes * (openOrders + 1)
}