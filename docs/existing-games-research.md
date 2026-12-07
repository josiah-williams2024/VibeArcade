# Existing games research

Reviewed 2026-12-07 from the public `main` branches. The repositories were inspected read-only; neither game repository was modified.

## Executive summary

- Both projects are Laravel 13 / PHP 8.3 applications using Inertia, Vue 3, TypeScript, Vite 8, and Tailwind CSS 4—not React applications. Their games are designed to run entirely in one browser on one shared computer, so the lounge should launch them as independent sites rather than share code or runtime state with them ([Codenames dependencies](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/package.json), [Hues and Cues dependencies](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/package.json), [Hues and Cues browser-only ADR](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/docs/adr/0001-the-game-runs-entirely-in-the-browser.md)).
- Codenames has a playable single-page implementation at `/`. Hues and Cues is not yet a playable game on `main`: `/` is still the Laravel welcome page, while `/board-preview` exposes a developed colour-board preview and the full game remains a specification ([Codenames route](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/routes/web.php), [Hues and Cues routes](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/routes/web.php), [Hues and Cues game specification](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/docs/specs/0001-playing-a-game.md)).
- Neither repository advertises a deployment URL in GitHub's About panel, contains a deployment workflow, README, standalone `LICENSE` file, or ready-made screenshot/thumbnail asset. The lounge therefore needs configurable `playUrl` values and lounge-owned thumbnails; publication and licensing should be confirmed with the repository owner before launch ([Codenames repository](https://github.com/dakal-vehikl/codenames-with-matt), [Hues and Cues repository](https://github.com/dakal-vehikl/hues-and-cues-with-matt)).

## Codenames

### Current product

- A playable, single-screen, pass-and-play Codenames proof of concept. Two teams share one computer; clues are spoken, the app tracks a randomized 5×5 board, team turns, revealed cards, remaining cards, the assassin, and the winner. A trust-based Spymaster View reveals the key ([domain description](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/CONTEXT.md), [game page](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/resources/js/pages/Game.vue), [game rules](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/resources/js/game/game.ts)).
- All game state is in the browser and refresh starts a new game; Laravel only serves the Inertia page. There are no multiplayer rooms, accounts, persistence, or API endpoints for the lounge to integrate with ([proof-of-concept specification](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/.scratch/codenames-poc/spec.md)).
- The sole launch route is `/` ([route definition](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/routes/web.php)). No public production origin is declared, so only the path—not a usable external play URL—can currently be recorded.
- Player count is team-based and not validated. The repository describes two teams sharing one screen but declares no minimum or maximum number of humans. The lounge should avoid inventing an exact count; use “2 teams” or mark the count as “not specified” until the owner chooses product copy ([domain description](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/CONTEXT.md)).

### Stack, setup, and quality signals

- Backend shell: Laravel 13, PHP `^8.3`, Inertia Laravel, and Wayfinder. Frontend: Vue 3, TypeScript, Inertia Vue, Tailwind CSS 4, and Vite 8. Tests use Vitest for pure game rules and Pest/PHPUnit for the server smoke test ([Composer manifest](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/composer.json), [npm manifest](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/package.json), [Vite config](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/vite.config.ts)).
- `composer setup` installs PHP and npm dependencies, creates `.env`, generates the app key, migrates SQLite, and builds frontend assets. Local development runs through `composer dev`; `.env.example` defaults to `http://localhost:8000` and SQLite ([Composer scripts](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/composer.json), [environment example](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/.env.example)).
- GitHub Actions runs linting, formatting, type checks, PHP tests, and the frontend Vitest suite on pushes to `main` and pull requests ([CI workflow](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/.github/workflows/tests.yml)). No deployment workflow is present.

### Thumbnail and metadata implications

