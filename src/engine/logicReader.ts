import fs from "fs"
import path from "path"

export function readSetupLogic() {
  const filePath = path.join(
    process.cwd(),
    "src",
    "docs",
    "setupLogic.md"
  )

  return fs.readFileSync(filePath, "utf8")
}