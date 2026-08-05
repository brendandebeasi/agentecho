export function formatHotkeyFromEvent(e: KeyboardEvent): string | null {
  const key = e.key;

  if (['Control', 'Shift', 'Alt', 'Meta'].includes(key)) return null;

  const parts: string[] = [];
  if (e.ctrlKey) parts.push('Ctrl');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey) parts.push('Shift');
  if (e.metaKey) parts.push('Meta');

  const mainKey = key.length === 1 ? key.toUpperCase() : key;
  parts.push(mainKey);

  return parts.join('+');
}

export function eventMatchesHotkey(e: KeyboardEvent, hotkey: string): boolean {
  if (!hotkey) return false;

  const parts = hotkey.split('+');
  const mainKey = parts[parts.length - 1];
  const modifiers = parts.slice(0, -1);

  if (e.ctrlKey !== modifiers.includes('Ctrl')) return false;
  if (e.altKey !== modifiers.includes('Alt')) return false;
  if (e.shiftKey !== modifiers.includes('Shift')) return false;
  if (e.metaKey !== modifiers.includes('Meta')) return false;

  const eventKey = e.key.length === 1 ? e.key.toUpperCase() : e.key;
  return eventKey === mainKey;
}
