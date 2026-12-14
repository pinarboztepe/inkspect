// Readable reconstruction of the timeline in the deployed React bundle.
const starts = [0, 0.14, 0.32, 0.45, 0.57, 0.69, 0.89];
const clamp = value => Math.max(0, Math.min(1, value));

export function storyAt(progress, reducedMotion = false) {
  const scroll = clamp(progress);
  // Slow the character down while the reader inspects the code.
  let position;
  if (scroll < 0.52) position = scroll * 1.46;
  else if (scroll < 0.9) position = 0.7592 + (scroll - 0.52) * 0.34;
  else position = 0.89 + (scroll - 0.9) * 1.1;

  const scene = starts.findLastIndex(start => position >= start);
  const transition = scene < 5
    ? position >= starts[scene + 1] - 0.043
    : scene === 6 && scroll < 0.925;

  // Ease the magnifying glass in and out with a flat slope at both ends.
  const enter = (scroll - 0.52) / 0.115;
  const exit = (0.9 - scroll) / 0.105;
  const amount = clamp(Math.min(enter, exit));

  return {
    scene,
    pose: transition && !reducedMotion
      ? `between-${Math.min(scene, 5)}`
      : `key-${scene}`,
    zoom: amount * amount * (3 - 2 * amount),
    fixed: scroll >= 0.735
  };
}
