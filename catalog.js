window.onlyRustCatalog = [
  {
    "id": "narnia",
    "name": "Narnia",
    "version": "0.1.18",
    "description": "Press E near a polar bear to ride it bareback.",
    "detail": "After the rider dismounts, the bear returns to roaming. The source binds dismount to Jump and checks for a bear within 4.5 metres.",
    "features": [
      "Mount with E",
      "Roaming after dismount"
    ],
    "config": "No configuration file in this build. Mount range and controls are set in the source.",
    "commands": "",
    "proof": "11 Dec 2026 · Carbon playtest. Mounting and roaming after dismount confirmed. Frame from 18:41:58 at 02:32.",
    "alt": "Player riding a polar bear across the snow",
    "category": "Wildlife",
    "status": "Tested",
    "image": "narnia.webp",
    "author": "Passing Ray"
  },
  {
    "id": "roadlights",
    "name": "RoadLights",
    "version": "1.0.1",
    "description": "Street lamps light up the road beneath matching poles.",
    "detail": "The server scans for matching poles. The source uses Rust sunrise and sunset times with fallback hours. The live check confirmed illuminated roads at 6 am game time.",
    "features": [
      "Pole detection",
      "Road lighting"
    ],
    "config": "Automatic detection, sunrise and dusk offsets, fallback hours, check interval, light limit, pole spacing, exclusions and transition flicker.",
    "commands": "",
    "proof": "9 Dec 2026 · Road check. The 12 Dec server log recorded 387 matched lights on that map. Frame from roadlights-showcase.mp4 at 00:26.",
    "alt": "Pools of light beneath roadside lamps at night",
    "category": "World",
    "status": "Tested",
    "image": "roadlights.webp",
    "author": "Passing Ray"
  },
  {
    "id": "wild-horses",
    "name": "WildHorses",
    "version": "1.1.0",
    "description": "A herd moves across the Rust map. The photo shows an earlier herd test.",
    "detail": "The herd moved between locations in v1.1.0. The photo comes from an earlier test. Full map coverage, taming and marker behaviour still need separate checks.",
    "features": [
      "Herd movement",
      "Migration"
    ],
    "config": "No separate configuration file. Admin controls include automatic spawning, grazing, the map marker and roaming.",
    "commands": "test [1-12]|status|stop|resume|clear|roam|auto|graze|marker|gallop|tame|saddlecheck|debug",
    "proof": "15 Dec 2026 · Herd Migration Edition. Movement confirmed by the server owner. Photo from an earlier herd test (01:33:04 at 03:44), not a v1.1.0 capture.",
    "alt": "Horses on a snowy road during an earlier herd test",
    "category": "Wildlife",
    "status": "Tested",
    "image": "wild-horses.webp",
    "author": "Passing Ray"
  }
];
window.onlyRustArchive = [
  {
    "id": "uap-orbs",
    "name": "UAP Orbs",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "UAPOrbs v0.1.19 · Archived source. Night Guardian (Orb Builder Lighting) belongs to UAPOrbs. The daytime recall test shows the orbs returning. Overhead lighting during a night build and the v0.1.19 searchlight changes still need verification.",
    "image": "guardian.webp",
    "alt": "Night Guardian daytime recall test"
  },
  {
    "id": "storm-front",
    "name": "Storm Front",
    "category": "World",
    "status": "Development",
    "version": "Unverified",
    "description": "StormFront v1.1.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Storm Front"
  },
  {
    "id": "hover-sled",
    "name": "Hover Sled",
    "category": "Vehicles",
    "status": "Development",
    "version": "Unverified",
    "description": "HoverSled v0.1.4 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Hover Sled"
  },
  {
    "id": "santas-christmas-express",
    "name": "Santa’s Christmas Express",
    "category": "Events",
    "status": "Shelved",
    "version": "Unverified",
    "description": "SantasChristmasExpress v0.2.7 · Archived source. SantasChristmasExpress v0.2.7 loaded. Three laps and gift delivery were observed during development. Shelved after FPS complaints. The build used for that flight needs confirmation.",
    "image": "",
    "alt": "Santa’s Christmas Express"
  },
  {
    "id": "invasion",
    "name": "Invasion",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "Invasion v1.0.13 · Archived source. Audio tests only. A complete event has not been verified.",
    "image": "",
    "alt": "Invasion"
  },
  {
    "id": "shadow-companions",
    "name": "Shadow Companions",
    "category": "Wildlife",
    "status": "Development",
    "version": "Unverified",
    "description": "ShadowCompanions v1.1.2 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Shadow Companions"
  },
  {
    "id": "mothership",
    "name": "Mothership",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "Mothership v1.0.2 · Archived source. Boarding, movement inside the ship and room visibility were unresolved during testing.",
    "image": "",
    "alt": "Mothership"
  },
  {
    "id": "mobile-train-bases",
    "name": "Mobile Train Bases",
    "category": "Vehicles",
    "status": "Development",
    "version": "Unverified",
    "description": "MobileTrainBases v0.2.7 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Mobile Train Bases"
  },
  {
    "id": "drone-show",
    "name": "Drone Show",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "DroneShow v0.1.16 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Drone Show"
  },
  {
    "id": "wolf-pack",
    "name": "Wolf Pack",
    "category": "Wildlife",
    "status": "Development",
    "version": "Unverified",
    "description": "WolfPack v1.0.1 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Wolf Pack"
  },
  {
    "id": "electric-bikes",
    "name": "Electric Bikes",
    "category": "VEHICLES",
    "status": "Development",
    "version": "Unverified",
    "description": "ElectricBikes v1.0.3 · Archived source. A compile check alone does not establish a working in-game ride.",
    "image": "",
    "alt": "Electric Bikes"
  },
  {
    "id": "enchanted-mushrooms",
    "name": "Enchanted Mushrooms",
    "category": "GAMEPLAY",
    "status": "Development",
    "version": "Unverified",
    "description": "EnchantedMushrooms v0.4.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Enchanted Mushrooms"
  },
  {
    "id": "wild-birds",
    "name": "Wild Birds",
    "category": "Wildlife",
    "status": "Development",
    "version": "Unverified",
    "description": "WildBirds v0.1.1 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Wild Birds"
  },
  {
    "id": "heavy-machinery",
    "name": "Heavy Machinery",
    "category": "Vehicles",
    "status": "Development",
    "version": "Unverified",
    "description": "HeavyMachinery v0.2.0 · Archived source. The loader model probe did not establish a working driveable vehicle.",
    "image": "",
    "alt": "Heavy Machinery"
  },
  {
    "id": "auto-trains",
    "name": "Auto Trains",
    "category": "Vehicles",
    "status": "Development",
    "version": "Unverified",
    "description": "AutoTrains v0.1.8 · Archived source. Boarding audit build. A successful route test is still needed.",
    "image": "",
    "alt": "Auto Trains"
  },
  {
    "id": "auto-excavator-no-diesel",
    "name": "Auto Excavator No Diesel",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "AutoExcavatorNoDiesel v0.1.1 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Auto Excavator No Diesel"
  },
  {
    "id": "excavator-engine-probe",
    "name": "Excavator Engine Probe",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "ExcavatorEngineProbe v0.1.0 · Archived source. Diagnostic project. No player-facing release confirmed.",
    "image": "",
    "alt": "Excavator Engine Probe"
  },
  {
    "id": "my-ufo",
    "name": "My UFO",
    "category": "Vehicles",
    "status": "Development",
    "version": "Unverified",
    "description": "MyUFO v0.1.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "My UFO"
  },
  {
    "id": "ufos",
    "name": "UFOs",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "UFOs v1.0.4 · Archived source. An initial Rustige egg test worked. The version, hull sizing and complete patrol sequence remain unconfirmed.",
    "image": "",
    "alt": "UFOs"
  },
  {
    "id": "uap-guardians",
    "name": "UAP Guardians",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "UAPGuardians v0.5.3 · Archived source. Separate UAPGuardians source located. Orb behaviour needs an in-game check.",
    "image": "",
    "alt": "UAP Guardians"
  },
  {
    "id": "christmas-night-sky",
    "name": "Christmas Night Sky",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "ChristmasNightSky v1.0.1 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Christmas Night Sky"
  },
  {
    "id": "pylon-lights",
    "name": "Pylon Lights",
    "category": "World",
    "status": "Development",
    "version": "Unverified",
    "description": "PylonLights v0.2.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Pylon Lights"
  },
  {
    "id": "stars-pack",
    "name": "Stars Pack",
    "category": "World",
    "status": "Development",
    "version": "Unverified",
    "description": "StarsPack v0.6.3 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Stars Pack"
  },
  {
    "id": "jellyfish",
    "name": "Jellyfish",
    "category": "Events",
    "status": "Development",
    "version": "Unverified",
    "description": "Jellyfish v1.0.2 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Jellyfish"
  },
  {
    "id": "alien-symphony",
    "name": "Alien Symphony",
    "category": "Audio",
    "status": "Development",
    "version": "Unverified",
    "description": "AlienSymphony v1.0.11 · Archived source. Fallback playback was reported. Instrument playback needs confirmation.",
    "image": "",
    "alt": "Alien Symphony"
  },
  {
    "id": "tc-stereo",
    "name": "TC Stereo",
    "category": "Audio",
    "status": "Development",
    "version": "Unverified",
    "description": "TCStereo v1.0.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "TC Stereo"
  },
  {
    "id": "sound",
    "name": "Sound",
    "category": "Audio",
    "status": "Development",
    "version": "Unverified",
    "description": "Sound v1.0.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Sound"
  },
  {
    "id": "lotto",
    "name": "Lotto",
    "category": "Gameplay",
    "status": "Development",
    "version": "Unverified",
    "description": "Lotto v1.0.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Lotto"
  },
  {
    "id": "apartment-homes",
    "name": "Apartment Homes",
    "category": "Gameplay",
    "status": "Development",
    "version": "Unverified",
    "description": "ApartmentHomes v0.5.12 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Apartment Homes"
  },
  {
    "id": "prefab-to-copypaste",
    "name": "Prefab to CopyPaste",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "PrefabToCopyPaste v1.3.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Prefab to CopyPaste"
  },
  {
    "id": "glow-man",
    "name": "Glow Man",
    "category": "Gameplay",
    "status": "Development",
    "version": "Unverified",
    "description": "Glow Man v1.2.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Glow Man"
  },
  {
    "id": "wild-flocks",
    "name": "Wild Flocks",
    "category": "Wildlife",
    "status": "Development",
    "version": "Unverified",
    "description": "WildFlocks v1.0.2 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Wild Flocks"
  },
  {
    "id": "passing-ray-control-deck",
    "name": "Passing Ray Control Deck",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "PassingRay v1.0.2 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Passing Ray Control Deck"
  },
  {
    "id": "aussie-mafia-raid-limiter",
    "name": "Aussie Mafia Raid Limiter",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "AussieMafiaRaidLimiter v1.0.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Aussie Mafia Raid Limiter"
  },
  {
    "id": "ban-hide-chat",
    "name": "BAN Hide Chat",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "Aussie Mafia BAN Hide Chat v1.0.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "BAN Hide Chat"
  },
  {
    "id": "nightmare-welcome",
    "name": "Nightmare Welcome",
    "category": "Gameplay",
    "status": "Development",
    "version": "Unverified",
    "description": "NightmareWelcome v1.3.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Nightmare Welcome"
  },
  {
    "id": "world-manager-ui",
    "name": "World Manager UI",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "WorldManagerUI v3.7.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "World Manager UI"
  },
  {
    "id": "ram-control-centre",
    "name": "RAM Control Centre",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "RamControlCentre v1.4.2 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "RAM Control Centre"
  },
  {
    "id": "billboard-watch",
    "name": "Billboard Watch",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "BillboardWatch v1.2.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Billboard Watch"
  },
  {
    "id": "entity-cleanup-ui",
    "name": "Entity Cleanup UI",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "EntityCleanupUI v1.3.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Entity Cleanup UI"
  },
  {
    "id": "cleanup-manager",
    "name": "Cleanup Manager",
    "category": "Admin",
    "status": "Development",
    "version": "Unverified",
    "description": "CleanupManager v1.0.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Cleanup Manager"
  },
  {
    "id": "scoreboard-aim-lobby",
    "name": "Scoreboard Aim Lobby",
    "category": "Arena",
    "status": "Development",
    "version": "Unverified",
    "description": "ScoreboardAimLobby v3.1.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Scoreboard Aim Lobby"
  },
  {
    "id": "scoreboard-aim-ui",
    "name": "Scoreboard Aim UI",
    "category": "Arena",
    "status": "Development",
    "version": "Unverified",
    "description": "ScoreboardAimUI v3.1.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Scoreboard Aim UI"
  },
  {
    "id": "scoreboard-australia",
    "name": "Scoreboard Australia",
    "category": "Arena",
    "status": "Development",
    "version": "Unverified",
    "description": "ScoreboardAustralia v5.2.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Scoreboard Australia"
  },
  {
    "id": "scoreboard-queue",
    "name": "Scoreboard Queue",
    "category": "Arena",
    "status": "Development",
    "version": "Unverified",
    "description": "ScoreboardQueue v1.0.1 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Scoreboard Queue"
  },
  {
    "id": "scoreboard-ui-editor",
    "name": "Scoreboard UI Editor",
    "category": "Arena",
    "status": "Development",
    "version": "Unverified",
    "description": "ScoreboardUIEditor v1.1.0 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Scoreboard UI Editor"
  },
  {
    "id": "glow-jungle",
    "name": "Glow Jungle",
    "category": "World",
    "status": "Development",
    "version": "Unverified",
    "description": "GlowJungle v0.9.6 · Archived source. No in-game result tied to this build was found.",
    "image": "",
    "alt": "Glow Jungle"
  }
];
window.pluginMedia = p => p.image
 ? '<img src="assets/'+p.image+'" alt="'+p.alt+'">'
 : '<span class="pending">Gameplay capture pending<strong>'+p.name+'</strong></span>';
