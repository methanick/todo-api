import fs from "fs";
import path from "path";

const dataFile = path.join(__dirname, "../../data.json");

export function readData<T>(): T[] {
  try {
    const content = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(content) as T[];
  } catch {
    return [];
  }
}

export function writeData<T>(data: T[]): void {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), "utf-8");
}
