# Test Data Strategy — the 4 options

The pros and cons of each way to prepare test data, with code examples of the recommended way

## Option 1: Shared test DB (popular, problematic)
```
Wrong: All tests share same data
Wrong: Order-dependent
Wrong: Hard to parallelize
Wrong: Pollution between tests
```

## Option 2: Per-test setup (slow)
```
Right: Clean slate every test
Mixed: Reliable but slow
Good for critical flows
```

## Option 3: API setup, UI verification (best)
```typescript
// Right: Setup via API (fast), verify via UI (real test)
test('user sees orders', async ({ page, request }) => {
  // Setup via API — fast, reliable
  const user = await api.createUser();
  await api.createOrder(user.id, { items: [...] });

  // Test the actual UI flow
  await page.goto('/orders');
  await expect(page.getByText('Order #123')).toBeVisible();
});
```

## Option 4: Database snapshot + rollback
```
Right: Real production-like data
Right: Fast (uses snapshots)
Mixed: Requires DB tooling
```

## Race tests: two people take the same item

A test that sends one request at a time always passes, even when the code is check-then-insert. The bug only shows when requests overlap.

- **Fire in parallel for real.** Start all N requests first, then `await` them together. `await` one by one is not a race test.
- **Pass rule: exactly 1 success and N-1 failures.** Use different users per request. Never accept "at least 1 succeeds".
- **Check the database, not the screen.** Count the rows for that slot. The screen can show "success" to both people while 2 rows exist.
- **Repeat many rounds.** The result flickers, so one green run proves little. Reset the data before each round.
- **Fix at the data layer** (unique constraint or atomic update), then rerun. The same test must fail before the fix and pass after. UI side: see [e2e-testing-patterns.md](e2e-testing-patterns.md).

Example, not run (course used 50 rounds with N = 2, 5, 10: CWN2026 course `00_week01/06_homework/01_coworking-testplan/README.md` step 2, viewed 2026-12-14):

```typescript
for (let round = 0; round < 50; round++) {
  await api.reset();
  const res = await Promise.all(
    users.map((u) => api.post('/api/bookings', { slot: 'room2-10am' }, u.token)),
  );
  expect(res.filter((r) => r.status === 201)).toHaveLength(1);
  expect(res.filter((r) => r.status === 409)).toHaveLength(users.length - 1);
  expect(await db.count('bookings', { slot: 'room2-10am' })).toBe(1);
}
```

## Fake service that fails on command

To test retry and the ERROR state, the failure must happen exactly when you say. A real service fails at random.

- **Put the instruction in the data.** A keyword in the file name or text tells the mock what to do. The test then needs no mock setup call.
- **Two modes cover most cases.** "Always 500" tests giving up after the retry cap. "500 for the first 2 tries, then OK" tests that a retry recovers.
- **Count tries per item**, not globally, so items do not disturb each other.
- **Add a switch to stop the job picker.** Pause, submit a batch, resume. The queue state is then fixed while you check it. Retry rules: [background-jobs.md](../../async-messaging/references/background-jobs.md) §4.
- **Guard the switch.** Enable it only in test mode and require a test key.

Example, not run (course words: `poison` = 500 every time, `fail2` = 500 for the first 2 tries; test API `POST /api/test/dispatcher {"paused": true}`: CWN2026 course `05_Final_Homework/README.md` lines 750-765, viewed 2026-12-14):

```typescript
const tries = new Map<string, number>();
app.post('/infer', (req, res) => {
  const name = req.body.fileName;
  const n = (tries.get(name) ?? 0) + 1;
  tries.set(name, n);
  if (name.includes('poison') || (name.includes('fail2') && n <= 2)) return res.sendStatus(500);
  res.json({ label: 'ok' });
});
```
