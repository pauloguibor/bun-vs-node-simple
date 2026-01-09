/* cpu.ts */
import { createHash } from "crypto";

const ITERATIONS = 5_000_000;

console.log(`CPU benchmark - ${ITERATIONS} SHA-256 hashes`);

const start = performance.now();

let hash = "";

for (let i = 0; i < ITERATIONS; i++) {
  hash = createHash("sha256")
    .update(`payload-${i}`)
    .digest("hex");
}

const end = performance.now();

console.log("Last hash:", hash);
console.log(`Time: ${(end - start).toFixed(2)} ms`);
