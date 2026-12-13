// Keyboard answers for a four-option question. Pure, so scripts/test-logic.mjs covers it.

/**
 * Which option a key press picks, or -1: "1" to "4" and "a" to "d". A key held
 * down, or pressed with Ctrl, Alt or Cmd (a browser shortcut), picks nothing.
 */
export function optionForKey(e, count) {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return -1;
  const k = String(e.key).toLowerCase();
  if (k.length !== 1) return -1;
  const idx = '1234'.includes(k) ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
  return idx >= 0 && idx < count ? idx : -1;
}
