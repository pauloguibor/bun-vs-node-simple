/* json.ts */
const ITEMS = 1_000_000;

console.log(`JSON benchmark - ${ITEMS} items`);

const data = Array.from({ length: ITEMS }, (_, i) => ({
  id: i,
  name: `Item ${i}`,
  price: Math.random() * 1000,
  active: i % 2 === 0,
  tags: ["a", "b", "c", "d"]
}));

/* Stringify */
let start = performance.now();
const json = JSON.stringify(data);
let end = performance.now();

console.log(`Stringify time: ${(end - start).toFixed(2)} ms`);
console.log(`JSON size: ${(json.length / 1024 / 1024).toFixed(2)} MB`);

/* Parse */
start = performance.now();
const parsed = JSON.parse(json);
end = performance.now();

console.log(`Parse time: ${(end - start).toFixed(2)} ms`);
console.log(`Parsed items: ${parsed.length}`);
