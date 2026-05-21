import { readSetupLogic } from "./logicReader"
import { detectSignal } from "./signalEngine"

const setupLogic = readSetupLogic()

console.log("SETUP LOGIC LOADED:")
console.log(setupLogic)

const signal = detectSignal(
  3,
  4496,
  [4505, 4501, 4499],
  4496,
  4484,
  4477,
  4502.5
)

console.log("SIGNAL:")
console.log(signal)