# NGINX load balancing and failover across model servers

Use when 2 or more model processes or GPUs sit behind one entry point · renting the machine → [`rented-gpu.md`](rented-gpu.md) · docs checked 2026-12-13 at nginx.org/en/docs (`ngx_http_upstream_module`, `ngx_http_proxy_module`, `ngx_http_log_module`, `ngx_http_core_module`)

## Principles

1. **`least_conn` when servers differ in speed or request time varies.** It sends a request to the server with the fewest active connections (weights counted; ties go round-robin). Round robin ignores load, so a slow GPU piles up work.
2. **Passive failover, with a short fail window.** `max_fails=N` failed attempts within `fail_timeout` mark a server unavailable for `fail_timeout`. Defaults are 1 and 10s. Why it matters: one failed request removes a healthy server for 10s, so p95 latency swings. Set both on purpose and report the values used. `max_fails=0` turns the accounting off, so a dead server is never skipped.
3. **Retry only what is safe to repeat.** `proxy_next_upstream` default is `error timeout`. Adding `non_idempotent` lets POST, LOCK and PATCH go to the next server after they were sent upstream. Use it only when a repeat gives the same result (for example, scoring an image). For a request with side effects, leave it out, or you get duplicates.
4. **A retry cannot save a response already started.** Once bytes went to the client, the request cannot move. For streaming, turn buffering off (`proxy_buffering off`) and count a broken stream as an error in your tests.
5. **Bind model servers to `127.0.0.1`.** Only NGINX listens on the public port, and it checks an API key before proxying.
6. **Make every request traceable.** Log `$request_id` and `$upstream_addr` in `log_format`, and send both back as headers (`add_header ... always`). With several attempts, `$upstream_addr` holds all addresses, comma-separated. One unbroken log file lets you prove which server answered and when a server dropped.
7. **Group by GPU.** Pin each process to its GPU (`CUDA_VISIBLE_DEVICES`) and give each GPU its own port range, so a GPU failure means one group fails together.
8. **Prove failover, do not assume it.** Under steady load, stop one group, then count errors in fixed time windows (before, during the detect window, after). Pass only when the after-window has zero errors, and keep the log lines showing the connect failure.

## Minimal shape

```nginx
upstream models {
    least_conn;
    server 127.0.0.1:<port-a> max_fails=<n> fail_timeout=<t>;
    server 127.0.0.1:<port-b> max_fails=<n> fail_timeout=<t>;
}
log_format lb '$request_id|$msec|$upstream_addr|$upstream_response_time|$request_time|$status';
# in location: proxy_pass http://models; proxy_next_upstream error timeout;
# add non_idempotent only for repeat-safe requests
```

## Example values

From the course. Tune and report your own.

- least_conn was as good as or better than round robin in every lab run.
- `max_fails=1 fail_timeout=10s` (the nginx default) made p95 swing; the lab flagged it.
- 4 model processes per GPU, 2 GPUs; micro-batch up to 32 items, wait up to 5 ms.
- Failover test: users at half of measured capacity, 90 s run, stop one GPU group at second 30, pass when errors in [40, 90) are 0.
- Retry plus health check took error from 34.2% to 0 in the lab (repeat-safe requests only).
- Sources: `CWN2026 course 03_week03/02_VastAi_Application/lab6_microbatch_lb/README.md, viewed 2026-12-13` · `CWN2026 course 05_Final_Homework/README.md, viewed 2026-12-13`.

## Adding capacity: order of steps

1. **Micro-batch first.** It adds capacity with no new hardware. Cost: a single user waits a few ms longer.
2. **Add processes per GPU** until GPU utilization is high. Why: one process leaves the GPU idle between requests.
3. **Add a GPU last**, only when the current ones are full. Why: it costs the most for the same gain.
4. Measure capacity as the most concurrent users that still pass your latency and error limits, one step at a time.

Example values (one run on one machine, near the latency limit results swing by tens of ms; treat the ratios as rough):

- Capacity 29 → 52 users with micro-batching (GPU 22% → 31% busy), → 90 with 4 processes per GPU (82% busy), → 180 with a second GPU. Limits: p95 up to 500 ms, errors under 1%.
- Source: `CWN2026 course 03_week03/02_VastAi_Application/lab6_microbatch_lb/README.md, viewed 2026-12-14`.

## Check before done

1. Run `nginx -t` and a real request through the proxy; see `$upstream_addr` in the log.
2. The failover test was run and the window counts are saved.
3. Settings used (`max_fails`, `fail_timeout`, retry list) are written in the report.
