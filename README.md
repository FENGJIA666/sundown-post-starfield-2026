# Sundown Post

Open `index.html` in a modern browser and click **Start drive**. Keep the files in this folder together. No installation, network, server or API key is needed. The game starts muted. Click **Sound off** to enable synthesized chimes on browsers with Web Audio.

## Get both vans to the ferry

One wheel controls two vans. The coral van drives on the left, the mint van on the right. Moving one toward the water moves the other toward the opposite shore. Bring at least 14 letters in **each** bag to the ferry in 18 gates. Three collisions end the drive early.

| Command | Keyboard | Touch or mouse |
| --- | --- | --- |
| Start | Space | Start drive |
| Set the gap | 1 wide, 2 middle, 3 close | Wide, Middle, Close |
| Widen or narrow by one lane | Left or A, Right or D | Tap the next gap |
| Pause and resume | P or Space | Pause, Resume |
| Retry this road | R | Restart or Retry route |
| Change the route after a run | Tab to New route and press Enter | New route |

The three signs preview the next gate. A gold 2 means a double pickup. A parked car marked × costs one heart. When both colors appear together in one position, take them both. A full change from Wide to Close takes 16 simulation ticks, about 0.27 seconds. Each gate scores once, using the nearest lane at the crossing. An exact midpoint rounds toward the divider.

## Replay route 7

Start a fresh page. Choose one position for each new gate, in order.

```text
Marina       2 3 2 2 2 3
Midtown      3 2 2 2 1 3
Ferry Pier   3 1 2 2 1 2
```

This brings in 17 coral and 16 mint letters without a collision. Retry and choose coral at every fork to see a different ending with 25 coral and only 3 mint. Now try `232223 322212 323331`. You still have 28 letters, this time split 14 and 14, so both bags make it aboard. Keep the vans in the middle to try the collision ending.

## How it works

- `route.js` builds 18 gates from a route number between 1 and 999. The three districts shorten the time between gates. Each route shuffles positions and letter values drawn from one of two reward mixes.
- `play.js` handles controls, the 60 Hz simulation clock, the guide and synthesized effects.
- `art.js` draws the sunset, traffic, road, mail and city in Canvas 2D. The browser supplies system fonts. All graphics and sound are generated locally.
- `index.html` and `style.css` provide the responsive layout and on-screen controls.

## Check the routes

With Node.js 18 or newer, run `node tests.cjs` in this folder. The checks replay a collision-free solution for every route, compare single-color and alternating strategies, and test pause, restart and movement boundaries. For the first 240 routes, a separate counter merges states with equal bag totals and hits to count all winning lane sequences. It finds 17,660 wins out of 387,420,489 possible input sequences on each of those routes. These are counts of discrete choices, not estimates of human success.

The browser checks used Chromium with keyboard input and simulated touch. Physical phones and player difficulty have not been tested. The game models lane choices at crossings only. Steering between gates cannot cause a collision.

## AI contributions and production tools

I’m the solo creator and producer of Sundown Post. Codex assisted with the game design, programming, Canvas artwork, sound, automated tests, documentation, slides and captioned recording. Claude reviewed the route calculations and test results. Its questions focused on the mirror controls, whether both delivery quotas were reachable, whether a single car could cost two hearts and whether alternating colors could win every route. Neither model runs during play.

Production tools included Node.js, Python, Chromium, Playwright, FFmpeg and Poppler. The video uses scripted keyboard input on a live game and includes actual source excerpts and test output. Its captions carry the narration. The interactive game has optional sound.
