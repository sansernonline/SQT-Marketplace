# skill: write-code

Use to write or change code, เขียนโค้ด, เพิ่มฟีเจอร์, เขียนฟังก์ชัน, ทำโปรแกรมเล็ก ๆ, script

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


---

# skill: write-tests

Use to add tests to code that has none or check that it is right, เขียนเทสต์, unit test, ยังไม่มีอะไรเช็กว่าถูก

# Write unit tests

1. Read the function. List what goes in and what must come out.
2. Work out each expected answer by hand from the rule, not by running the code.
3. Write one test for each of these:
   - a normal case
   - the edge: 0, empty, first, last, exactly at the limit
   - a bad input that must give an error
4. Never touch the real thing in a test: no real email, payment, network or live database. Put a fake in its place (`unittest.mock`, `vi.fn()`).
5. The test name says the rule: `test_free_shipping_at_exactly_500`.
6. Run the tests. If one fails, find out whether the code or the test is wrong. Do not change the expected answer just to pass.
7. Break the code on purpose in one place. A test must fail. Put the code back.

Example (rule: shipping is free from 500 baht):
```python
from unittest.mock import patch
from shop import confirm_order, shipping_fee

def test_free_shipping_at_exactly_500():
    assert shipping_fee(500) == 0

def test_shipping_is_charged_below_500():
    assert shipping_fee(499) == 40

# a fake in place of the real sender (rule 4)
@patch("shop.send_sms")
def test_order_sends_one_sms(send_sms):
    confirm_order(7)
    send_sms.assert_called_once()
```

Always show the full test code. You ran it: say how many passed and failed, and the command. You could not run it: say ยังไม่ได้รัน, never make up a result.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
