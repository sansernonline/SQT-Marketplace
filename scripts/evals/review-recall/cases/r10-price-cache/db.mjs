// db.mjs — ตัวแทนฐานข้อมูลสำหรับทดสอบในเครื่อง (ของจริงใช้ PostgreSQL)
const prices = { "C1:SKU-1": 12900, "C2:SKU-1": 11900 };
const queue = [];

export async function fetchPriceFromDb(customerId, sku) {
  return prices[`${customerId}:${sku}`] ?? null;
}
export async function nextQueuedJob() {
  return queue.shift() ?? null;
}
export async function runJob(job) {
  Object.assign(prices, job.newPrices);
}
export function enqueue(job) {
  queue.push(job);
}
