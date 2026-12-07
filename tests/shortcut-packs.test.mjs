import test from 'node:test';
import assert from 'node:assert/strict';
import { BLENDER_SHORTCUTS, shortcutMatches } from '../js/shortcut-packs.mjs';

test('Blender pack has nine distinct, useful shortcuts', () => {
  assert.equal(BLENDER_SHORTCUTS.length, 9);
  assert.equal(new Set(BLENDER_SHORTCUTS.map((s) => s.id)).size, 9);
  assert.ok(BLENDER_SHORTCUTS.some((s) => s.code === 'Tab'));
  assert.ok(BLENDER_SHORTCUTS.some((s) => s.code === 'F12'));
});

test('unmodified Blender shortcuts match real key events', () => {
  const move = BLENDER_SHORTCUTS.find((s) => s.id === 'blender-move');
  assert.ok(shortcutMatches(move, {}, 'KeyG', false));
  assert.ok(shortcutMatches(move, {}, 'KeyG', true));
  assert.equal(shortcutMatches(move, { shift: true }, 'KeyG', false), false);
  assert.equal(shortcutMatches(move, {}, 'KeyR', false), false);
});

test('Shift+A matches only the Add menu combination', () => {
  const add = BLENDER_SHORTCUTS.find((s) => s.id === 'blender-add');
  assert.ok(shortcutMatches(add, { shift: true }, 'KeyA', false));
  assert.equal(shortcutMatches(add, {}, 'KeyA', false), false);
});

test('Save catches Ctrl+S on Windows/Linux and Command+S on macOS', () => {
  const save = BLENDER_SHORTCUTS.find((s) => s.id === 'blender-save');
  assert.ok(shortcutMatches(save, { ctrl: true }, 'KeyS', false));
  assert.ok(shortcutMatches(save, { meta: true }, 'KeyS', true));
  assert.equal(shortcutMatches(save, { meta: true }, 'KeyS', false), false);
  assert.equal(shortcutMatches(save, { ctrl: true }, 'KeyS', true), false);
});

test('ordinary shortcuts keep legacy control + meta and modifier semantics', () => {
  assert.ok(shortcutMatches({ code: 'KeyC', mod: true }, { ctrl: true }, 'KeyC', false));
  assert.ok(shortcutMatches({ code: 'KeyC', mod: true }, { meta: true }, 'KeyC', true));
  assert.ok(shortcutMatches({ code: 'Space', ctrlMac: true }, { ctrl: true, meta: true }, 'Space', true));
});
