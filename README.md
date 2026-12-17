# Zorvane Rift

![Platform](https://img.shields.io/badge/Platform-Web%20Browser%20(PC%20%26%20Mobile)-blue?style=flat-square)
![Engine](https://img.shields.io/badge/Engine-Custom%20WebGL%203D-orange?style=flat-square)
![Backend](https://img.shields.io/badge/Multiplayer-Firebase%20Realtime%20DB-yellow?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-Installable-green?style=flat-square)

**Zorvane Rift** is a free-to-play, zero-install 3D third-person shooter and battle royale game built directly for modern web browsers. Powered by a custom, dependency-free WebGL engine and Firebase Realtime Database, it delivers fast-paced tactical combat across desktop and mobile devices in a single self-contained HTML5 package.

**▶ [Play now](https://lord-999999.github.io/ZORVANE-RIFT/)**

---

## Key Features

- **Multiple Game Modes:**
  - **Team Deathmatch (4v4):** Round-based squad combat featuring a 20-second tactical buy phase inside spawn cages before the action begins.
  - **Battle Royale / FFA:** Parachute drop from a four-engine transport plane onto a massive island with shrinking safe zones, loot chests, and squad/solo survival.
  - **Team Free-for-All:** Customizable multi-team skirmishes.
  - **1v1 Duel:** Head-to-head tactical duels with an economy buy phase.
  - **Bot Training:** Static and moving target ranges to warm up your aim.
- **Tactical Combat & Mechanics:**
  - **Gloo Walls:** Deployable cover barriers that block enemy fire while letting your squad shoot through.
  - **35+ Weapons:** Full arsenal spanning Pistols, SMGs, Rifles, Snipers (with functional scopes), LMGs, Shotguns, and Melee weapons (Katana, Machete, Scythe, Battle Axe).
  - **Vehicles:** Drive cars, trucks, motorbikes, and flyable jets across large maps.
  - **Down-But-Not-Out (DBNO) & Spectating:** Crawl to teammates for revives, or spectate and ping/guide living squadmates when eliminated.
- **Progression, Characters & Customization:**
  - **Unique Character Powers:** Play as *Ranger* (bush camouflage), *Specter* (invisibility), *Pyro* (damage aura), *Bolt* (super speed), or *Omega* (hybrid).
  - **Companion Pets:** Equip animated 3D pets (*Wolf, Tiger, Eagle, Fox, Rabbit, Bear, Owl*) that follow you in battle and recharge your ability cooldowns.
  - **Ranked Ladder:** Climb from **Bronze I** up to **Grandmaster** in both Team Deathmatch and Battle Royale queues.
  - **Cosmetic Locker & Perks:** Unlock stat upgrades, outfits, helmets, capes, gun/power auras, and custom JSON map imports.
- **Cross-Platform & Real-Time Multiplayer:**
  - **Live 3D Squad Lobby:** Invite online players, inspect squad loadouts in real time, and launch custom pit matches.
  - **Desktop & Mobile Ready:** Full mouse/keyboard pointer-lock controls plus customizable multi-touch virtual joysticks and buttons for mobile landscape play.

---

## Quick Start & Deployment

Because Zorvane Rift is engineered as a standalone HTML5 application, no build tools or bundlers are required:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/lord-999999/ZORVANE-RIFT.git
   cd ZORVANE-RIFT
   ```
2. **Run locally:**
   Open `Zorvane-Rift2.html` (or rename it to `index.html`) in any modern browser, or serve it via a local static server for PWA and pointer-lock support:
   ```bash
   npx serve .
   ```
3. **Host on GitHub Pages:**
   Rename the main HTML file to `index.html`, push to your GitHub repository, and enable **GitHub Pages** under **Settings → Pages**.

---

## Controls

### Desktop (Keyboard & Mouse)
| Action | Key | Action | Key |
| :--- | :--- | :--- | :--- |
| **Move** | `W` `A` `S` `D` | **Jump / Climb / Fly Up** | `Space` |
| **Aim / Look** | `Mouse` | **Sprint / Auto-Run** | `Shift` / `F` |
| **Fire** | `Left Click` | **Crouch** | `C` |
| **Sniper Scope** | `Right Click` / `Z` | **Character Power** | `B` |
| **Deploy Gloo Wall** | `Q` | **Use Medkit / Revive** | `H` |
| **Throw Grenade** | `G` | **Enter / Exit Vehicle** | `E` |
| **Switch Weapons** | `1` – `5` | **Reload / Drop Weapon** | `R` / `X` |
| **Tactical Buy Shop** | `O` | **Big Map / Team Comms** | `M` / `T` `Y` `U` `I` |

### Mobile (Touch)
- **Left Thumb:** Virtual movement joystick.
- **Right Side Drag:** Camera aim & look (dragging the Fire button also tracks targets).
- **On-Screen Buttons:** Dedicated touch controls for Fire, Jump, Gloo Wall, Medkit, Grenade, Crouch, Power, Scope, Vehicle, and Auto-Run (layout customizable in **Settings → Edit mobile layout**).

---

## Tech Stack

- **Rendering:** Vanilla WebGL (`<canvas>`) with custom GLSL vertex/fragment shaders, procedural lofted/lathed 3D meshes, skeletal limb animation, and dynamic texture atlases.
- **Audio:** Procedural Web Audio API sound synthesizer (zero external audio asset dependencies).
- **Networking:** Firebase Realtime Database (`firebase-app-compat` & `firebase-database-compat`) for live presence, squad invites, and synchronized match state.
- **Storage:** Client-side `localStorage` profile persistence with JSON save export/import.

---

## Credits

Made by **Alamin Opemipo Abisiga** ([@lord-999999](https://github.com/lord-999999)) and **PALMEGA AI**.
