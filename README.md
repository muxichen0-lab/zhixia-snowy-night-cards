# 知夏的雪夜卡牌 · Zhixia's Snowy-Night Cards

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/muxichen0-lab/zhixia-snowy-night-cards/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/muxichen0-lab/zhixia-snowy-night-cards/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Entered in the [make.fun card game bounty](https://make.fun/bounty/best-card-game-20261218-0000).

On the night the snow sealed the mountain, the Cold Visitor knocked on the
cabin door, meaning to blow the warmth out of the room one breath at a time.
Zhixia — silver-white hair, white cat ears, a light-blue ribbon and a small
silver bell — tied her ribbon, rang her bell, and defended the fire with a
hand of snowy-night cards.

A complete, original, fully offline card duel in a single HTML file.

## How to play

Open `game/index.html` in a desktop browser — no network, account, or
install needed.

- You and the Cold Visitor each start with **30 Warmth** and a 24-card deck.
- Each turn you get **Candlelight** to spend (3 at first, growing to 7);
  the number in a card's gold coin is its cost.
- Click a card you can afford to play it. Cards belong to five suits, told
  apart by colour and shape: 🔔 Bell (damage), ❄️ Snow (damage, some
  piercing), 🍵 Tea (healing), 🎀 Ribbon (shield), 🐱 Cat (draw and drain).
- Shield absorbs damage before Warmth is lost. Press **End turn** (or
  Enter) and the Visitor plays its own hand against you, card by card.
  Its intent line warns how much damage it is holding.
- Play three cards in one turn to ring the **Bell Combo** （连铃） for +4 shield.
- From round 10 the cold deepens: both sides lose Warmth every round,
  ignoring shield, so the night always ends. First to bring the other
  side's Warmth to 0 wins.

Keyboard: number keys 1–8 play a card, Enter/Space ends the turn, R restarts.

## Tech

Pure HTML/CSS/JavaScript, no libraries, fonts, images, or network requests.
Both portraits are hand-drawn inline SVG; the falling snow is a small
canvas; card chimes are tiny original WebAudio synth tones. The opponent
picks its plays by scoring damage, healing when hurt, shield, and card draw.
