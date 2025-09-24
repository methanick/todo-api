import fs from "fs";
import path from "path";

const DATA_PATH = path.resolve(process.cwd(), "./data.json");

export function loadData<T>(fallback: T): T {
  try {
    if (!fs.existsSync(DATA_PATH)) return fallback;
    const raw = fs.readFileSync(DATA_PATH, "utf8");
    return JSON.parse(raw) as T;
  } catch (err) {
    console.error("Failed to load data.json", err);
    return fallback;
  }
}

export function saveData<T>(data: T) {
  try {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save data.json", err);
  }
}