- There is no screenshot or game artwork in `public/`; only generic favicons/touch icons. The strongest thumbnail source is a lounge-owned screenshot of the 5×5 game board rendered from `Game.vue`. Do not use the generic favicon as the game image ([public assets](https://github.com/dakal-vehikl/codenames-with-matt/tree/main/public), [game page](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/resources/js/pages/Game.vue)).
- No README or standalone license text exists. `composer.json` labels the Laravel project package as MIT, but that metadata is not a substitute for a repository license grant; confirm licensing before redistributing code or artwork. Linking to the independently hosted game and repository does not require copying its code ([Composer manifest](https://github.com/dakal-vehikl/codenames-with-matt/blob/main/composer.json), [repository root](https://github.com/dakal-vehikl/codenames-with-matt)).

## Hues and Cues

### Current product

- The intended game is a pass-and-play party game for 3–10 people on one shared computer. The specification covers player setup, secret targets and cues, marker placement, scoring, ties, and browser persistence ([game specification](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/docs/specs/0001-playing-a-game.md)).
- `main` does not yet expose that full game. `/` maps to the untouched Laravel `Welcome` page; `/board-preview` maps to a generated 30×16 colour board preview. Treat the game as “coming soon” until the root route becomes playable and is verified ([routes](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/routes/web.php), [welcome page](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/resources/js/pages/Welcome.vue), [board preview](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/resources/js/pages/BoardPreview.vue)).
- The architecture decision is browser-only: Laravel serves the page but holds no game state; planned game state persists in `localStorage`. Future real multiplayer would require moving the domain rules server-side ([browser-only ADR](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/docs/adr/0001-the-game-runs-entirely-in-the-browser.md)).
- No production origin is declared. `/board-preview` is a useful review route, not an appropriate player launch target; the eventual lounge entry should remain disabled until a deployed playable route is supplied.

### Stack, setup, and quality signals

- The core stack matches Codenames: Laravel 13 / PHP `^8.3`, Inertia, Vue 3, TypeScript, Tailwind CSS 4, and Vite 8. This repository additionally uses Vite+ (`vp`) for build/check commands and Playwright for planned real-browser testing ([Composer manifest](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/composer.json), [npm manifest](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/package.json)).
- Setup and local development use `composer setup` and `composer dev`, with SQLite configured by default. CI runs Vite+ checks, Vue type checking, PHP static analysis, formatting, and PHP tests; the ADR explicitly notes browser tests are not part of CI ([Composer scripts](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/composer.json), [CI workflow](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/.github/workflows/tests.yml), [browser-only ADR](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/docs/adr/0001-the-game-runs-entirely-in-the-browser.md)). No deployment workflow is present.

### Thumbnail and metadata implications

- There is no screenshot or bespoke game image in `public/`. The generated colour board is visually distinctive and can supply a lounge-owned screenshot/thumbnail, but label the card “Coming soon” because the preview is not the game ([public assets](https://github.com/dakal-vehikl/hues-and-cues-with-matt/tree/main/public), [board preview](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/resources/js/pages/BoardPreview.vue)).
- No README or standalone license text exists. As with Codenames, `composer.json` says MIT for the project package, but licensing should be confirmed before copying assets or code ([Composer manifest](https://github.com/dakal-vehikl/hues-and-cues-with-matt/blob/main/composer.json), [repository root](https://github.com/dakal-vehikl/hues-and-cues-with-matt)).

## Implications for the gaming lounge

1. Keep the lounge integration deliberately shallow: a static registry entry with `title`, `description`, `status`, player/team copy, `thumbnail`, `playUrl`, and `repositoryUrl`. Open `playUrl` as an external destination; do not iframe or import either game's code.
2. Model `playUrl` as optional and status independently (`playable` / `coming-soon`). Codenames can become playable once its deployment origin is supplied. Hues and Cues should start as coming soon.
3. Treat thumbnail files and marketing copy as lounge-owned metadata. This avoids runtime coupling and the fragility of hotlinking GitHub assets. Confirm permission for any screenshot that reproduces game UI.
4. Do not infer availability from repository existence. A small manual readiness checklist—deployed HTTPS URL, root route verified, mobile/laptop smoke test, owner-approved description/player count, screenshot permission—should gate `playable` status.
5. No CORS, shared authentication, API, or backend work is needed for the MVP because the lounge only links out. Future shared presence/rooms/authentication would require explicit contracts and changes inside each game; neither current repository exposes such an integration seam.

## Access and confidence notes

- Both repositories were publicly readable and were inspected at their `main` branch source as of the review date.
- GitHub showed no repository website/deployment URL. A deployed instance could exist outside repository metadata, so the conclusion is “not discoverable from the repository,” not “does not exist.”
- No game was executed locally for this planning review; current playability conclusions come from route definitions, page source, specifications, and manifests.
