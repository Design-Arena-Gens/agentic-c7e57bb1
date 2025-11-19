import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import ru from "../src/locales/ru";

const outputPath = resolve(process.cwd(), "ru.json");
writeFileSync(outputPath, JSON.stringify(ru, null, 2), {
  encoding: "utf-8",
});
