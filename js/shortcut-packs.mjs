// Interactive Blender shortcuts for the 3D Viewport. The generic `mod` flag
// uses Ctrl on Windows/Linux and Command on macOS for the Save command.
export const BLENDER_SHORTCUTS = [
  { id: 'blender-move', name: 'Move / Grab', code: 'KeyG' },
  { id: 'blender-rotate', name: 'Rotate', code: 'KeyR' },
  { id: 'blender-scale', name: 'Scale', code: 'KeyS' },
  { id: 'blender-add', name: 'Add menu', code: 'KeyA', shift: true },
  { id: 'blender-edit', name: 'Toggle Edit Mode', code: 'Tab' },
  { id: 'blender-extrude', name: 'Extrude', code: 'KeyE' },
  { id: 'blender-duplicate', name: 'Duplicate', code: 'KeyD', shift: true },
  { id: 'blender-render', name: 'Render image', code: 'F12' },
  { id: 'blender-save', name: 'Save Blender file', code: 'KeyS', mod: true },
];

// Centralize matching so unmodified keys are correctly compared with false
// instead of undefined (Boolean(event.ctrl) can never equal undefined).
export function shortcutMatches(shortcut, event, code, isMac) {
  if (shortcut.code !== code) return false;
  const wantCtrl = shortcut.ctrlMac ? true : shortcut.meta ? false : !!shortcut.mod && !isMac;
  const wantMeta = shortcut.ctrlMac ? true : shortcut.meta ? true : !!shortcut.mod && isMac;
  return !!event.ctrl === wantCtrl && !!event.meta === wantMeta &&
    !!event.alt === !!shortcut.alt && !!event.shift === !!shortcut.shift;
}
