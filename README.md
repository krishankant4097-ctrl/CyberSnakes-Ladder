# CyberRun

Cybersecurity Snakes & Ladders Game.

A 16 × 16 = **256-cell** board cybersecurity awareness game. Collect **Good Practices** to climb **Ladders**, and **Bad Practices** trigger **Snakes**. Reach **Cell 256** to win.

## Gameplay

- Roll the dice.
- Move across the 256-cell board.
- Collect Good Practices.
- Good Practices activate Ladders (+10).
- Bad Practices activate Snakes (−10).
- Reach Cell 256 to win.

## Features

- 256-cell board (16 × 16, serpentine numbering)
- 17 Good Practices (Ladders)
- 16 Bad Practices (Snakes)
- Cybersecurity theme
- Dice gameplay (1–6)
- Animations & visual effects
- Sound (Web Audio — no files required)
- Save / Resume (localStorage)
- Settings (sound, music, SFX, reduced motion, screen shake, event labels)
- Responsive UI (desktop / tablet / mobile)
- Keyboard controls
- Fullscreen support

## Controls

| Key        | Action        |
|------------|---------------|
| SPACE / ENTER | Roll dice  |
| ESC        | Pause / Resume |
| M          | Toggle sound  |
| R          | Restart       |

## Developer Checks

In the browser console you can run:

```js
CyberRun.runSystemCheck();  // validates board, events, dice, movement, save, settings, UI
CyberRun.runFinalQA();      // returns PASS / FAIL per category
```

Add `?debug=true` to the URL to enable developer debug overlays on the board.

## Technology

- HTML
- CSS
- JavaScript (vanilla — no frameworks, no build step)

## Structure

```
/
├── index.html
├── style.css
├── game.js
└── README.md
```

## Version

1.0