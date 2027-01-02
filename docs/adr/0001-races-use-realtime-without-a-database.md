# Races use Supabase Realtime without a database

A race needs two devices to see each other's progress live. We use Supabase Realtime channels only: Broadcast carries the sums and each player's race progress, and Presence shows who is connected. There are no tables, sign-in or cleanup jobs, because a friendly race between two children does not justify running them.

Each device saves its own side of the race, including a random player ID, so a player can return after a dropped connection, a reload or closing the page. When a player reappears, both apps resend their current race progress.

## Considered Options

- **One database row per race**: gives guaranteed unique race codes, a strict two-player limit and one authority for places. Rejected because it also needs access rules, anonymous sign-in and scheduled cleanup.
- **Realtime Replay**: stores messages for returning players. Rejected because it needs private channels and access rules to cover one rare case.

## Consequences

- The apps trust each other. Race codes can be guessed, two open races could very rarely share a code, and the two-player limit is enforced only by the apps.
- Both players get first place if neither app knew the other had finished. This includes a player who was away when their friend finished and closed the app.
- Only the picture, sums, race progress and random player IDs are sent. Names and chat must not be added on this design.
- Revisit this if we add accounts, public matchmaking, or anything where a correct result matters.
