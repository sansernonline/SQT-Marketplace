---
name: write-code
description: Use to write or change code, เขียนโค้ด, เพิ่มฟีเจอร์, เขียนฟังก์ชัน, ทำโปรแกรมเล็ก ๆ, script
---

# Write simple code

1. Read the file you will change and one file next to it. Copy their style.
2. Ask: does this project or the language already have it? If yes, use it.
3. Write the smallest code that does what the user asked. Nothing extra "for later".
4. Names say the meaning: `priceBaht`, `timeoutMs`, `isPaid`. Not `data`, `temp`, `info`.
5. A function does one thing. Return early instead of deep `if`.
6. Check data from outside (user, file, web) before you use it. Give an error that says what to fix.
7. Passwords and keys come from the environment, never from the code.
8. Run it with one normal case and one bad case. Show what you saw.

Example, good:
```python
def discounted_price(price_baht, percent):
    if not 0 <= percent <= 100:
        raise ValueError(f"percent must be 0 to 100, got {percent}")
    return price_baht * (100 - percent) / 100
```

Do not change code that the task does not need. If you could not run it, say so.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
