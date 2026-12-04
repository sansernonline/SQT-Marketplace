# Costs, routes and R2 comparison · backblaze-b2

Open when stating the free allowance and prices before creating anything, when choosing a route, or when comparing B2 with R2.

Backblaze sets and changes its prices, so this file keeps no copy. Before creating anything that costs money, open the official pricing page (https://www.backblaze.com/cloud-storage/pricing) and read: the free storage amount and the price per TB per month beyond it · the free egress (data out) allowance and the price per GB beyond it, and which CDN or compute partners make egress free · the free allowance and price of Class A, B, C and D calls. The page showed no update date when viewed 2026-11-05 (the footer is a copyright year, not a date), so tell the user the date you read it.

There is no minimum storage-period fee and no minimum file size · yearly contracts of 1-5 years are billed in full at contract start → do not offer a yearly contract unless the user asks · our conclusion: old versions with no delete rule count as stored data, so storage cost grows unseen and also pushes the free egress cap up at the same time · if it goes over the cap, ask the user, never raise the cap yourself.

## Routes

| Route | Use when | Limits |
|---|---|---|
| **S3 SDK** (any S3 library) | Default · an existing S3 app needs few code changes | Endpoint and signature per `s3-and-presign.md` |
| **B2 CLI** (`b2`) | Create buckets · list · set lifecycle | Install with `pip3 install --upgrade b2` (Python 3.7 or later) or the self-contained file · see commands with `b2 <command> --help` · the authorize command name and the key's env variables `(ยังไม่ได้ตรวจ)` (not yet checked) |
| Native API (`b2_*`) | Needs hide or list of every version directly | `(ยังไม่ได้ตรวจ)` (not yet checked) the Native API page was not opened · read it before use |

## Compared with R2

Prices for both come from each company's live pricing page (B2 above · R2 in [`cloudflare-r2.md`](cloudflare-r2.md) section "Money and things outside the machine"). Read both on the same day before comparing.

| Topic | B2 | R2 |
|---|---|---|
| Storage price | Read live from the B2 pricing page | Read live from the R2 pricing page |
| egress | Free up to an allowance tied to stored data, and free through CDN partners; read the allowance and the price beyond it live | See `cloudflare-r2.md` |
| Minimum storage period | None · no minimum file size | See `cloudflare-r2.md` |
| File versions | Yes · by default keeps every version | See `cloudflare-r2.md` |
| Per-object ACL | Not supported · controlled at bucket level | See `cloudflare-r2.md` |
