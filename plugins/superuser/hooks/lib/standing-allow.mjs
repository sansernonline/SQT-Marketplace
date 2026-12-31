// The person types "allow" about a kind of action: remind the agent to write it down, so the next chat does not ask again
// (owner 2026-12-31: "ถ้าอะไรบอกว่า allow คือให้จำไว้เลย") · the rule itself: skills/superuser/references/autonomy.md, "Pre-approved"
// Only a reminder: this file grants nothing, and the agent judges whether the words are a leave at all
const LEAVE = /(?<![\w-])allow(?!list|[\w-])|(?<!ใบ|สัญญา|ขอ|ไม่|ไม่ได้|ไม่เคย|อย่า|ห้าม)อนุญาต|(?<!ไม่|ไม่ได้)ให้สิทธิ์|ไม่ต้อง(มา)?(ถาม|ขออนุญาต|ขอ)(ผม|ฉัน|เรา|พี่)?(อีก|ซ้ำ|ทุกครั้ง|แล้ว)|\b(no need to|don['’]?t|do not|stop) ask(ing)?( me)?( about (this|that|it))? (again|every time|any ?more)\b/i;
const NOT_LEAVE = /\b(do not|don['’]?t|never|not|dis|cannot|can['’]?t|does|doesn['’]?t|won['’]?t|wouldn['’]?t|shouldn['’]?t|which|that|will|would|should|must|only) allow\b|(ไม่|อย่า(เพิ่ง)?|ห้าม|คำว่า)\s*(ให้\s*|กด\s*)?(allow|อนุญาต)|ควร\s*(allow|อนุญาต)[^\n]{0,20}(ไหม|มั้ย|หรือ)|ปุ่ม\s*(allow|อนุญาต)[^\n]{0,12}ไม่(ได้|ติด|ขึ้น|ทำงาน)|^\s*>.*$|\ballow (the |our |my |all )?(users?|customers?|visitors?|guests?|admins?|people|members?|clients?)\b|ให้(ผู้ใช้|ลูกค้า|สมาชิก|แอดมิน)[^\n]{0,20}(allow|อนุญาต)/gim;

/** text = what the person typed, pastes already taken out */
export function allowNotice(text) {
  const words = String(text ?? "").slice(0, 5000).replace(/```[\s\S]*?(```|$)|`[^`\n]*`/g, " ").replace(NOT_LEAVE, " ");
  if (!LEAVE.test(words)) return "";
  return "Leave to remember: if these words allow a kind of action from now on, save it this turn as อนุญาตล่วงหน้า under \"กติกา\" in this project's CONTEXT.md, or in ~/.claude/superuser-style.md when said for every project or about the whole machine: action · where · the user's words · date, no wider than they said. Never payment, passwords, deleting real data or messages in the user's name. How: superuser references/autonomy.md, Pre-approved";
}
