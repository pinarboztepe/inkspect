# Inkspect

[Open the live demo](https://inkspect.pinarboztepe.com/) · [Explore the scroll logic](src/story.mjs) · [View tests](test/story.test.mjs)

What happens when a balance is exactly zero? I built this interactive landing page to show how a code review can catch a small mistake with a real consequence. Scroll to follow the detective from the first clue to a failing check, then watch `balance > 0` become `balance >= 0`.

## Tech Stack

- **RustJX** provides the application framework.
- **React** renders the interface and character poses.
- **JavaScript** maps scroll position to scenes and animation timing.
- **CSS** handles responsive layouts and sprite animations.
- **Vercel** hosts the live demo.

## Frontend approach

- **React and scroll position** — The story maps the distance travelled through one section to seven scenes. Scrolling back restores earlier poses and the original comparison.
- **Character animation** — CSS background positions select poses from sprite sheets. Intermediate poses bridge the changes in costume and expression. Reduced motion skips those frames.
- **Code review** — A circular reveal expands around the magnifying glass. The character slows down during the close-up so the reader can compare the condition with the requirement.

## Run locally

From the repository root, serve the static files with Python 3.

```sh
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000) and scroll through the story. No API keys or backend are required.

## Repository contents

This portfolio repository covers the landing page. The code review is a scripted demonstration. Inkspect’s review engine and account services are outside this project.

- [dist](dist/) contains the deployed HTML, JavaScript, CSS and sharing image. The original unbundled React components were unavailable.
- [src/story.mjs](src/story.mjs) reconstructs the timeline from the production bundle as a readable standalone function. The deployed bundle runs its own copy of the logic. Editing this module will not change the demo.
- [test/story.test.mjs](test/story.test.mjs) checks the reconstructed timeline, including the exact scroll threshold for the correction.

Run the tests with Node.js 20 or later.

```sh
node --test
```
