import test from 'node:test';
import assert from 'node:assert/strict';
import { storyAt } from '../src/story.mjs';

test('scrolling past either end holds the first or last pose', () => {
  assert.equal(storyAt(-1).pose, 'key-0');
  assert.equal(storyAt(2).pose, 'key-6');
});

test('all seven scenes are reachable in order', () => {
  const scenes = new Set(Array.from({length: 1001}, (_, i) => storyAt(i / 1000).scene));
  assert.deepEqual([...scenes], [0, 1, 2, 3, 4, 5, 6]);
});

test('reduced motion skips the coat transition without changing the scene', () => {
  assert.equal(storyAt(0.2).pose, 'between-1');
  assert.equal(storyAt(0.2, true).pose, 'key-1');
});

test('the fix appears at the threshold while the lens is fully open', () => {
  assert.equal(storyAt(0.7349).fixed, false);
  assert.equal(storyAt(0.735).fixed, true);
  assert.equal(storyAt(0.735).zoom, 1);
  assert.equal(storyAt(0.9).zoom, 0);
});

test('the last transition ends on the closing pose', () => {
  assert.equal(storyAt(0.91).pose, 'between-5');
  assert.equal(storyAt(0.925).pose, 'key-6');
});
