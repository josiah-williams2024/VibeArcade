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

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing source. Pushes to `main` then build and deploy the lounge automatically; the workflow can also be run manually from the Actions tab.

The workflow builds for `/<repository-name>/`, so this repository's default project-site address is expected to be `https://josiah-williams2024.github.io/VibeArcade/` once Pages is enabled and deployment succeeds. For a custom domain or a user/organization root site, change the build's `--base` to `/`.

## Adding a game

Add one typed entry to `src/data/games.ts`. A game can include a repository link before it has a deployed play URL; cards only show an active play action when `playUrl` is present.

### Local game repositories

Clone your game forks into `games/`, for example:

```bash
git clone git@github.com:josiah-williams2024/VibeArcade-CodeNames.git games/VibeArcade-CodeNames
```

The `games/` directory is ignored by the lounge's Git repository. Each game retains its own Git history, dependencies, development server, and deployment. Commit and push changes from inside the relevant game directory. Local clones are not included in the lounge's GitHub Pages build; deploy each game separately and add its deployed URL to the lounge registry.

The lounge intentionally does not import code or state from the individual game repositories.
