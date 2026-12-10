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

## Add your game to Vibe Arcade

Vehikl developers are welcome to add games. Each game is an independently built and deployed web app; Vibe Arcade is the lounge that helps people discover and launch it.

### 1. Start with a shared-screen SPA

Build the smallest playable version as a single-page application for one shared screen (for example, a laptop presented over a screen share). Keep the full game loop in one browser first:

- Players can start a new game without creating an account.
- The app explains the minimum player count and how turns work.
- Players can complete an entire game, see the result, and play again.
- Refreshing or leaving the page has an intentional result. Use browser storage if the game should survive a refresh.
- Secret information has a deliberate reveal/pass-the-device interaction so it is not accidentally shown to everyone.
- The layout works on a typical laptop screen and remains usable on mobile.

The standalone Vue app in the [VibeArcade-CodeNames fork](https://github.com/josiah-williams2024/VibeArcade-CodeNames) is the reference. Its shared-screen mode runs in one browser and works without Supabase.

Your game can use any web stack, but it must have:

- its own repository and README;
- documented local setup and quality-check commands;
- an HTTPS deployment with a stable play URL; and
- no dependency on Vibe Arcade's frontend or runtime state.

### 2. Add rooms only when players need separate devices

A shared-screen game does not need a backend or real-time networking. If players need to join from their own devices, evolve the SPA around a game room:

1. A host creates a room and receives a short, shareable room code or join link.
2. Players join the room, choose a display name, and wait in a lobby.
3. Choose where authoritative game state lives. CodeNames keeps it in the host’s browser, so the host keeps their tab open during play. A server-owned match is another option when play needs to continue after the host leaves.
4. Clients subscribe to room updates through WebSockets, server-sent events, or a hosted real-time service. Do not rely on polling as the primary game loop.
5. Validate each action against room membership, the player’s role, and the current game state before applying it.
6. Reconnecting players receive a fresh snapshot before processing live events.
7. Private information is sent only to the player or role allowed to see it; hiding data with CSS is not sufficient.
8. Define what happens when the host leaves, a player disconnects, two actions arrive together, or a room becomes inactive.

Keep the game rules independent from the UI and transport layer. A useful room contract usually includes `roomId`, `status`, `version`, `players`, `currentTurn`, public game state, and per-player private state. Version or sequence updates so clients can ignore duplicates and recover when they miss an event.

See [`standalone/OnlineRoom.vue` in VibeArcade-CodeNames](https://github.com/josiah-williams2024/VibeArcade-CodeNames/blob/main/standalone/OnlineRoom.vue) for guest sign-in, room creation and joining by invite, and live updates through Supabase Realtime. When testing an online game, join from separate browser profiles and verify that a move updates every player’s board and that private information reaches only the intended roles.

### 3. Prepare the game for the lounge

Before listing the game, confirm that:

- the deployed root page opens directly into the game or a clear start screen;
- the production game can be played through to completion;
- the repository contains setup, test, and deployment instructions;
- the game has an owner-approved name, short description, and player count;
- you have permission to use the thumbnail, screenshot, fonts, and artwork; and
- the game handles its own hosting, persistence, rooms, and real-time services.

### 4. Register it in Vibe Arcade

Fork this repository, create a branch, and add one typed entry to `src/data/games.ts`. Follow the existing entries for the required shape:

```ts
{
  id: 'your-game',
  name: 'Your Game',
  description: 'A short, player-focused description.',
  playerCount: '3–8 players',
  status: 'available',
  artwork: 'your-game',
  repositoryUrl: 'https://github.com/your-org/your-game',
  playUrl: 'https://games.example.com/your-game/',
}
```

A game may include its repository link before it has a deployed play URL. The lounge only shows an active play action when `playUrl` is present. To add a new artwork key, also add it to the `GameArtwork` union in `src/types/game.ts`, render its markup in `src/components/GameArtwork.vue`, and add its styles to `src/style.css`. Keep artwork in the lounge repository rather than hotlinking assets from the game.

Run the project checks:

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

Open a pull request with the game name, repository, deployed URL, supported player count, and brief testing notes. Please include a screenshot of the game running at its production URL.

### Optional: keep game repositories together locally

You can clone game repositories into this project's ignored `games/` directory:

```bash
git clone git@github.com:josiah-williams2024/VibeArcade-CodeNames.git games/VibeArcade-CodeNames
```

Each game keeps its own Git history, dependencies, development server, and deployment. Commit and push from inside the relevant game directory. Local clones are not included in the lounge's GitHub Pages build; deploy each game separately and put that deployed URL in the lounge registry.

Vibe Arcade intentionally does not import code or state from individual game repositories, and it does not proxy their room or real-time traffic.
