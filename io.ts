/* io.ts */
import { writeFileSync, readFileSync } from "fs";

const FILE_SIZE_MB = 200;
const FILE_PATH = "./bigfile.tmp";

console.log(`I/O benchmark - ${FILE_SIZE_MB}MB file`);

const buffer = Buffer.alloc(FILE_SIZE_MB * 1024 * 1024, "a");

/* Write */
let start = performance.now();
writeFileSync(FILE_PATH, buffer);
let end = performance.now();

console.log(`Write time: ${(end - start).toFixed(2)} ms`);

/* Read */
start = performance.now();
const data = readFileSync(FILE_PATH);
end = performance.now();

console.log(`Read time: ${(end - start).toFixed(2)} ms`);
console.log(`Bytes read: ${data.length}`);
