# YouTube requirements, Test & compare, worked example

Open this when checking YouTube's size, file and account rules, setting up Test & compare, or following the worked example.

## YouTube requirements

| Topic | Value | Status |
|---|---|---|
| Size | Ratio 16:9 · Shorts thumbnail 9:16 · maximum size, minimum size and recommended working size: look them up live on the YouTube Help page | Look up live |
| File | Accepted file types, and the file size ceiling for uploading from mobile and from a computer: look them up live on the YouTube Help page | Look up live |
| Right to upload custom thumbnails | Account must be verified first · there is a daily upload limit | Official page |
| Test & compare: how many versions can be tested | Can test thumbnails, titles, or both · look up the maximum number of versions live on the Test & compare page | Look up live |
| Test & compare: who can use it | Channels with advanced features turned on · done in YouTube Studio on a computer · not usable with Shorts · videos made for kids · adult or 18+ videos · private videos · scheduled live streams · Premieres that have not ended | Official page + 1 source |
| Test & compare: how it decides | Uses **watch time share**, not click rate · no clear winner → shows the first version uploaded · the result shows as Winner or Preferred | Confirmed by 3 sources |
| Test & compare: how long it takes | Look up the test length live on the Test & compare page | Look up live |

The test result is decided by watch time, so a thumbnail that lures clicks but makes people leave quickly loses. Never promise the user "clicks will go up".

Open these two YouTube Help pages with `WebFetch` for the thumbnail size, file limit and Test & compare limits (number of variants, test length, who can use it), and name the page you read in the answer: [Add video thumbnails](https://support.google.com/youtube/answer/72431) · [Test & compare thumbnails and titles](https://support.google.com/youtube/answer/13861714) (dated notes in `sources-thumbnail.md`). A WebSearch snippet is not the page. If a page will not open, mark its values (รอยืนยัน).

**When the owner only asks a question** (how many versions, how it is judged, what to change), still give the base spec in the answer, as the first line of the part on the design: `ปกเป็นภาพแนวนอน 16:9 · ตัวหนังสือไม่เกิน 4 คำ · ต้องอ่านออกเมื่อย่อเหลือกว้าง 168 px` (from [`thumbnail.md`](thumbnail.md)).

## Worked example

Brief: a cooking channel, video "ต้มยำกุ้งน้ำข้น 15 นาที" (creamy tom yum goong in 15 minutes)

| Step | Do | Result |
|---|---|---|
| One thing | The thumbnail says "fast", the title says the dish | Text on the thumbnail "15 นาที", 2 words |
| Layout | Bowl of tom yum on the left, the cook's face top right, bottom-right corner empty | The length badge covers nothing |
| Shrink to 168 px | "15 นาที" is readable · the orange bowl is visible | ผ่าน (pass) |
| Test | Version A has a face · version B the bowl only | Set up Test & compare, then wait for the result for the length of time the YouTube Help page gives |

The pairwise example file `thumbnail-pairwise.example.json` in this folder is made-up data; it ran and passed on 2026-10-28.
