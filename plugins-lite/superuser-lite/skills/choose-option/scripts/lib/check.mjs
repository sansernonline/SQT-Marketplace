// Check values on entry · a bad value must stop and name the field, not carry on as NaN and print a wrong "ผล:" line
export function num(value, label, { min = -Infinity, above } = {}) {
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`${label} must be a number (got ${JSON.stringify(value)})`);
  if (above !== undefined && !(value > above)) throw new Error(`${label} must be greater than ${above} (got ${value})`);
  if (value < min) throw new Error(`${label} must not be below ${min} (got ${value})`);
  return value;
}

export function oneOf(value, allowed, label) {
  if (!allowed.includes(value)) throw new Error(`${label} must be ${allowed.join(" or ")} (got ${JSON.stringify(value)})`);
  return value;
}

export function list(value, label) {
  if (!Array.isArray(value) || !value.length) throw new Error(`${label} must be a list with at least 1 value`);
  value.forEach((x, i) => { if (x === null || x === undefined) throw new Error(`${label}[${i}] is empty`); });
  return value;
}

// A duplicate name makes the result point at the wrong item (both get ticked) · accepts a list of names or a list of objects with a name
export function unique(items, label = "name") {
  const names = items.map((x) => (typeof x === "object" ? x.name : x));
  const dup = names.find((n, i) => names.indexOf(n) !== i);
  if (dup !== undefined) throw new Error(`duplicate ${label}: ${dup}`);
  return items;
}
