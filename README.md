# Siclef

Live your alt liv3!!

A life simulator game. Version 0.16 removes per-card blur and endless animations (the cause of the lag) and adds about 450 things: 100+ shop items, 20 funds and assets, 48 hobbies and 60 trips with levels, 57 more activities, 64 more choices, 50 news stories, 20 random events, and 56 more jobs and careers (web/content.js, web/content2.js). Version 0.15 adds a simulation engine (web/engine.js): one seeded random generator saved with the life, an event bus and timers, a business-cycle economy that moves prices, wages, interest and layoffs, 17 health conditions with treatment and insurance, derived status effects, a rule scheduler for life events, and personality-driven NPC behaviour. Tests: tests/engine_test.py. Version 0.14 has a liquid-glass theme, a timeline picker (Modern, Fantasy with magic and races, Sci-fi), shaded faces with many looks and a four-track soundtrack (tools/make_audio.py). Version 0.13 has a new dark neon theme, 40 more choices, world news, random events and pensions. Version 0.12 adds Activities (health, fun, gambling, crime and prison, loans, moving abroad, ribbons), a bigger shop and a list-style jobs screen. Version 0.11 has a Studio for music, books, screen and video careers (your own releases, genres, vibes, bands, tours), and character creation, Age Up with choice events, Occupation, Relationships with generated people and pets, Assets and investments, and original in-game art. Activities and the menu are work in progress.

Download the app: [dist/Siclef.apk](dist/Siclef.apk) (open it on GitHub, then press the download button).

- `web/index.html` is the game, `web/occupation.js` is the Occupation menu, `web/world.js` is people and assets, `web/art.js` draws the icons and faces, `web/create.js` is the extra character creation options
- `app/` is the Android wrapper
- `dist/Siclef.apk` is the installable app (Android 7.0+)

Build with `python3 build.py`.
