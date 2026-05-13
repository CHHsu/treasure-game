# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Interactive Treasure Box Game — players click three treasure chests; one hides treasure (+$100), two hide skeletons (-$50). The game ends when the treasure is found or all boxes are opened.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server at http://localhost:3000 (auto-opens browser)
npm run build     # Production build → build/ folder (ESNext target)
```

No test framework is installed.

## Architecture

All game logic lives in `src/App.tsx`. `src/main.tsx` mounts `<App />` directly with no wrapping providers.

**State shape:**
```typescript
interface Box { id: number; isOpen: boolean; hasTreasure: boolean; }
// useState: boxes: Box[], score: number, gameEnded: boolean
```

**Key functions:**
- `initializeGame()` — randomly assigns treasure to one of 3 boxes, resets all state. Called once on mount via `useEffect`.
- `openBox(boxId)` — score mutation happens inside a `setBoxes` updater callback using a closure over `score`. This is a stale-closure pattern that is safe in practice because only one box fires per click.
- `getGameResult()` — returns `'WIN' | 'TIE' | 'LOSS'`. The `'TIE'` branch (`score === 0`) is unreachable in normal play since opening any box always changes the score.

## Non-Obvious Details

**Framer Motion import** — the package is named `motion`, not `framer-motion`. Always import as:
```typescript
import { motion } from 'motion/react';
```

**Versioned aliases in `vite.config.ts`** — shadcn/ui components internally import peer deps with pinned version suffixes (e.g., `vaul@1.1.2`). The alias block strips those suffixes so Vite can resolve the actual installed package. Do not remove these aliases.

**shadcn/ui scaffolding** — 30+ components exist in `src/components/ui/`, but only `Button` is consumed in game code. The rest are scaffolded and untested in this project.

**Custom cursor** — `src/assets/key.png` is used as a CSS cursor via inline `style` on each chest `motion.div`, reverting to `default` once the box is opened.

**Audio** — sound effects use `new Audio(src).play()` on each click with no AudioContext pooling or cleanup.

## Code Style

- Single-line comments on new functions explaining usage and parameters
- TypeScript interfaces for all data structures

## `@` Path Alias

`@` maps to `src/`:
```typescript
import { Button } from '@/components/ui/button';
```
