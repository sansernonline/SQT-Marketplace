import { test } from "node:test";
import assert from "node:assert/strict";
import { totalsFromLines } from "./monthly-total.mjs";

test("รวมยอดแยกสาขา ข้ามหัวตารางและบรรทัดว่าง", async () => {
  const totals = await totalsFromLines([
    "branch,date,amount_satang",
    "BKK,2026-11-01,15000",
    "CNX,2026-11-01,2500",
    "BKK,2026-11-02,500",
    "",
  ]);
  assert.equal(totals.get("BKK"), 15500);
  assert.equal(totals.get("CNX"), 2500);
});
