// Keyboard answers for a multiple-choice question. Pure, so scripts/test-logic.mjs covers it.

/**
 * Which option a key press picks, or -1: "1" to "8" and "a" to "h", as far as
 * `count` options go (a four-option question takes 1 to 4 and a to d). A key held
 * down, or pressed with Ctrl, Alt or Cmd (a browser shortcut), picks nothing.
 */
export function optionForKey(e, count) {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return -1;
  const k = String(e.key).toLowerCase();
  if (k.length !== 1) return -1;
  const idx = '12345678'.includes(k) ? '12345678'.indexOf(k) : 'abcdefgh'.indexOf(k);
  return idx >= 0 && idx < count ? idx : -1;
}

/** True when the key press is going into a text box, so it must not pick an answer. */
export const typingIn = (el) => Boolean(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)));
