// Read a shell command the way bash does, for lib/permit.mjs: quotes and backslashes are resolved, so "-delete" and \.\. show what they really are
//   → [{ words: [{ text, isDynamic, hasGlob, hasVariable, hasBrace, isHome }], writes: [word], next: "&&" | "||" | ";" | "|" | "" }]
//     isDynamic = any of the last three: bash changes the text · they say how, for a caller that can follow it
//   → null for anything this reader does not follow (substitution, heredoc, background &, subshell): the caller then asks
const EXPANDS = /^\$[\w{@*#?!$-]/;   // a lone $ at the end of a word, as in "foo$", is only a character

export function shellCommands(source) {
  const commands = [];
  let command = { words: [], writes: [] }, word = null, isTarget = false, i = 0;
  const text = String(source).replace(/\\\r?\n/g, "");
  const open = () => (word ??= { text: "", isDynamic: false, hasGlob: false, hasVariable: false, hasBrace: false, isHome: false });
  const endWord = () => {
    if (word) (isTarget ? command.writes : command.words).push(word);
    if (word) isTarget = false;
    word = null;
  };
  const endCommand = (next) => {
    endWord();
    if (command.words.length || command.writes.length) commands.push({ ...command, next });
    command = { words: [], writes: [] };
  };
  while (i < text.length) {
    const c = text[i], two = text.slice(i, i + 2);
    if (c === "`" || two === "$(" || two === "$'" || two === '$"' || two === "<<" || two === "<(" || two === ">(" || c === "(" || c === ")") return null;
    if (c === "'") {
      const end = text.indexOf("'", i + 1);
      if (end < 0) return null;
      open().text += text.slice(i + 1, end); i = end + 1;
    } else if (c === '"') {
      open();
      for (i++; text[i] !== '"'; i++) {
        if (i >= text.length || text[i] === "`" || text.slice(i, i + 2) === "$(") return null;
        if (EXPANDS.test(text.slice(i, i + 2))) word.isDynamic = word.hasVariable = true;
        if (text[i] === "\\" && /[$`"\\]/.test(text[i + 1] ?? "")) i++;
        word.text += text[i];
      }
      i++;
    } else if (c === "\\") { open().text += text[i + 1] ?? ""; i += 2; }
    else if (c === "#" && !word) { while (i < text.length && text[i] !== "\n") i++; }
    else if (/[ \t\r]/.test(c)) { endWord(); i++; }
    else if (c === "\n" || c === ";") { if (isTarget && !word) return null; endCommand(";"); i++; }
    else if (two === "&&" || two === "||") { endCommand(two); i += 2; }
    else if (c === "|") { endCommand("|"); i += two === "|&" ? 2 : 1; }
    else if (c === ">" || two === "&>") {
      if (word && /^\d+$/.test(word.text)) word = null;   // 2> : the number is the stream, not a word
      endWord();
      const [sign] = /^(&>>?|>>|>\||>&|>)/.exec(text.slice(i));
      i += sign.length;
      const stream = sign === ">&" && /^\s*(\d+|-)(?=[\s;&|]|$)/.exec(text.slice(i));
      if (stream) i += stream[0].length; else isTarget = true;
    } else if (c === "<") { endWord(); i++; }
    else if (c === "&") return null;
    else {
      open();
      if (EXPANDS.test(two)) word.isDynamic = word.hasVariable = true;
      if (c === "{" || c === "}") word.isDynamic = word.hasBrace = true;
      if (c === "~" && !word.text) word.isDynamic = word.isHome = true;
      if (c === "*" || c === "?" || c === "[") word.hasGlob = true;
      word.text += c; i++;
    }
  }
  if (isTarget && !word) return null;
  endCommand("");
  return commands;
}
