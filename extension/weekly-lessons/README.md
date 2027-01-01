# weekly-lessons

ส่วนเสริมของ `superuser` สรุปบทเรียนให้สัปดาห์ละครั้งต่อโปรเจกต์ ถอดออกได้โดย `superuser` ทำงานเหมือนเดิม

## ทำอะไร

- ตอนเปิด session ดูบันทึก 7 วันล่าสุดใน `.claude/superuser/log/` ว่ามีด่านที่บล็อกซ้ำ error ที่เกิดซ้ำ หรือข้อความที่คุณแก้งานหรือไม่
- ถ้ามี Claude จะทำงานที่คุณสั่งก่อน แล้วสรุปไม่เกิน 3 ข้อท้ายรายงาน พร้อมข้อเสนอว่าจะแก้ตรงไหน
- พิมพ์ `รับ <เลขข้อ>` ถึงจะแก้ skill หรือ hook ไม่ตอบก็ไม่มีอะไรเปลี่ยน
- สัปดาห์ที่ไม่มีเรื่องซ้ำจะเงียบ

ไม่มีโปรแกรมทำงานค้างเบื้องหลัง และไม่ส่งข้อมูลออกนอกเครื่อง

## ติดตั้ง

ใช้ได้กับ Claude Code และต้องมี `superuser` 5.0 ขึ้นไป

```bash
claude plugin install weekly-lessons@sqt-marketplace
```

ดูทันทีโดยไม่รอครบสัปดาห์: พิมพ์ `สรุปบทเรียนสัปดาห์นี้`

## อัปเดต ปิด และถอด

| ต้องการ | ทำอย่างไร |
|---|---|
| อัปเดต | `claude plugin update weekly-lessons@sqt-marketplace` |
| ปิดเฉพาะโปรเจกต์ | ใส่ `{"modules": {"weekly_lessons": false}}` ใน `.claude/superuser/config.json` |
| ถอด | `claude plugin uninstall weekly-lessons@sqt-marketplace` |
