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
    "alt": "Polar bear in the snow",
    "category": "Wildlife",
    "status": "Tested",
    "image": "narnia.webp",
    "author": "Passing Ray",
    "file": "Narnia.cs",
    "num": "01",
    "tag": "Polar bear in the snow"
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
    "alt": "On the move",
    "category": "Wildlife",
    "status": "Tested",
    "image": "wild-horses.webp",
    "author": "Passing Ray",
    "file": "WildHorses.cs",
    "num": "02",
    "tag": "On the move"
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
    "alt": "The road after dark",
    "category": "World",
    "status": "Tested",
    "image": "roadlights.webp",
    "author": "Passing Ray",
    "file": "RoadLights.cs",
    "num": "03",
    "tag": "The road after dark"
  },
  {
    "id": "drone-show",
    "name": "Drone Show",
    "category": "Events",
    "status": "Field test",
    "version": "0.1.16",
    "description": "Groups of lights form shapes, words and a Christmas tree above the island.",
    "image": "drone-show.webp",
    "alt": "Aussie Mafia in lights",
    "file": "DroneShow.cs",
    "author": "Passing Ray",
    "num": "04",
    "tag": "Lights in formation",
    "detail": "Development runs included ten lights and a larger tree formation. The recording shows an earlier test, with no claim about the current build’s performance.",
    "features": [
      "Source v0.1.16",
      "Passing Ray"
    ],
    "search": "/dome /droneshow droneshow.stop droneshow.status No separate configuration options verified."
  },
  {
    "id": "mothership",
    "name": "Mothership",
    "category": "Events",
    "status": "Experimental",
    "version": "1.0.2",
    "description": "A sky resort prototype with a large sphere, guest transport and a return trip.",
    "image": "mothership.webp",
    "alt": "Platform above the island",
    "file": "Mothership.cs",
    "author": "Passing Ray",
    "num": "05",
    "tag": "Above the island",
    "detail": "Earlier visits revealed transparent rooms and restricted movement. The footage shows an early platform test, before the resort revision.",
    "features": [
      "Source v1.0.2",
      "Passing Ray"
    ],
    "search": "/mothership No separate configuration options verified."
  },
  {
    "id": "hover-sled",
    "name": "Hover Sled",
    "category": "Vehicles",
    "status": "Field test",
    "version": "0.1.4",
    "description": "Turns a Christmas sled into a steerable hover vehicle and places sleds along roads.",
    "image": "hover-sled.webp",
    "alt": "Sled model reference",
    "file": "HoverSled.cs",
    "author": "Passing Ray",
    "num": "06",
    "tag": "Sled model reference",
    "detail": "The server logged 20 roadside spawns. Steering, boost and water travel still need a recorded run on this build.",
    "features": [
      "Source v0.1.4",
      "Passing Ray"
    ],
    "search": "hoversled.test /hoversled No separate configuration options verified."
  },
  {
    "id": "wild-flocks",
    "name": "Wild Flocks",
    "category": "Wildlife",
    "status": "Experimental",
    "version": "1.0.2",
    "description": "Coordinates groups of native Rust sheep as they move through the landscape.",
    "image": "wild-flocks.webp",
    "alt": "Sheep on the hillside",
    "file": "WildFlocks.cs",
    "author": "Passing Ray",
    "num": "07",
    "tag": "Across the hillside",
    "detail": "A sheep flock was recorded during development. The separate horse experiment encountered an unavailable prefab.",
    "features": [
      "Source v1.0.2",
      "Passing Ray"
    ],
    "search": "wildflocks.test wildflocks.horses wildflocks.start wildflocks.stop wildflocks.clear wildflocks.status wildflocks.debug AutomaticFlocks, StandingOnly, WakeDelaySeconds, AutomaticFlockCount, MinimumFlockSize, MaximumFlockSize, MaximumAnimals, LambFraction"
  },
  {
    "id": "uap-orbs",
    "name": "UAP Orbs",
    "category": "Events",
    "status": "Field test",
    "version": "0.1.19",
    "description": "Orbs follow players, lift cattle and gather overhead for the Night Guardian lighting test.",
    "image": "uap-orbs.webp",
    "alt": "Night Guardian",
    "file": "UAPOrbs.cs",
    "author": "Passing Ray",
    "num": "08",
    "tag": "Night Guardian",
    "detail": "A player was carried and returned during testing. One earlier cow return failed after a reload. The daytime footage shows recall. Nighttime base lighting needs a separate capture.",
    "features": [
      "Source v0.1.19",
      "Passing Ray"
    ],
    "search": "uaporbs.test uaporbs.shell uaporbs.stop uaporbs.light /abduct /uap No separate configuration options verified."
  },
  {
    "id": "enchanted-mushrooms",
    "name": "Enchanted Mushrooms",
    "category": "Gameplay",
    "status": "Source only",
    "version": "0.4.0",
    "description": "Lights up wild mushrooms near players while leaving normal gathering and eating intact.",
    "image": "../enchanted-mushrooms.png",
    "alt": "Green mushroom glow",
    "file": "EnchantedMushrooms.cs",
    "author": "Passing Ray",
    "num": "09",
    "tag": "Forest lights",
    "detail": "The proximity check limits how many lights need to be active at once.",
    "features": [
      "Source v0.4.0",
      "Passing Ray"
    ],
    "search": "/mushglow No separate configuration options verified."
  },
  {
    "id": "storm-front",
    "name": "Storm Front",
    "category": "World",
    "status": "Source only",
    "version": "1.1.0",
    "description": "Changes cloud cover, fog and wind as a weather front moves through the map. Players can check a rolling three-day forecast.",
    "image": "",
    "alt": "Storm Front",
    "file": "StormFront.cs",
    "author": "Passing Ray",
    "num": "10",
    "tag": "Three days ahead",
    "detail": "An early mist experiment produced effect errors. This source uses native weather settings in place of spawned smoke.",
    "features": [
      "Source v1.1.0",
      "Passing Ray"
    ],
    "search": "/forecast stormfront.forecast stormfront.auto stormfront.alerts stormfront.transition stormfront.test stormfront.mist stormfront.whiteout stormfront.status stormfront.stop Automatic, Alerts, TransitionSeconds, WarningLeadGameHours, MinimumBulletinGapSeconds"
  },
  {
    "id": "santas-christmas-express",
    "name": "Santa’s Christmas Express",
    "category": "Events",
    "status": "Shelved",
    "version": "0.2.7",
    "description": "Santa approaches a player, circles overhead and drops a seasonal gift.",
    "image": "",
    "alt": "Santa’s Christmas Express",
    "file": "SantasChristmasExpress.cs",
    "author": "Passing Ray",
    "num": "11",
    "tag": "Three laps at Christmas",
    "detail": "Three laps and delivery were observed. Some earlier inventory inserts failed. The event was set aside after frame rate complaints.",
    "features": [
      "Source v0.2.7",
      "Passing Ray"
    ],
    "search": "santa.airfield santa.airfield.high santa.airfield.higher santa.airfield.cancel santa.test santa.start santa.stop Automatic, IntervalSeconds, ActivityWindowSeconds, PlayerCooldownSeconds, Speed, AirfieldLandingOffset, HeightAboveTerrain, ApproachDistance"
  },
  {
    "id": "invasion",
    "name": "Invasion",
    "category": "Events",
    "status": "Experimental",
    "version": "1.0.13",
    "description": "A hostile flying encounter with flight sounds, attack warnings and a salvageable crash site.",
    "image": "",
    "alt": "Invasion",
    "file": "Invasion.cs",
    "author": "Passing Ray",
    "num": "12",
    "tag": "Contact from above",
    "detail": "The crash audio build was used for sound experiments. A full encounter has yet to be confirmed.",
    "features": [
      "Source v1.0.13",
      "Passing Ray"
    ],
    "search": "/invasion invasion Automatic, RespawnMinutes, BeamCount, RifleHitsToKill, BalanceRevision, MonumentPatrol, MonumentRadius, MonumentDwellSeconds"
  },
  {
    "id": "shadow-companions",
    "name": "Shadow Companions",
    "category": "Wildlife",
    "status": "Source only",
    "version": "1.1.2",
    "description": "Pairs players with wolves and creates outdoor panther guardians.",
    "image": "",
    "alt": "Shadow Companions",
    "file": "ShadowCompanions.cs",
    "author": "Passing Ray",
    "num": "13",
    "tag": "Out on patrol",
    "detail": "The plugin tracks companion assignments and includes admin spawning and binding controls.",
    "features": [
      "Source v1.1.2",
      "Passing Ray"
    ],
    "search": "shadowcompanions.bind shadowcompanions.spawn /shadow shadowcompanions.status shadowcompanions.stop shadowcompanions.start shadowcompanions.give shadowcompanions.remove OwnerSteamId, Enabled, MaxWolfOwners, MaxGroundVehiclePace"
  },
  {
    "id": "mobile-train-bases",
    "name": "Mobile Train Bases",
    "category": "Vehicles",
    "status": "Experimental",
    "version": "0.2.7",
    "description": "Attaches building pieces and deployables to a train wagon so they can travel with it.",
    "image": "",
    "alt": "Mobile Train Bases",
    "file": "MobileTrainBases.cs",
    "author": "Passing Ray",
    "num": "14",
    "tag": "A home on rails",
    "detail": "The source adds floor supports and tracks the parent wagon. Persistence after a restart still needs a check.",
    "features": [
      "Source v0.2.7",
      "Passing Ray"
    ],
    "search": "/mtbdiagnose /mtbclear mtb.status No separate configuration options verified."
  },
  {
    "id": "wolf-pack",
    "name": "Wolf Pack",
    "category": "Wildlife",
    "status": "Source only",
    "version": "1.0.1",
    "description": "Moves a pack of wolves between dens, with rest stops and regrouping along the way.",
    "image": "",
    "alt": "Wolf Pack",
    "file": "WolfPack.cs",
    "author": "Passing Ray",
    "num": "15",
    "tag": "Between dens",
    "detail": "Den placement and pack tests are separate controls. Peaceful behaviour and howling need live confirmation.",
    "features": [
      "Source v1.0.1",
      "Passing Ray"
    ],
    "search": "wolfpack.denadd wolfpack.den wolfpack.test wolfpack.start wolfpack.howl wolfpack.status wolfpack.clear No separate configuration options verified."
  },
  {
    "id": "electric-bikes",
    "name": "Electric Bikes",
    "category": "Vehicles",
    "status": "Field test",
    "version": "1.0.3",
    "description": "Adds electric drive, a steering headlight, a brake light and a battery pack to bikes and tandem trikes.",
    "image": "",
    "alt": "Electric Bikes",
    "file": "ElectricBikes.cs",
    "author": "Passing Ray",
    "num": "16",
    "tag": "After dark",
    "detail": "An earlier ride worked after a parenting fix. The exact file used for that ride is uncertain.",
    "features": [
      "Source v1.0.3",
      "Passing Ray"
    ],
    "search": "/ebikes No separate configuration options verified."
  },
  {
    "id": "wild-birds",
    "name": "Wild Birds",
    "category": "Wildlife",
    "status": "Source only",
    "version": "0.1.1",
    "description": "Brings Rust seagulls close to players and looks for dry surfaces where they can land.",
    "image": "",
    "alt": "Wild Birds",
    "file": "WildBirds.cs",
    "author": "Passing Ray",
    "num": "17",
    "tag": "A place to land",
    "detail": "The plugin separates visit, test and stop controls for checking the birds in different locations.",
    "features": [
      "Source v0.1.1",
      "Passing Ray"
    ],
    "search": "wildbirds.visit wildbirds.test wildbirds.status wildbirds.stop wildbirds.auto wildbirds.inspect Automatic, VisitMinutes, BetweenVisitsMinutes, MaxGroups"
  },
  {
    "id": "heavy-machinery",
    "name": "Heavy Machinery",
    "category": "Vehicles",
    "status": "Experimental",
    "version": "0.2.0",
    "description": "Checks whether a loader model can be spawned and mounted as a vehicle.",
    "image": "",
    "alt": "Heavy Machinery",
    "file": "HeavyMachinery.cs",
    "author": "Passing Ray",
    "num": "18",
    "tag": "Loader workshop",
    "detail": "An early digger model had no usable root entity. A drivable loader remains unconfirmed.",
    "features": [
      "Source v0.2.0",
      "Passing Ray"
    ],
    "search": "/loader No separate configuration options verified."
  },
  {
    "id": "auto-trains",
    "name": "Auto Trains",
    "category": "Vehicles",
    "status": "Experimental",
    "version": "0.1.8",
    "description": "Tests a passenger train that can slow down for obstacles and stop under admin control.",
    "image": "",
    "alt": "Auto Trains",
    "file": "AutoTrains.cs",
    "author": "Passing Ray",
    "num": "19",
    "tag": "Passenger service",
    "detail": "This is a boarding test build. A complete passenger route still needs verification.",
    "features": [
      "Source v0.1.8",
      "Passing Ray"
    ],
    "search": "autotrain.add autotrain.remove autotrain.list autotrain.stopall autotrain.highspeed autotrain.recovery autotrain.groupstatus autotrain.surfaceaudit autotrain.diagnostics /autotrain SettingsRevision, MaximumSurfaceTrains, UndergroundExclusionDepthMeters, CruiseSpeedKmh, EnableReverseRecovery, BlockedBeforeRecoverySeconds, ReverseRecoverySpeedKmh, ReverseRecoveryDistanceMeters"
  },
  {
    "id": "auto-excavator-no-diesel",
    "name": "Auto Excavator No Diesel",
    "category": "Events",
    "status": "Experimental",
    "version": "0.1.1",
    "description": "Schedules Giant Excavator runs with controls for duration and time between starts.",
    "image": "",
    "alt": "Auto Excavator No Diesel",
    "file": "AutoExcavatorNoDiesel.cs",
    "author": "Passing Ray",
    "num": "20",
    "tag": "Excavator shifts",
    "detail": "An engine test is still needed to confirm a complete fuel-free run.",
    "features": [
      "Source v0.1.1",
      "Passing Ray"
    ],
    "search": "aend.start aend.stop aend.status aend.diagnose Enabled, EveryHours, DurationMinutes, AutomaticAirdropChargeSeconds, Announce, ResumeEvent, ExperimentalFuelFreeEngine"
  },
  {
    "id": "excavator-engine-probe",
    "name": "Excavator Engine Probe",
    "category": "Admin",
    "status": "Diagnostic",
    "version": "0.1.0",
    "description": "Reads the Giant Excavator engine’s available properties and methods for diagnosis.",
    "image": "",
    "alt": "Excavator Engine Probe",
    "file": "ExcavatorEngineProbe.cs",
    "author": "Passing Ray",
    "num": "21",
    "tag": "Engine inspection",
    "detail": "This inspection tool leaves the engine stopped and makes no event announcement.",
    "features": [
      "Source v0.1.0",
      "Passing Ray"
    ],
    "search": "excprobe.dump No separate configuration options verified."
  },
  {
    "id": "my-ufo",
    "name": "My UFO",
    "category": "Vehicles",
    "status": "Experimental",
    "version": "0.1.0",
    "description": "Tests flying a transparent orb from a mounted seat with automatic landing.",
    "image": "",
    "alt": "My UFO",
    "file": "MyUFO.cs",
    "author": "Passing Ray",
    "num": "22",
    "tag": "Pilot seat",
    "detail": "The flight prototype is restricted to its owner and provides spawn, status and removal controls.",
    "features": [
      "Source v0.1.0",
      "Passing Ray"
    ],
    "search": "myufo.spawn myufo.status myufo.remove No separate configuration options verified."
  },
  {
    "id": "ufos",
    "name": "UFOs",
    "category": "Events",
    "status": "Field test",
    "version": "1.0.4",
    "description": "Uses Rustige eggs as airborne craft that descend, patrol near the treetops and climb away.",
    "image": "",
    "alt": "UFOs",
    "file": "UFOs.cs",
    "author": "Passing Ray",
    "num": "23",
    "tag": "Treetop patrol",
    "detail": "A patrol launched during development. Hull dimensions were estimated when renderer bounds were unavailable. The full flight remains unverified.",
    "features": [
      "Source v1.0.4",
      "Passing Ray"
    ],
    "search": "/ufo ufo No separate configuration options verified."
  },
  {
    "id": "uap-guardians",
    "name": "UAP Guardians",
    "category": "Events",
    "status": "Source only",
    "version": "0.5.3",
    "description": "Coordinates guardian craft near monuments and smaller reconnaissance craft for rescue scenes.",
    "image": "",
    "alt": "UAP Guardians",
    "file": "UAPGuardians.cs",
    "author": "Passing Ray",
    "num": "24",
    "tag": "First contact",
    "detail": "A separate project from Night Guardian in UAPOrbs. This build focuses on the orb design.",
    "features": [
      "Source v0.5.3",
      "Passing Ray"
    ],
    "search": "/guardians.test guardians.test guardians.on guardians.off guardians.status guardians.start Enabled, FirstEventDelay, MaxGuardians, FleetConfigVersion, MaxReconCraft, ReconWidth, ExcludeAdmins, HubName"
  },
  {
    "id": "christmas-night-sky",
    "name": "Christmas Night Sky",
    "category": "Events",
    "status": "Source only",
    "version": "1.0.1",
    "description": "Schedules fireworks near monuments and distributes Christmas presents according to player population.",
    "image": "",
    "alt": "Christmas Night Sky",
    "file": "ChristmasNightSky.cs",
    "author": "Passing Ray",
    "num": "25",
    "tag": "After midnight",
    "detail": "The source separates night checks and gift placement. Stocking delivery still needs a recorded test.",
    "features": [
      "Source v1.0.1",
      "Passing Ray"
    ],
    "search": "nightsky.status nightsky.start nightsky.stop nightsky.test nightsky.gifts Enabled, NightStartHour, NightEndHour, RequireNativeNight, MonumentRadius, MinShowIntervalSeconds, MaxShowIntervalSeconds, MinFireworks"
  },
  {
    "id": "pylon-lights",
    "name": "Pylon Lights",
    "category": "World",
    "status": "Source only",
    "version": "0.2.0",
    "description": "Places decorative lighting and activity beacons on powerline pylons.",
    "image": "",
    "alt": "Pylon Lights",
    "file": "PylonLights.cs",
    "author": "Passing Ray",
    "num": "26",
    "tag": "Powerline beacons",
    "detail": "Day and night timing can follow Rust’s sunrise and sunset, with fallback hours.",
    "features": [
      "Source v0.2.0",
      "Passing Ray"
    ],
    "search": "/pylonlights AutomaticDetection, UseDynamicSunTimes, OnHour, OffHour, CheckInterval, LookDistance, NearestDistance, MinimumPylonSpacing"
  },
  {
    "id": "stars-pack",
    "name": "Stars Pack",
    "category": "World",
    "status": "Experimental",
    "version": "0.6.3",
    "description": "Tests a wide neon sky image made from three adjoining panels.",
    "image": "",
    "alt": "Stars Pack",
    "file": "StarsPack.cs",
    "author": "Passing Ray",
    "num": "27",
    "tag": "Neon sky",
    "detail": "The experiment focuses on reducing visible joins between the panels.",
    "features": [
      "Source v0.6.3",
      "Passing Ray"
    ],
    "search": "/starspack No separate configuration options verified."
  },
  {
    "id": "jellyfish",
    "name": "Jellyfish",
    "category": "Events",
    "status": "Experimental",
    "version": "1.0.2",
    "description": "An airborne, jellyfish-shaped encounter that roams the map.",
    "image": "",
    "alt": "Jellyfish",
    "file": "Jellyfish.cs",
    "author": "Passing Ray",
    "num": "28",
    "tag": "Drifting light",
    "detail": "Console controls let an admin start a test and inspect its current state.",
    "features": [
      "Source v1.0.2",
      "Passing Ray"
    ],
    "search": "jellyfish.test jellyfish.debug jellyfish.status jellyfish.pause jellyfish.clear No separate configuration options verified."
  },
  {
    "id": "alien-symphony",
    "name": "Alien Symphony",
    "category": "Audio",
    "status": "Field test",
    "version": "1.0.11",
    "description": "Sequences notes through miniature sound emitters so players can hear music without holding an instrument.",
    "image": "",
    "alt": "Alien Symphony",
    "file": "AlienSymphony.cs",
    "author": "Passing Ray",
    "num": "29",
    "tag": "Music without a hotbar",
    "detail": "Earlier tests produced audible automatic music and separate instruments. The complete song list has yet to be verified.",
    "features": [
      "Source v1.0.11",
      "Passing Ray"
    ],
    "search": "/symphony No separate configuration options verified."
  },
  {
    "id": "tc-stereo",
    "name": "TC Stereo",
    "category": "Audio",
    "status": "Source only",
    "version": "1.0.0",
    "description": "Fits a Rust radio to a player’s tool cupboard without requiring electrical wiring.",
    "image": "",
    "alt": "TC Stereo",
    "file": "TCStereo.cs",
    "author": "Passing Ray",
    "num": "30",
    "tag": "Cupboard radio",
    "detail": "Includes a cupboard scan and controls to switch the system on and off.",
    "features": [
      "Source v1.0.0",
      "Passing Ray"
    ],
    "search": "tcstereo.status tcstereo.scan tcstereo.on tcstereo.off /tcstereo Enabled, LocalX, LocalY, LocalZ, LocalYaw, SkipObstructed, FreePower"
  },
  {
    "id": "sound",
    "name": "Sound",
    "category": "Audio",
    "status": "Source only",
    "version": "1.0.0",
    "description": "An admin sound library for auditioning native Rust effects, combining sounds and saving selections.",
    "image": "",
    "alt": "Sound",
    "file": "Sound.cs",
    "author": "Passing Ray",
    "num": "31",
    "tag": "Listening room",
    "detail": "Search, list and paging commands help locate a sound before using it in another event.",
    "features": [
      "Source v1.0.0",
      "Passing Ray"
    ],
    "search": "sound.help sound.find sound.all sound.list sound.next sound.prev sound.play sound.keep sound.reject sound.favorites sound.restore sound.mix sound.stop No separate configuration options verified."
  },
  {
    "id": "lotto",
    "name": "Lotto",
    "category": "Gameplay",
    "status": "Source only",
    "version": "1.0.0",
    "description": "Runs a daily draw from first guesses in chat and holds prizes when a player has no inventory space.",
    "image": "",
    "alt": "Lotto",
    "file": "Lotto.cs",
    "author": "Passing Ray",
    "num": "32",
    "tag": "Daily draw",
    "detail": "The source includes draw scheduling and saved prize handling. Delivery after reconnect needs a live check.",
    "features": [
      "Source v1.0.0",
      "Passing Ray"
    ],
    "search": "lotto.on lotto.off lotto.test lotto.draw lotto.cancel lotto.status DrawHourBrisbane, DrawMinuteBrisbane, EntrySeconds, DeliveryPollSeconds"
  },
  {
    "id": "apartment-homes",
    "name": "Apartment Homes",
    "category": "Gameplay",
    "status": "Source only",
    "version": "0.5.12",
    "description": "Manages apartment occupancy and placement of deployables inside Rust apartment buildings.",
    "image": "",
    "alt": "Apartment Homes",
    "file": "ApartmentHomes.cs",
    "author": "Passing Ray",
    "num": "33",
    "tag": "Room to settle",
    "detail": "The plugin checks nearby apartments and tracks activity for lease management.",
    "features": [
      "Source v0.5.12",
      "Passing Ray"
    ],
    "search": "/aphome /aphomeprox /aphomelife ApartmentSearchRadius, ActivityCheckSeconds, LeaseActivityHours, MaxDeployablesPerApartment, StripDefaultFurniture, EntityScanRadius, DefaultFurnitureMatchTolerance, BlockStructuralBuilding"
  },
  {
    "id": "prefab-to-copypaste",
    "name": "Prefab to CopyPaste",
    "category": "Admin",
    "status": "Experimental",
    "version": "1.3.0",
    "description": "Reads RustEdit prefab records and attempts to reconstruct their contents on a server.",
    "image": "",
    "alt": "Prefab to CopyPaste",
    "file": "PrefabToCopyPaste.cs",
    "author": "Passing Ray",
    "num": "34",
    "tag": "Prefab inspection",
    "detail": "Conversion is experimental. Placement and object matching should be checked on a test map.",
    "features": [
      "Source v1.3.0",
      "Passing Ray"
    ],
    "search": "/ptcp ptcp.convert No separate configuration options verified."
  },
  {
    "id": "glow-man",
    "name": "Glow Man",
    "category": "Gameplay",
    "status": "Source only",
    "version": "1.2.0",
    "description": "Gives players a timed control panel for Rust’s glowing-eye effect.",
    "image": "",
    "alt": "Glow Man",
    "file": "GlowMan.cs",
    "author": "Passing Ray",
    "num": "35",
    "tag": "Glowing eyes",
    "detail": "The plugin stores the enabled state and expiry time for each player.",
    "features": [
      "Source v1.2.0",
      "Passing Ray"
    ],
    "search": "/glow No separate configuration options verified."
  },
  {
    "id": "passing-ray-control-deck",
    "name": "Passing Ray Control Deck",
    "category": "Admin",
    "status": "Source only",
    "version": "1.0.2",
    "description": "Collects frequently used event commands in a private admin panel.",
    "image": "",
    "alt": "Passing Ray Control Deck",
    "file": "PassingRay.cs",
    "author": "Passing Ray",
    "num": "36",
    "tag": "Event console",
    "detail": "Each button can be assigned a command. Individual events still depend on the corresponding plugin.",
    "features": [
      "Source v1.0.2",
      "Passing Ray"
    ],
    "search": "/pr pr.deck Command buttons"
  },
  {
    "id": "aussie-mafia-raid-limiter",
    "name": "Aussie Mafia Raid Limiter",
    "category": "Admin",
    "status": "Source only",
    "version": "1.0.0",
    "description": "Tracks daily raid allowances and provides a way to check the current limit.",
    "image": "",
    "alt": "Aussie Mafia Raid Limiter",
    "file": "AussieMafiaRaidLimiter.cs",
    "author": "Passing Ray",
    "num": "37",
    "tag": "Daily raid limits",
    "detail": "The server owner can configure the limit, branding and chat prefix.",
    "features": [
      "Source v1.0.0",
      "Passing Ray"
    ],
    "search": "/raidstatus /raidlimit BrandName, ChatPrefix, DailyRaidLimit, RaidWindowHours, DamageThreshold, AllowContinuedRaidOnSameTarget, SyncWithTeams, EnableClanSync"
  },
  {
    "id": "ban-hide-chat",
    "name": "BAN Hide Chat",
    "category": "Admin",
    "status": "Source only",
    "version": "1.0.0",
    "description": "Suppresses public ban and kick announcements while leaving moderation actions in place.",
    "image": "",
    "alt": "BAN Hide Chat",
    "file": "AussieMafiaBANHideChat.cs",
    "author": "Passing Ray",
    "num": "38",
    "tag": "Quiet moderation",
    "detail": "The filter applies to messages shown in server chat.",
    "features": [
      "Source v1.0.0",
      "Passing Ray"
    ],
    "search": " No separate configuration options verified."
  },
  {
    "id": "nightmare-welcome",
    "name": "Nightmare Welcome",
    "category": "Gameplay",
    "status": "Source only",
    "version": "1.3.0",
    "description": "Displays a tabbed welcome screen with rules and a locally stored server background.",
    "image": "",
    "alt": "Nightmare Welcome",
    "file": "NightmareWelcome.cs",
    "author": "Passing Ray",
    "num": "39",
    "tag": "First visit",
    "detail": "Players can reopen the information and rules through chat.",
    "features": [
      "Source v1.3.0",
      "Passing Ray"
    ],
    "search": "/info /rules No separate configuration options verified."
  },
  {
    "id": "world-manager-ui",
    "name": "World Manager UI",
    "category": "Admin",
    "status": "Source only",
    "version": "3.7.0",
    "description": "Shows live entity counts and tools for managing wildlife, clearing clutter and blocking selected spawns.",
    "image": "",
    "alt": "World Manager UI",
    "file": "WorldManagerUI.cs",
    "author": "Passing Ray",
    "num": "40",
    "tag": "World controls",
    "detail": "The prefab scanner helps identify what to manage. Blocking a category can affect future spawns.",
    "features": [
      "Source v3.7.0",
      "Passing Ray"
    ],
    "search": "/worldmanager /wm /cleanupui /wmscan wmui.togglemaster wmui.toggle wmui.remove wmui.preset wmui.scan wmui.blockscan wmui.unblockscan HardBlockEnabled, RemoveExistingOnLoad, AutoCleanupSeconds, ProtectPluginManagedBots"
  },
  {
    "id": "ram-control-centre",
    "name": "RAM Control Centre",
    "category": "Admin",
    "status": "Source only",
    "version": "1.4.2",
    "description": "Shows memory use and entity information in an admin dashboard with cleanup options.",
    "image": "",
    "alt": "RAM Control Centre",
    "file": "RamControlCentre.cs",
    "author": "Passing Ray",
    "num": "41",
    "tag": "Server diagnostics",
    "detail": "The snapshot view helps compare server conditions before and after cleanup.",
    "features": [
      "Source v1.4.2",
      "Passing Ray"
    ],
    "search": "/ramtools /ram DroppedItemsMinimumAgeMinutes, BackpacksMinimumAgeMinutes, CorpsesMinimumAgeMinutes, EnableDroppedItemCleanup, EnableBackpackCleanup, EnableCorpseCleanup, EnableDeadNpcCleanup, TopPrefabRows"
  },
  {
    "id": "billboard-watch",
    "name": "Billboard Watch",
    "category": "Admin",
    "status": "Source only",
    "version": "1.2.0",
    "description": "Records billboard edits and can restore a protected sign after an unauthorised change.",
    "image": "",
    "alt": "Billboard Watch",
    "file": "BillboardWatch.cs",
    "author": "Passing Ray",
    "num": "42",
    "tag": "Sign history",
    "detail": "Automatic bans are an optional moderation setting. Review that setting before use.",
    "features": [
      "Source v1.2.0",
      "Passing Ray"
    ],
    "search": "/billboardlog /signlog billboardwatch.clear TrackAll, AutoBanOnUnauthorizedEdit, ProtectAdminOwnedSigns, ProtectUnownedSigns, BanReason, RestorePreviousImage, LogDamage, LogDestruction"
  },
  {
    "id": "entity-cleanup-ui",
    "name": "Entity Cleanup UI",
    "category": "Admin",
    "status": "Source only",
    "version": "1.3.0",
    "description": "Provides a control panel for clearing selected types of debris, crates, vehicles and other entities.",
    "image": "",
    "alt": "Entity Cleanup UI",
    "file": "EntityCleanupUI.cs",
    "author": "Passing Ray",
    "num": "43",
    "tag": "Map maintenance",
    "detail": "Hard blocking also stops selected categories from respawning. Existing entities can be removed on load.",
    "features": [
      "Source v1.3.0",
      "Passing Ray"
    ],
    "search": "/cleanupui /cleanui cleanupui.togglecategory cleanupui.remove cleanupui.purge HardBlockEnabled, RemoveExistingOnLoad"
  },
  {
    "id": "cleanup-manager",
    "name": "Cleanup Manager",
    "category": "Admin",
    "status": "Source only",
    "version": "1.0.0",
    "description": "Clears dropped backpacks, bodies and selected vehicle or animal groups through admin commands.",
    "image": "",
    "alt": "Cleanup Manager",
    "file": "CleanupManager.cs",
    "author": "Passing Ray",
    "num": "44",
    "tag": "Scheduled cleanup",
    "detail": "Separate settings control automatic backpack and body cleanup and the interval between runs.",
    "features": [
      "Source v1.0.0",
      "Passing Ray"
    ],
    "search": "/cleanupbags /cleanupbodies /cleanupcorpses /cleanuphorses /cleanupboats /cleanupvehicles /cleanupall cleanupmanager.bags cleanupmanager.bodies cleanupmanager.corpses cleanupmanager.horses cleanupmanager.boats cleanupmanager.vehicles cleanupmanager.all AutoBackpackCleanupEnabled, AutoDeadBodyCleanupEnabled, AutoCleanupMinutes, AnnounceAutomaticCleanup"
  },
  {
    "id": "scoreboard-aim-lobby",
    "name": "Scoreboard Aim Lobby",
    "category": "Arena",
    "status": "Source only",
    "version": "3.1.0",
    "description": "Connects the chat command for aim practice to the Scoreboard arena browser.",
    "image": "",
    "alt": "Scoreboard Aim Lobby",
    "file": "ScoreboardAimLobby.cs",
    "author": "Passing Ray",
    "num": "45",
    "tag": "Arena entrance",
    "detail": "This is a compatibility bridge. It relies on the arena interface being installed.",
    "features": [
      "Source v3.1.0",
      "Passing Ray"
    ],
    "search": "/aim No separate configuration options verified."
  },
  {
    "id": "scoreboard-aim-ui",
    "name": "Scoreboard Aim UI",
    "category": "Arena",
    "status": "Source only",
    "version": "3.1.0",
    "description": "Lists arenas across multiple pages and provides queue controls and a VIP destination.",
    "image": "",
    "alt": "Scoreboard Aim UI",
    "file": "ScoreboardAimUI.cs",
    "author": "Passing Ray",
    "num": "46",
    "tag": "Arena browser",
    "detail": "The interface includes navigation to player statistics and ranks. Queue behaviour depends on the server setup.",
    "features": [
      "Source v3.1.0",
      "Passing Ray"
    ],
    "search": "/scoreboardui /sbui /scoreboardlobby /scoreboardarenas scoreboardaimui.discord scoreboardaimui.join scoreboardaimui.createroom scoreboardaimui.vip scoreboardaimui.leave MenuChatCommand, ForceOverrideMenuChatCommand"
  },
  {
    "id": "scoreboard-australia",
    "name": "Scoreboard Australia",
    "category": "Arena",
    "status": "Source only",
    "version": "5.2.0",
    "description": "Brings together the arena list, rankings, Steam avatars and Discord linking in one interface.",
    "image": "",
    "alt": "Scoreboard Australia",
    "file": "ScoreboardAustralia.cs",
    "author": "Passing Ray",
    "num": "47",
    "tag": "Command centre",
    "detail": "The source includes layout controls and avatar diagnostics. External integrations have not been retested.",
    "features": [
      "Source v5.2.0",
      "Passing Ray"
    ],
    "search": "/scoreboardui /sbui /scoreboardlobby /scoreboardarenas /scoreboardedit /scoreboardeditstatus scoreboardaimui.rankcat scoreboardaimui.rankpage scoreboardaimui.openranked scoreboardaimui.discord scoreboardaimui.serverjoin scoreboardaimui.discordrefresh scoreboardaimui.join scoreboardaimui.scubajoin scoreboardaimui.scubaleave scoreboardaimui.createroom scoreboardaimui.vip /vipaim /mainlobby scoreboardaimui.vipopen scoreboardaimui.vipreturn scoreboardaimui.leave scoreboardqueue.join scoreboardqueue.leave /leavequeue scoreboarduieditor.step scoreboarduieditor.resize MenuChatCommand, ForceOverrideMenuChatCommand"
  },
  {
    "id": "scoreboard-queue",
    "name": "Scoreboard Queue",
    "category": "Arena",
    "status": "Source only",
    "version": "1.0.1",
    "description": "Maintains a separate waiting list for each arena and checks for open places.",
    "image": "",
    "alt": "Scoreboard Queue",
    "file": "ScoreboardQueue.cs",
    "author": "Passing Ray",
    "num": "48",
    "tag": "Waiting list",
    "detail": "Queue checks, estimated waiting time and automatic joining can be configured.",
    "features": [
      "Source v1.0.1",
      "Passing Ray"
    ],
    "search": "scoreboardqueue.join scoreboardqueue.leave CheckIntervalSeconds, EstimatedSecondsPerPlayer, AutoJoin, ShowStatusBox, StatusAnchorMin, StatusAnchorMax"
  },
  {
    "id": "scoreboard-ui-editor",
    "name": "Scoreboard UI Editor",
    "category": "Arena",
    "status": "Source only",
    "version": "1.1.0",
    "description": "Lets admins adjust the placement and transparency of the Scoreboard arena interface in game.",
    "image": "",
    "alt": "Scoreboard UI Editor",
    "file": "ScoreboardUIEditor.cs",
    "author": "Passing Ray",
    "num": "49",
    "tag": "Layout studio",
    "detail": "The editor targets ScoreboardAimUI. It does not run arenas on its own.",
    "features": [
      "Source v1.1.0",
      "Passing Ray"
    ],
    "search": "/scoreboardeditstatus /scoreboardedit scoreboarduieditor.step scoreboarduieditor.resize No separate configuration options verified."
  },
  {
    "id": "glow-jungle",
    "name": "Glow Jungle",
    "category": "World",
    "status": "Source only",
    "version": "0.9.6",
    "description": "Lights jungle trees near active players and leaves distant areas unlit.",
    "image": "",
    "alt": "Glow Jungle",
    "file": "GlowJungle.cs",
    "author": "Passing Ray",
    "num": "50",
    "tag": "Canopy lights",
    "detail": "The proximity check keeps the lighting focused on occupied parts of the jungle.",
    "features": [
      "Source v0.9.6",
      "Passing Ray"
    ],
    "search": "/glowjungle Enabled, ActivationRadius, RemovalRadius, UpdateIntervalSeconds, MaxActiveTreeLights, IgnoreSaplings, GlowColor, GlowScale"
  }
];
window.onlyRustArchive = window.onlyRustCatalog.filter(p=>p.status!=="Tested");
window.pluginMedia = p => p.image
 ? '<span class="shot"><img loading="lazy" src="assets/'+p.image+'" alt="'+p.alt+'"><span>'+p.tag+'</span></span>'
 : '<span class="plate theme-'+p.category+'"><small>'+p.category+' &nbsp; / &nbsp; '+p.num+'</small><strong>'+p.tag+'</strong><small>Capture pending</small></span>';
window.matchPlugin = (p,q) => [p.name,p.category,p.description,p.detail,p.file,p.status,p.version,p.search,p.tag].join(" ").toLowerCase().replace(/\s/g,"").includes(q.toLowerCase().replace(/\s/g,""));
