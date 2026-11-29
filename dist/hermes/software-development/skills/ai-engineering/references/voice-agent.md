<!-- merged from skill `voice-agent` on 2026-11-27 · description was: Use when building a realtime voice agent or phone bot -->
# voice-agent — design and build Thai voice agents that answer fast and never lie to the customer

## Contents

- [When to use](#when-to-use)
- [1 · Ask everything once, at the start](#1--ask-everything-once-at-the-start)
- [2 · Lay out the whole pipeline before choosing brands](#2--lay-out-the-whole-pipeline-before-choosing-brands)
- [3 · Build the latency budget before writing code](#3--build-the-latency-budget-before-writing-code)
- [4 · Pick Thai STT and TTS from the table, not from memory](#4--pick-thai-stt-and-tts-from-the-table-not-from-memory)
- [5 · Turn-taking and barge-in](#5--turn-taking-and-barge-in)
- [6 · The agent's script and tools](#6--the-agents-script-and-tools)
- [7 · Personal data and phone calls in Thailand](#7--personal-data-and-phone-calls-in-thailand)
- [8 · Measure](#8--measure)
- [9 · Events to other systems](#9--events-to-other-systems)
- [Check before sending](#check-before-sending)
- [References](#references)

Provider, price and framework tables: [`thai-speech-options`](thai-speech-options.md).

> **The one rule:** every stage of the call must stream into the next, and each stage's time must be measurable on its own. The agent must never say that something succeeded (booked · cancelled · transferred) until the tool replies that it succeeded. A fast answer that says something untrue is worse than a slow one.

## When to use

- Building a system that answers or makes phone calls where an AI talks to people by voice in realtime, over a real number (SIP) or over web and app (WebRTC)
- Choosing STT · TTS · LLM · a framework for Thai, or setting a latency budget such as "answer within 800 ms"
- Fixing an agent that talks over the customer, fails to stop when interrupted (barge-in), stops itself because it hears its own echo, or mishears Thai names, dates and times
- The user says "voice bot" · "AI รับโทรศัพท์" · "callbot" · "ให้ AI คุยกับลูกค้าทางโทรศัพท์"

Do not use for: narration from a script into a file → `graphic-design:video-editing` · transcribing a recorded clip → `graphic-design:video-editing` · a text chatbot in LINE → `e-commerce:line-oa` · general prompt design, RAG and LLM evals with no voice → `llm-engineering.md`

## 1 · Ask everything once, at the start

Ask only the questions whose answers change the whole architecture. Skip any the user has already answered.

1. Channel: a real number over a SIP trunk · web or app over WebRTC · or both
2. Whether customer voice may leave the country (decides if a foreign cloud is allowed, or STT/TTS must run in Thailand)
3. What 800 ms is measured at: p50 (half of calls are faster than this) or p95 (95 of 100 calls are faster) · the recommended value is p95 because customers remember the slow calls
4. When the agent is unsure, who takes over, during which hours, and what happens outside those hours

## 2 · Lay out the whole pipeline before choosing brands

```
customer → SIP trunk or WebRTC → VAD and end-of-speech decision → streaming STT → agent (LLM + tool)
         ← play audio ← streaming TTS ← split into sentences ← tokens, word by word
call and appointment events → Kafka → CRM · LINE notification system
```

Every arrow must pass small chunks continuously. It must not wait for the previous stage to finish a whole block. If any stage waits for a whole block, the 800 ms budget runs out at that stage alone.

## 3 · Build the latency budget before writing code

Definition: **from the customer's last word to the first sound of the agent that the customer hears**. This includes the time the system waits in silence to decide the customer has finished. A team that counts from the moment STT sends the text gets a number better than what the customer actually feels.

Label `ตัวอย่าง` (example): this budget is adapted from Pipecat's measured table (total 1,293 ms, of which the first LLM token took 650 ms) and from framework defaults. Measure the real system in step 8, then correct the budget.

| Stage | Budget (ms) | How to hit it |
|---|---|---|
| Inbound network (including jitter buffer) | 60 | Place servers in a region close to the caller and to the SIP trunk connection point. How much the telephone carrier's network adds (ยังไม่ได้ตรวจ) must be measured yourself. |
| Silence wait to decide end of speech | 200 | **This value is a trade-off.** A shorter wait answers faster but cuts off people who pause mid-sentence, for example while giving a phone number or recalling a day. Google recommends 500–800 ms for the Live API, while Pipecat sets `stop_secs` to 0.2 seconds. In LiveKit `vad` mode the system waits for the larger of the VAD silence and `endpointing.min_delay`, so you must lower both Silero `min_silence_duration` (default 0.55 seconds) and `min_delay` (default 0.5 seconds). Lowering only one has no effect. If step 8 shows frequent mid-sentence cuts, widen this stage and cut the budget of other stages instead, especially the first LLM token. |
| STT sends the final text after speech ends | 100 | Use streaming STT that sends results while the customer speaks, not a file of the whole sentence. |
| First LLM token | 250 | Small fast model · short, fixed prompt so it can be cached · turn on preemptive generation (start composing the answer before it is sure the customer has finished). |
| Collect the first sentence | 20 | Send to TTS as soon as the first sentence or phrase arrives. Do not wait for the whole answer. |
| First TTS byte | 110 | Streaming TTS · open the websocket in advance and reuse it · request audio as `MULAW` 8 kHz to match the phone line so no conversion is needed. |
| Outbound network and playback | 60 | Same as inbound. |
| **Total** | **800** | |

Techniques when the budget is short:

- **Filler while waiting for a tool**: if a tool is called and has not replied within about 300 ms (ตัวอย่าง), speak a short phrase that promises nothing, such as "ขอเช็กตารางคุณหมอสักครู่นะคะ". Never use a phrase that states a result, such as "ได้ค่ะ จองให้เลย". The phrase must stop immediately when the tool replies or when the customer interrupts.
- **Speech-to-speech models** (Gemini Live · OpenAI Realtime) cut the number of stages, but they give less control over how names and Thai times are read, and you cannot time each stage separately. They must pass the step 8 criteria before you choose one.

## 4 · Pick Thai STT and TTS from the table, not from memory

Open [`thai-speech-options`](thai-speech-options.md) and filter by the answer to question 2 in step 1. Common mistakes:

- **Amazon Polly has no Thai.** If you use AWS for STT (Transcribe supports streaming Thai), pick another provider for TTS.
- **Google Chirp 3 supports streaming Thai but is still in Preview and exists only in regions `us` and `eu`**, so the voice leaves the country.
- **No self-hostable streaming Thai TTS is confirmed yet.** F5-TTS-THAI and edge-tts in `video-editing` part `narration-th` work file by file, not in realtime.
- Self-hosted STT on GPU: Typhoon ASR Real-time (114M · CC-BY-4.0) was built for streaming Thai. whisper_streaming has a 3.3-second delay according to research, so it cannot meet this budget.
- Self-host when (1) voice must not leave the country, or (2) monthly minutes are high enough that the machines cost less. Count the GPU that must stay on to take calls through business hours, not only the minutes actually used. Node pool and autoscale follow `infra-and-deploy`.
- Put prices in documents together with a link and the date checked, every time. Never use a price from memory.
- Whisper for Thai (an example from a teaching project, as reported by that project's readme, with no measured result seen): the value `compression_ratio_threshold=2.4` is set for Latin script. Thai text naturally exceeds it, so Whisper transcribes again and runs 2 times slower. The learners changed it to 3.3. Also, Whisper writes "สองจุดห้า" as "2.5", so convert Thai digits, Arabic digits and spelled-out words to one form before measuring CER (Character Error Rate). Otherwise the score is wrong.

## 5 · Turn-taking and barge-in

1. **Decide the customer has finished**: LiveKit's turn detector does not support Thai, in either the text model or the audio model, so set `turn_detection="vad"` or `"stt"`. Silero VAD accepts 8 kHz audio directly and takes under 1 ms per 30 ms chunk on CPU.
2. **When the customer interrupts, do all 4 things at the same moment**: (1) stop playing audio immediately (2) clear the audio queue that was generated but not yet played (3) cancel the pending LLM answer and TTS jobs (4) trim the conversation history to only what the customer actually heard. If you skip (2) the customer hears a leftover piece of the old audio. If you skip (4) the agent believes it stated all the conditions when the customer never heard them. LiveKit and Pipecat do these 4 for you. If you write your own transport, you must do every one yourself.
3. **A tool that writes data (booking) must never be cancelled silently midway**: Pipecat sets `cancel_on_interruption` to `True` by default. If the booking command reached the appointment system and was then cancelled, we would not know the result. Register the booking tool with `llm.register_function("book_appointment", handler, cancel_on_interruption=False)` or `@tool_options(cancel_on_interruption=False)`. Give the booking tool an idempotency key (a repeated call gives the same result), let it run to completion, and report the result on the next turn. A read-only tool (checking the schedule) may be cancelled.
4. **Guard against false interruptions** (a cough · "อืม" · "ค่ะ ๆ" · road noise): set a minimum audio length before counting it as an interruption. LiveKit has `false_interruption_timeout`, which resumes the previous speech when no words follow. The word counter (`min_words`) splits words on spaces, so a Thai sentence without spaces may count as one word (อนุมาน). Test with real audio, and if the count is wrong, use audio length instead.
5. **Echo**: if the agent's voice feeds back into the microphone, VAD thinks the customer is speaking and the agent stops itself mid-sentence. On the web, use the WebRTC echo cancellation in the browser. On phone lines, test with a real mobile speaker and a landline before launch, then count the false-interruption rate in step 8.

## 6 · The agent's script and tools

- **Short, fixed prompt**: rules, role and example phrases go in the unchanging beginning, and call data goes at the end, so the prompt can be cached and the first token is fast.
- **Answer in spoken language, with a short first sentence**: a short first sentence lets TTS start sooner. Do not use headings, lists or symbols that cannot be read aloud.
- **Never confirm before the tool succeeds**: the correct order is repeat the details back → the customer agrees → call the booking tool → the tool replies with success and an appointment number → only then say "จองเรียบร้อยแล้วค่ะ". If the tool fails or times out, say plainly that the booking has not succeeded, then offer a transfer or a call back.
- **Thai dates and times**: tools always take ISO 8601 values (`2026-11-05T14:00:00+07:00`). Have the LLM convert from speech, then repeat it back in Thai before booking, for example "วันพฤหัสบดีที่ 5 พฤศจิกายน เวลาบ่ายสองโมงนะคะ". Terms the test set must include: B.E. years (2569 is C.E. 2026) · "บ่ายสอง" = 14:00 · "สองทุ่ม" = 20:00 · "เที่ยง" · "พฤหัสหน้า" · "มะรืน". For nicknames and names with several spellings, repeat the spelling back.
- **Write numbers as words before TTS**: Google Chirp 3 HD streaming and Azure text streaming do not accept SSML, so you cannot control number reading with SSML. Convert times, phone numbers and appointment numbers into spoken words before sending.
- **Hand over to a person** when (1) STT is unsure or cannot make out the words twice (2) the customer asks for a person (3) the topic is out of scope, such as severe pain (4) a tool fails repeatedly. Transfer cold (SIP REFER) or warm (the agent briefs the staff member before connecting). Send the call summary along so the customer does not have to explain again.

## 7 · Personal data and phone calls in Thailand

- **Say so before recording**: PDPA (Personal Data Protection Act) section 23 requires notice before or at the time of collection of what is collected, why, for how long, and to whom it is disclosed. Make the first sentence of the call say that this call is recorded and automated, and point to where the full notice can be read.
- **The audio retention period must be a number**: the law sets no number of days, but section 23(3) requires notice of the period, and section 37(3) requires a system to delete when the period ends or the data is no longer needed. The system owner chooses the number. Mark it `(รอยืนยัน)` (awaiting confirmation) until decided, then set an automatic deletion job. "Keep it in case we train a model" is not a stated purpose. To use it that way, you must give notice and have a separate legal basis.
- **Symptoms are health data**: section 26 forbids collecting without explicit consent (with limited exceptions). An appointment agent asks only the type of service (scaling · filling · toothache) and does not probe for detailed symptoms. A transcript that contains symptoms must be protected like a medical record.
- **Sending voice abroad**: a cloud that processes outside Thailand falls under section 28, which requires the destination country to have adequate protection standards or the case to meet an exception. List which region the voice and transcripts go to, then have `pdpa-compliance` decide.
- **A phone number is personal data**: logs and events keep only the last 4 digits or a hashed value. Audio files stay out of logs and Kafka. Keep them in encrypted storage and refer to them by id.
- **SIP trunk**: buy numbers from a licensed provider in Thailand, and ask the provider itself whether SIP can connect to a cloud. The licensing conditions of the NBTC (กสทช., the National Broadcasting and Telecommunications Commission) on this matter (ยังไม่ได้ตรวจ). Restrict the inbound trunk to accept only the provider's IPs. Every SIP password and key lives in a secret store.

## 8 · Measure

| Metric | How to measure | Starting threshold |
|---|---|---|
| Whole-call latency, p50 and p95 | Time from the customer's last word to the agent's first sound, for every turn | As in step 1, question 3 |
| Per-stage latency, p50 and p95 | One span per stage from the step 3 table, in one trace per call (`incidents-and-monitoring`) | Know which stage exceeds its budget |
| Time to stop when interrupted | From the customer starting to speak to the agent going silent | Aim for a few hundred ms (ตัวอย่าง), then measure for real |
| Mid-sentence cut rate | Times the system decided the customer finished when they had not ÷ number of turns, looking at turns that ask for a phone number and name separately | Decides whether the 200 ms silence in step 3 is too short |
| Successful interruption rate | Times the agent stopped and answered the new topic ÷ times the customer meant to interrupt | Measured from a test audio set |
| False interruption rate | Times the agent stopped by itself when the customer did not mean to interrupt (echo · "อืม" · ambient sound) | Lower is better. Measure on both a mobile speaker and a landline. |
| Accuracy of names, dates, times | A test audio set with B.E. years · "บ่ายสอง" · "พฤหัสหน้า" · nicknames, compared with the value sent to the tool | The value sent to the tool must be correct before every booking |
| Confirmation before tool success | Count from transcripts how many times a confirmation came before a successful tool result | 0 times |
| Handover rate and reasons | Handover events with their reasons | Watch the weekly trend |

## 9 · Events to other systems

- Emit per-call events of at least `call.started` · `call.ended` · `appointment.booked` · `appointment.failed` · `call.handed_off`. Every event carries an `event_id` so the receiver can drop duplicates, because events can be delivered twice.
- The payload holds the call id, appointment id, time, result and last 4 digits of the number. It holds no audio file, full transcript or symptoms.
- `appointment.booked` is sent only after the appointment system replies with success. The LINE notification system and the CRM take their input from this event, not from what the agent says.
- Topic · partition key · retry follow `async-messaging`. Reminders over LINE or SMS follow `async-messaging`; the agent never sends them itself.

## Check before sending

1. Every stage of the pipeline streams, and there is a latency budget table that defines the count from the customer's last word.
2. No script or flow says it is booked before the tool replies with success. A tool that writes data has an idempotency key and is not cancelled midway.
3. Interruption does all 4 things (stop audio · clear the queue · cancel the pending answer · trim the history), and there is a way to guard against false interruptions and echo.
4. No turn detector that lacks Thai support is used. Amazon Polly is not proposed for Thai voice.
5. The first sentence says the call is recorded · the audio retention period is a number or `(รอยืนยัน)` · no symptom questions beyond need · the document names the region of every destination that receives voice, transcripts and text sent to the LLM.
6. Every price, model and framework value has a link and the date checked, or the label `(ยังไม่ได้ตรวจ)`.
7. STT · TTS · SIP keys are in a secret store · logs and events hold no full number, audio file or symptoms.
8. There is a measurement plan following the step 8 table, including a test audio set of Thai dates and times.

## References

- [`worked-example.md`](worked-example.md) — open when you want a full dental-clinic example of the steps
- [`sources.md`](sources.md) — open when you must re-check a dated fact or link
