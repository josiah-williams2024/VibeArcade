# Vibe Arcade

A central gaming lounge for discovering multiplayer board games built by Vehikl developers.

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Adding a game

Add one typed entry to `src/data/games.ts`. A game can include a repository link before it has a deployed play URL; cards only show an active play action when `playUrl` is present.

The lounge intentionally does not import code or state from the individual game repositories.
