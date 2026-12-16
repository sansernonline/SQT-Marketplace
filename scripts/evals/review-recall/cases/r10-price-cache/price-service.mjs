// price-service.mjs — ราคาสินค้าตามกลุ่มลูกค้า ใช้ในหน้า checkout
import { fetchPriceFromDb, nextQueuedJob, runJob } from "./db.mjs";

const priceCache = new Map(); // key = customerId:sku

export async function priceFor(customerId, sku) {
  const key = `${customerId}:${sku}`;
  if (!priceCache.has(key)) priceCache.set(key, await fetchPriceFromDb(customerId, sku));
  return priceCache.get(key);
}

export function dropCustomer(customerId) {
  for (const key of priceCache.keys()) if (key.startsWith(`${customerId}:`)) priceCache.delete(key);
}

// งานคำนวณราคาใหม่: ดึงจากคิว รันงาน แล้วล้างแคชของลูกค้ารายนั้น
setInterval(() => {
  refreshOneJob().catch((err) => console.error("price job failed", err));
}, 200);

async function refreshOneJob() {
  const job = await nextQueuedJob();
  if (!job) return;
  await runJob(job);
  dropCustomer(job.customerId);
}
