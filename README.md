# TipMaster World Cup — Matchday Prediction Slip & Head-to-Head Duel Prototype

A lightweight, zero-dependency, zero-tracker interactive prototype built specifically for [`tipmaster.de/world-cup/`](https://tipmaster.de/world-cup/).

## Why This Exists

When inspecting `https://tipmaster.de/world-cup/` live, two product gaps stood out immediately:

1. **World Cup vs. Domestic Mismatch:** `/world-cup/` currently redirects to `/play/en/football-fantasy-manager`, where the interactive onboarding slip shows **domestic club matches** (e.g., RB Leipzig vs. VfB Stuttgart, Wrexham vs. Blackburn), even though the lower half of the page promises World Cup group & knockout matches (`Cup Run 1`, `Group matches`, `Knockout matches`).
2. **Pre-Signup Engagement & Friction:** TipMaster's strongest mechanics — exact-score `- / +` steppers, **knockout home possession % tiebreakers**, **Top 10% vs. All players** consensus splits (seen on `/en/premier-league-predictions`), and private friend duels — are split across pages or gated behind full signup, and the club-name input enforces `>= 10` characters via a late HTML5 tooltip with no upfront hint.

## What It Ships

- **Dedicated World Cup Matchday Slip (DE / EN):** Exact-score `- / +` steppers for Group Stage and Knockout fixtures, faithful to TipMaster's 100% free, zero-betting-odds identity.
- **Knockout Possession % Tiebreaker:** Automatically appears whenever a knockout match is predicted as a draw, mirroring TipMaster's real knockout tiebreaker rule.
- **Top 10% vs. All Players Split Overlay:** Optional 1-X-2 consensus bars modeled on TipMaster's own predictions hub (clearly marked as sample prototype data).
- **Upfront Club Name Validation:** Live `0 / 10 min` character counter solving the hidden `>= 10` char signup friction on the live site.
- **Zero-Backend Head-to-Head Duel Links:** Encodes the entire slip into a compact base64url `?slip=` parameter with 1-click Copy Link, WhatsApp share, and a live side-by-side **Head-to-Head Duel Mode** + matchday scoring simulator (`3 / 2 / 1` points + possession tiebreaker).

## Local Preview

Open `index.html` directly in any browser, or serve locally:

```bash
npx serve .
```
