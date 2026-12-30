// Every collectible, grouped by map area and then by category.
//
// Each item is [name, where to find it]. Saved ticks are keyed by area id,
// category and name, so changing one of those clears that item's tick.
// The "where" text can be edited freely, but how it starts matters:
//   "Buy"     puts the item in the Shops box.
//   "Act 3."  hides the item when the Act 3 option is off.
//
// `hue` and `tint` make an area's accent colour, for its tab and its dot. Lower tints are greyer.

// The boxes on every page. Each one keeps its place, so that switching between
// locations doesn't move things around.
export const BOXES = {
  shops: 'Shops',
  upgrades: 'Upgrades',
  powerUps: 'Power-ups',
  tools: 'Tools',
  fleas: 'Lost Fleas',
  relics: 'Relics and keys',
};

// Left, middle and right. Small screens stack them in this order.
export const COLUMNS = [
  ['shops', 'upgrades'],
  ['powerUps', 'tools'],
  ['fleas', 'relics'],
];

// Which box each category goes in. Anything bought goes in Shops instead.
const BOX_FOR = {
  fleas: 'fleas',
  masks: 'upgrades',
  spools: 'upgrades',
  silkHearts: 'upgrades',
  abilities: 'powerUps',
  skills: 'powerUps',
  crests: 'powerUps',
  tools: 'tools',
  needle: 'upgrades',
  kits: 'upgrades',
  lockets: 'upgrades',
  craftmetal: 'upgrades',
  relics: 'relics',
  keys: 'relics',
  hearts: 'relics',
  mementos: 'relics',
  quest: 'relics',
};

// What an item is, for categories that share a box and whose names don't say.
const KINDS = {
  masks: 'Mask Shard',
  spools: 'Spool Fragment',
  silkHearts: 'Silk Heart',
  lockets: 'Memory Locket',
  craftmetal: 'Craftmetal',
  relics: 'Relic',
  keys: 'Key',
  hearts: 'Ancient Heart',
  mementos: 'Memento',
  quest: 'Quest item',
};

export const REGIONS = [
  {
    name: 'Pharloom',
    areas: [
      {
        id: 'moss-grotto',
        name: 'Moss Grotto and Bone Bottom',
        hue: 135,
        tint: 0.05,
        items: {
          masks: [["Pebb's shop", 'Buy from Pebb in Bone Bottom for 300 Rosaries. Grindle sells it later if you miss it.']],
          spools: [['Trap room', 'East of the lift, in the tunnel above the exit to The Marrow. Break the wall past the traps.']],
          abilities: [['Everbloom', 'Act 3. Gather three ancient hearts for the Old Hearts wish.']],
          skills: [['Silkspear', 'Weaver shrine in Mosshome.']],
          crests: [
            ['Wanderer', 'Chapel of the Wanderer in the Bonegrave. Needs Cling Grip.'],
            ['Shaman', 'Act 3. Ruined Chapel. Needs Silk Soar.'],
          ],
          tools: [
            ['Compass', 'Buy from Shakra for 70 Rosaries. Shakra moves around, so buy it wherever you meet.'],
            ['Magnetite Brooch', 'Buy from Pebb in Bone Bottom for 120 Rosaries. Grindle sells it in Act 3.'],
            ["Druid's Eye", 'Bring Mossberries to the Moss Druid in Mosshome.'],
          ],
          lockets: [['Volatile Flintbeetles wish', 'Reward from the Bone Bottom wish board.']],
          craftmetal: [["Pebb's shop", 'Buy from Pebb in Bone Bottom for 60 Rosaries.']],
          relics: [
            ['Choral Commandment', 'Behind a breakable wall two floors above the Mosshome elevator.'],
            ['Weaver Effigy', 'On a cliff near the big pit. Jump across from Mosshome.'],
          ],
          keys: [['Simple Key', 'Buy from Pebb in Bone Bottom for 500 Rosaries.']],
        },
      },
      {
        id: 'the-marrow',
        name: 'The Marrow',
        hue: 75,
        tint: 0.045,
        items: {
          fleas: [['North end', 'Take the upper path past the crumbling platforms. It is tangled in vines.']],
          silkHearts: [['Bell Beast', 'Defeat the Bell Beast.']],
          tools: [
            ['Straight Pin', "In Grindle's prison cell."],
            ['Shard Pendant', 'Small room west of the tall central area.'],
          ],
          kits: [['Tool Pouch', "Hit the target 15 times in Loddie's pin challenge."]],
          lockets: [['North edge', 'Near the flea. From the Bellway, go right and then up.']],
          craftmetal: [['Explosive tunnel', "Hidden tunnel near the entrance to Hunter's March. Strike the explosive rock."]],
        },
      },
      {
        id: 'hunters-march',
        name: "Hunter's March",
        hue: 40,
        tint: 0.06,
        items: {
          fleas: [['First room', 'Pogo up the red flowers along the left wall to the cage.']],
          crests: [['Beast', 'Chapel of the Beast. Defeat the Savage Beastfly.']],
          tools: [
            ['Curveclaw', 'Buy from Mottled Skarr for 140 Rosaries.'],
            ['Fractured Mask', 'Buy from Mottled Skarr for 260 Rosaries.'],
          ],
          lockets: [['Chapel of the Beast', 'Below the chapel entrance, above the red spikes.']],
        },
      },
      {
        id: 'deep-docks',
        name: 'Deep Docks',
        hue: 25,
        tint: 0.07,
        items: {
          fleas: [
            ['Near the Bellway', 'Hidden passage to the left of the Bellway station. Needs Swift Step.'],
            ['Near the first bench', 'One room to the right. Dash across the platforms and break the jar. Needs Swift Step.'],
            ['South-east', 'Past the arena behind the Simple Key door. Needs Clawline.'],
          ],
          masks: [['Enemy gauntlet', 'Above the westernmost bench, on the route in from The Marrow. Needs Cling Grip.']],
          spools: [
            ['Near the Forge Daughter', 'Platforming challenge close to the Forge Daughter.'],
            ['South-east', 'Platforming challenge past the Simple Key door. Needs Clawline.'],
          ],
          abilities: [['Swift Step', 'Weaver shrine at the end of the main path.']],
          tools: [
            ['Sting Shard', 'Buy from the Forge Daughter for 140 Rosaries and 1 Craftmetal.'],
            ['Magma Bell', 'Buy from the Forge Daughter for 110 Rosaries and 1 Craftmetal.'],
            ['Flintslate', 'In the south-east, past the Simple Key door.'],
          ],
          kits: [['Crafting Kit', 'Buy from the Forge Daughter for 180 Rosaries.']],
          lockets: [['Fiery pit', 'Behind a breakable wall west of the diving bell.']],
          craftmetal: [['Eastern chest', 'Behind a breakable wall in the east. Reach it from southern Far Fields.']],
          keys: [['Diving Bell Key', 'Act 3. Speak to Ballow above the diving bell.']],
        },
      },
      {
        id: 'far-fields',
        name: 'Far Fields',
        hue: 95,
        tint: 0.045,
        items: {
          fleas: [
            ["West of Pilgrim's Rest", 'Caged in a trap room off the tall windy shaft.'],
            ['Near the Bellway', "Spiked path from the Bellway at Pilgrim's Rest. Needs Cling Grip and Drifter's Cloak."],
          ],
          masks: [
            ["Above the Seamstress's home", "Ride the updraft and break through the rocks. Needs Drifter's Cloak."],
            ['Skull Cavern', 'Bottom right, past waves of enemies. Needs Clawline.'],
            ['Fastest in Pharloom wish', 'Act 3. Win all three races against Sprintmaster Swift.'],
          ],
          abilities: [["Drifter's Cloak", "Complete the Seamstress's wish."]],
          tools: [
            ['Warding Bell', 'Bottom of the central room.'],
            ['Weighted Belt', "Buy from Mort at Pilgrim's Rest for 160 Rosaries."],
            ['Silkspeed Anklets', 'Weavenest Cindril. Needs Needolin.'],
          ],
          kits: [['Tool Pouch', "Buy from Mort at Pilgrim's Rest for 220 Rosaries. Grindle sells it in Act 3."]],
          lockets: [
            ["Pilgrim's Rest shop", "Buy from Mort at Pilgrim's Rest for 150 Rosaries. Grindle sells it in Act 3."],
            ['Skarrsinger Karmelita', 'Act 3. Behind the entrance to the memory.'],
          ],
          relics: [
            ['Bone Scroll', "Hidden east of the Seamstress's home."],
            ['Rune Harp', 'Speed challenge in Weavenest Cindril. Needs Needolin and Flea Brew.'],
          ],
          hearts: [["Hunter's Heart", 'Act 3. Defeat Skarrsinger Karmelita.']],
          mementos: [['Sprintmaster Memento', 'Act 3. Race Sprintmaster Swift again after getting the Everbloom.']],
        },
      },
      {
        id: 'greymoor',
        name: 'Greymoor',
        hue: 250,
        tint: 0.022,
        items: {
          fleas: [
            ['Craw Lake', 'Above the Craw House, on the far east side.'],
            ['Kratt', 'Secret room north-east of Halfway Home, behind a breakable wall.'],
            ['West tower', 'At the very top, past the fans. Much easier with Faydown Cloak.'],
          ],
          spools: [["Near Sinner's Road", "Top of the large shaft, by the shortcut to Sinner's Road. Needs Cling Grip."]],
          skills: [['Thread Storm', 'Weaver shrine. Clear the craw gauntlet, then pogo up outside.']],
          crests: [['Reaper', 'Climb to the top of the Chapel of the Reaper.']],
          tools: [
            ['Threefold Pin', 'Secret room above the Craw House. Activate the bouncing platforms.'],
            ['Flea Brew', 'From Grishkin, once you have 5 fleas and the caravan moves here.'],
            ['Pimpillo', "Yarnaby's tower. Craft it with 1 Craftmetal. Needs Cling Grip."],
          ],
          kits: [['Tool Pouch', "Reward for Nuu's Bugs of Pharloom wish."]],
          lockets: [
            ['Halfway Home', 'High jump at Halfway Home. Needs Faydown Cloak.'],
            ['Sewers', 'Top section of the dark sewers, among the mites.'],
          ],
          relics: [['Bone Scroll', 'Underground, east of Halfway Home.']],
          mementos: [
            ['Craw Memento', 'Act 3. Defeat Crawfather after getting the Everbloom.'],
            ["Hunter's Memento", "Complete the Hunter's Journal, then talk to Nuu."],
          ],
        },
      },
      {
        id: 'bellhart',
        name: 'Bellhart',
        hue: 80,
        tint: 0.055,
        items: {
          fleas: [['Above the town', 'Bell-filled tunnels reached from Shellwood. Needs Cling Grip.']],
          masks: [
            ['Savage Beastfly wish', 'Defeat the Savage Beastfly in Far Fields, then return to the wish board.'],
            ['The Hidden Hunter wish', 'Act 3. Defeat Gurr the Outcast beneath Far Fields, then return to the wish board.'],
            ['Dark Hearts wish', 'Act 3. Destroy 12 Void Masses, then return to the wish board.'],
          ],
          spools: [["Frey's shop", 'Buy from Frey for 270 Rosaries after the My Missing Courier wish.']],
          abilities: [['Needolin', 'Defeat Widow. Needs Cling Grip.']],
          tools: [
            ['Multibinder', 'Buy from Frey after the My Missing Courier wish.'],
            ['Longpin', 'Behind the wasp nest on the way in from Shellwood.'],
          ],
          needle: [
            ['Sharpened Needle', 'Visit Pinmaster Plinney after defeating Widow.'],
            ['Hivesteel Needle', 'Get Pale Oil from the Great Taste of Pharloom wish, then visit Pinmaster Plinney.'],
          ],
          kits: [['Crafting Kit', 'Reward for the Crawbug Clearing wish.']],
          lockets: [
            ['Bellhart shop', 'Buy in Bellhart for 330 Rosaries.'],
            ['Above your Bellhome', 'Act 3. Needs Silk Soar.'],
          ],
          keys: [['Bellhome Key', 'Finish both donation wishes, then talk to Pavo.']],
        },
      },
      {
        id: 'shellwood',
        name: 'Shellwood',
        hue: 155,
        tint: 0.04,
        items: {
          fleas: [['White flower shaft', 'East side. It is caught in vines at the bottom.']],
          masks: [['Flower trap', 'Far east, past the flowers and behind a breakable wall. Needs Cling Grip.']],
          abilities: [['Cling Grip', 'Defeat Sister Splinter.']],
          crests: [['Witch', "Follow Greyroot's wishes until the infection is cured."]],
          tools: [['Pollip Pouch', "Gather Pollip Hearts for Greyroot's Rite of the Pollip wish."]],
          relics: [['Weaver Effigy', 'East of the Chapel of the Witch, during the Rite of Rebirth wish.']],
          hearts: [['Pollen Heart', 'Act 3. Defeat Nyleth.']],
        },
      },
      {
        id: 'wormways',
        name: 'Wormways',
        hue: 200,
        tint: 0.035,
        items: {
          fleas: [['Main shaft', 'Behind a breakable wall on the right side of the tall central shaft.']],
          masks: [['South side', 'Drop into the water and break the wall on the right. Needs Swift Step.']],
          skills: [['Sharpdart', 'Weaver shrine in Weavenest Karn. Needs Needolin and Clawline.']],
          tools: [
            ["Dead Bug's Purse", 'Near the northern entrance. In Steel Soul mode it is the Shell Satchel instead.'],
            ['Plasmium Phial', "Reward for Zylotol's Alchemist's Assistant wish."],
          ],
          lockets: [['Plasmium tunnels', "At the end of the tunnels, during the Alchemist's Assistant wish."]],
        },
      },
      {
        id: 'sinners-road',
        name: "Sinner's Road",
        hue: 110,
        tint: 0.03,
        items: {
          fleas: [['Above Styx', 'Tall room on the east side. Defeat the roach and break the cage. Needs Cling Grip.']],
          tools: [
            ['Barbed Bracelet', 'In a pit at the end of the first road.'],
            ['Tacks', 'Reward for the Muckroach wish from Benjin and Crull.'],
          ],
          keys: [['Simple Key', 'Defeat the Roachkeeper at the top of the tallest shaft. Needs Cling Grip.']],
        },
      },
      {
        id: 'blasted-steps',
        name: 'Blasted Steps',
        hue: 55,
        tint: 0.05,
        items: {
          fleas: [['Tall room', 'Past the Bellway, above the spikes at the top left. Needs Cling Grip.']],
          masks: [['West edge', 'Secret jump near the western border. Needs Faydown Cloak or Silk Soar.']],
          spools: [
            ["Grindle's shop", 'Buy from Grindle for 680 Rosaries.'],
            ['Flea Caravan', 'From Mooshka, once you have 14 fleas and the caravan moves here.'],
          ],
          abilities: [['Needle Strike', 'Taught by Pinstress.']],
          tools: [
            ['Magnetite Dice', 'Win the dice game. Grindle sells them in Act 3.'],
            ["Thief's Mark", 'Buy from Grindle for 350 Rosaries.'],
            ['Snitch Pick', 'Buy from Grindle for 740 Rosaries.'],
          ],
          kits: [['Crafting Kit', 'Buy from Grindle for 700 Rosaries.']],
          lockets: [['Sandcarver pit', 'One floor below the path to Pinstress.']],
          craftmetal: [['Before the Last Judge', 'In the pit just before the boss.']],
          relics: [['Psalm Cylinder', 'Buy from Grindle.']],
          mementos: [["Hero's Memento", 'Act 3. Defeat Lost Garmond.']],
        },
      },
      {
        id: 'weavenest-atla',
        name: 'Weavenest Atla',
        hue: 295,
        tint: 0.04,
        items: {
          masks: [['Elevator shaft, east', 'Past the east exit of the shaft. Needs Needolin and Cling Grip.']],
          spools: [['Elevator shaft, west', 'Past the west exit of the shaft. Needs Cling Grip.']],
          abilities: [['Sylphsong', 'Fully upgrade Eva. Needs 6 crests and 17 Memory Lockets used.']],
          tools: [
            ['Weavelight', 'West of the bench. Defeat the two Moss Mothers.'],
            ['Snare Setter', 'West of the elevator shaft. Needs Faydown Cloak.'],
          ],
          relics: [['Rune Harp', 'East of the elevator shaft.']],
        },
      },
      {
        id: 'wisp-thicket',
        name: 'Wisp Thicket',
        hue: 45,
        tint: 0.075,
        items: {
          masks: [['Eastern edge', 'Platforming challenge off the tall shaft. Needs Faydown Cloak.']],
          tools: [['Wispfire Lantern', 'Defeat the Father of the Flame.']],
          craftmetal: [['Hidden path', 'Near the Underworks entrance.']],
          relics: [['Bone Scroll', 'North-east of the bench, past the wisp lantern platforms.']],
        },
      },
      {
        id: 'sands-of-karak',
        name: 'Sands of Karak',
        hue: 10,
        tint: 0.055,
        items: {
          fleas: [['Jumping puzzle', 'Off the central room, past coral and spikes. Needs Clawline, Swift Step and Cling Grip.']],
          tools: [
            ['Conchcutter', 'In the Coral Tower.'],
            ['Volt Filament', 'Defeat Voltvyrm.'],
          ],
          lockets: [['Watcher at the Edge', 'Platforming challenge near the boss.']],
          keys: [['Simple Key', 'On a body at the far eastern bench, behind a breakable wall. Needs Clawline.']],
          hearts: [['Encrusted Heart', 'Act 3. Defeat Crust King Khann in the Coral Tower.']],
          mementos: [['Grey Memento', 'Act 3. Defeat the Watcher at the Edge.']],
        },
      },
      {
        id: 'the-slab',
        name: 'The Slab',
        hue: 270,
        tint: 0.03,
        items: {
          fleas: [
            ['Above the bench', 'Through a gap in the ceiling above the Bellway bench. Needs Faydown Cloak.'],
            ['Hidden cell', 'Bottom left of the tall chamber, near the shortcut. Needs Slab keys.'],
          ],
          masks: [['North-east', 'Platforming challenge. Needs the Key of Apostate and Clawline.']],
          spools: [['Mount Fay viewpoint', 'Needs the Key of Apostate and Cling Grip.']],
          skills: [['Rune Rage', 'Defeat the First Sinner.']],
          lockets: [['Shortcut', 'Inside the shortcut. Needs the Key of Apostate.']],
          relics: [['Weaver Effigy', 'Red sand area, further south past the path to the First Sinner.']],
          keys: [
            ['Key of Indolent', 'Dead end on the left side, about halfway down.'],
            ['Key of Heretic', 'Upper left, in the guard room you drop into. Defeat every enemy. Get the Key of Indolent first.'],
          ],
        },
      },
      {
        id: 'mount-fay',
        name: 'Mount Fay',
        hue: 230,
        tint: 0.045,
        items: {
          fleas: [['West of Brightvein', 'Break through the ice in the ceiling shaft. Needs Faydown Cloak.']],
          masks: [
            ['Near the west bench', 'Behind a breakable wall, up a hollow pillar. Needs Faydown Cloak.'],
            ['Brightvein', 'Act 3. Hidden room above the middle of the area. Needs Silk Soar.'],
          ],
          abilities: [['Faydown Cloak', 'Reach the summit.']],
          tools: [
            ['Memory Crystal', 'Ice room near the western bench.'],
            ['Pin Badge', 'Act 3. Defeat Pinstress in the Fatal Resolve wish. Needs Silk Soar.'],
          ],
        },
      },
      {
        id: 'bilewater',
        name: 'Bilewater',
        hue: 120,
        tint: 0.055,
        items: {
          fleas: [
            ['Exhaust Organ', 'Leave through the hidden room at the top left, then follow the platforms west.'],
            ['Snitchfly room', "Hidden room towards Sinner's Road. Defeat both Snitchflies."],
            ['Near the secret bench', 'Behind a breakable wall, past a run of traps. Needs Cling Grip.'],
          ],
          masks: [['Toxic path', 'Right of the largest shaft, past the jumping wormfish. Needs Clawline.']],
          skills: [['Cross Stitch', 'Defeat Phantom in the Exhaust Organ.']],
          tools: [
            ['Quick Sling', 'Secret area behind the breakable ceilings.'],
            ['Silkshot', 'Find the Ruined Tool in the east. Repair it with the Forge Daughter, the Twelfth Architect or in Mount Fay.'],
            ['Throwing Ring', "Reward for Shakra's Trail's End wish. Needs Faydown Cloak."],
          ],
          lockets: [
            ['Dark room', 'North of the Exhaust Organ.'],
            ['Near the secret bench', 'On a body behind a breakable wall, south of the bench.'],
          ],
        },
      },
      {
        id: 'putrified-ducts',
        name: 'Putrified Ducts',
        hue: 145,
        tint: 0.03,
        items: {
          fleas: [['Vog', 'Hidden path near the Bellway. Let the trap plants carry you up. Needs Clawline.']],
          tools: [
            ['Wreath of Purity', 'East of the Bellway.'],
            ['Longclaw', "Reward for the Huntress's Broodfeast or Runtfeast wish."],
            ['Egg of Flealia', 'From Mooshka in Fleatopia, after finding all 30 fleas.'],
          ],
          needle: [['Pale Steel Needle', 'Act 3. Get Pale Oil by winning every flea game in Fleatopia, then visit Pinmaster Plinney in Bellhart.']],
          kits: [['Tool Pouch', 'From Mooshka in Fleatopia, after finding 20 fleas.']],
          craftmetal: [['Pale Lake', 'Behind the Pale Lake.']],
          keys: [['Key of Apostate', 'In a cage in the upper left of a large room. Needs Faydown Cloak.']],
          mementos: [["Guardian's Memento", 'Act 3. Beat Seth at all three flea games in Fleatopia.']],
        },
      },
      {
        id: 'verdania',
        name: 'Verdania',
        hue: 140,
        tint: 0.075,
        items: {
          hearts: [['Conjoined Heart', "Act 3. Defeat the Clover Dancers. To get here, first free the Green Prince in Sinner's Road."]],
        },
      },
      {
        id: 'the-abyss',
        name: 'The Abyss',
        hue: 285,
        tint: 0.015,
        items: {
          abilities: [['Silk Soar', 'Act 3. Reach the end of your first trip through the Abyss.']],
          relics: [['Arcane Egg', 'Act 3. Hidden path on the right during the big drop.']],
        },
      },
    ],
  },
  {
    name: 'The Citadel',
    areas: [
      {
        id: 'grand-gate',
        name: 'Grand Gate',
        hue: 85,
        tint: 0.035,
        items: {
          spools: [['Moving platforms', 'At the top of the moving platforms. Needs Cling Grip.']],
        },
      },
      {
        id: 'underworks',
        name: 'Underworks',
        hue: 35,
        tint: 0.045,
        items: {
          fleas: [
            ['Left of the Cauldron', 'Bottom of the lava shaft, through the left door.'],
            ['Sawblade path', 'On the route in from Wisp Thicket. Needs Faydown Cloak.'],
          ],
          spools: [
            ['West of the Cauldron', 'Needs Cling Grip.'],
            ["Near Trobbio's lift", 'In a pit near the lift. Bring 300 Rosaries.'],
          ],
          abilities: [['Clawline', 'Clear the Cauldron.']],
          crests: [['Architect', "Chapel to the left of the Twelfth Architect. Needs the Architect's Key."]],
          tools: [
            ["Delver's Drill", 'South of the Grand Gate lift.'],
            ['Scuttlebrace', 'Buy from the Twelfth Architect for 140 Rosaries and 1 Craftmetal.'],
            ['Sawtooth Circlet', 'Buy from the Twelfth Architect for 230 Rosaries and 1 Craftmetal.'],
            ['Cogwork Wheel', 'Buy from the Twelfth Architect for 360 Rosaries and 1 Craftmetal.'],
          ],
          kits: [['Crafting Kit', 'Buy from the Twelfth Architect for 450 Rosaries.']],
          lockets: [['Whiteward passage', 'In the passage from the Unravelled.']],
          craftmetal: [['Lava tunnel', 'Under the Cauldron.']],
          relics: [
            ['Psalm Cylinder', 'Near the passage from the Unravelled.'],
            ['Bone Scroll', 'Behind a breakable wall on the west side of the first room.'],
          ],
          keys: [["Architect's Key", 'Buy from the Twelfth Architect for 110 Rosaries once you have 25 tools.']],
        },
      },
      {
        id: 'choral-chambers',
        name: 'Choral Chambers',
        hue: 90,
        tint: 0.05,
        items: {
          fleas: [
            ['North of the Citadel Spa', 'Caged at the end of a spiked platforming room.'],
            ['Secret shaft', 'Break the wall at the bottom to start a fan, then ride the updraft.'],
          ],
          masks: [["Jubilana's shop", 'Buy from Jubilana in Songclave for 750 Rosaries after The Wandering Merchant wish.']],
          spools: [["Jubilana's shop", 'Buy from Jubilana in Songclave for 500 Rosaries after The Lost Merchant wish.']],
          tools: [
            ["Ascendant's Grip", 'Buy from Jubilana for 350 Rosaries after The Wandering Merchant wish.'],
            ['Spool Extender', 'Buy from Jubilana for 720 Rosaries after The Wandering Merchant wish.'],
            ['Spider Strings', 'Buy from Jubilana for 320 Rosaries after The Lost Merchant wish.'],
          ],
          lockets: [['Grand Bellway', 'Reach it through the Exhaust Organ.']],
          craftmetal: [["Jubilana's shop", 'Buy from Jubilana in Songclave for 180 Rosaries after The Lost Merchant wish.']],
          relics: [['Choral Commandment', 'Buy from Jubilana for 180 Rosaries after The Lost Merchant wish.']],
          keys: [
            ['Simple Key', 'Buy from Jubilana for 650 Rosaries after The Wandering Merchant wish.'],
            ['White Key', 'Buy from Jubilana after The Wandering Merchant wish, or loot a body here before it.'],
          ],
        },
      },
      {
        id: 'cogwork-core',
        name: 'Cogwork Core',
        hue: 70,
        tint: 0.035,
        items: {
          masks: [['Arena', 'South-east of the central bench.']],
          spools: [['Blocked lever', 'In the south-east, where a cogwork bug blocks a lever.']],
        },
      },
      {
        id: 'whispering-vaults',
        name: 'Whispering Vaults',
        hue: 60,
        tint: 0.035,
        items: {
          fleas: [
            ['Moving boxes', 'Top right of the largest room. Needs Clawline or Faydown Cloak.'],
            ['Outside Songclave', 'Past the sawblades and up the outer wall. Needs Clawline.'],
          ],
          masks: [['Box puzzle', 'Eastern part, through a hidden gap in the ceiling. Needs Cling Grip.']],
          tools: [['Claw Mirror', 'Defeat Trobbio.']],
          needle: [['Shining Needle', 'Get Pale Oil at the west edge of the area, then visit Pinmaster Plinney in Bellhart.']],
          lockets: [['Hidden room', 'On the left after the jump at the eastern edge.']],
          relics: [
            ['Psalm Cylinder, surface', 'On the surface behind Songclave.'],
            ["Psalm Cylinder, Cardinius's lair", 'In the lair of Vaultkeeper Cardinius.'],
            ['Sacred Cylinder', "Needed for the Vaultkeeper's Melody."],
          ],
        },
      },
      {
        id: 'high-halls',
        name: 'High Halls',
        hue: 100,
        tint: 0.03,
        items: {
          spools: [['First tower', 'Platforming challenge up to the top. Needs Faydown Cloak.']],
          tools: [
            ['Cogfly', "Room beside the Drifter's Cloak section. Craft it with 1 Craftmetal."],
            ['Rosary Cannon', 'In the vault behind a Simple Key door.'],
            ['Reserve Bind', 'Defeat the Second Sentinel.'],
          ],
          relics: [
            ['Psalm Cylinder', 'Behind a breakable wall in the Clawline section.'],
            ['Rune Harp', 'Act 3. From the Conductor, after the gauntlet.'],
          ],
        },
      },
      {
        id: 'whiteward',
        name: 'Whiteward',
        hue: 5,
        tint: 0.025,
        items: {
          spools: [
            ['Below the lift', 'Bottom of the main lift shaft. Needs the White Key.'],
            ['Balm for the Wounded wish', 'Reward from Sherma in Songclave.'],
          ],
          silkHearts: [['The Unravelled', "Defeat the Unravelled. Needs the Surgeon's Key."]],
          tools: [['Injector Band', 'Hidden just before the drop to Underworks.']],
          relics: [
            ['Choral Commandment, west', 'West of the lift shaft. Needs the White Key.'],
            ['Choral Commandment, east', 'Act 3. East of the lift, in the upper section. Needs Silk Soar.'],
          ],
          keys: [["Surgeon's Key", 'On a body at the top right. Needs Clawline.']],
        },
      },
      {
        id: 'memorium',
        name: 'Memorium',
        hue: 165,
        tint: 0.045,
        items: {
          fleas: [['Huge flea', 'Caged in the rafters at the north end. Free it, then defeat it.']],
          spools: [['West room', 'Platforming challenge through the thorns. Needs Faydown Cloak.']],
          tools: [['Voltvessels', 'Among the electric enemies near the huge flea.']],
          lockets: [['Flower challenge', 'Past the shooting flowers on the third floor.']],
        },
      },
      {
        id: 'the-cradle',
        name: 'The Cradle',
        hue: 345,
        tint: 0.04,
        items: {
          silkHearts: [['Lace', 'Defeat Lace in your second fight.']],
          skills: [['Pale Nails', 'Act 3. On the climb to the surface village. Needs Silk Soar.']],
          mementos: [['Surface Memento', 'Act 3. Climb to the surface village and use the house. Needs Needolin.']],
        },
      },
    ],
  },
  {
    name: 'Sea of Sorrow',
    dlc: true,
    areas: [
      {
        id: 'pharloom-bay',
        name: 'Pharloom Bay',
        hue: 215,
        tint: 0.05,
        items: {
          tools: [
            ['Trextant', 'Buy from Squill for 350 Rosaries.'],
            ['Salt Satchel', 'Reward for the Retrieve Squib Jigs wish.'],
          ],
          lockets: [["Squill's shop", 'Buy from Squill for 320 Rosaries.']],
          keys: [['Simple Key', 'Buy from Squill for 660 Rosaries.']],
          mementos: [
            ['Bright Shells', "During the ending. Score 50 or more in Boatbug's fishing game."],
            ["Scourer's Flag", 'During the ending. From Brack, after saving Boatbug.'],
          ],
          quest: [
            ['Groll Egg 1', 'Large room above town, on the grass to the right.'],
            ['Groll Egg 2', 'Top of the climb, to the left.'],
            ['Groll Egg 3', 'Centre of the large room, on a lamppost platform.'],
            ['Groll Egg 4', 'Alcove at the top of the large room, near the path to Fleatopia.'],
            ['Groll Egg 5', 'Same alcove as egg 4.'],
            ['Groll Egg 6', 'Glide down from eggs 4 and 5, past the balloons.'],
            ['Squib Jig 1', 'Act 3. Secret area near Bilewater, above the bouncing lanterns. Needs Silk Soar.'],
          ],
        },
      },
      {
        id: 'twin-isles',
        name: 'Twin Isles',
        hue: 175,
        tint: 0.045,
        items: {
          quest: [['Squib Jig 2', 'Act 3. Use Silk Soar on the main path, then go left past the trap floor.']],
        },
      },
      {
        id: 'clambite-cove',
        name: 'Clambite Cove',
        hue: 60,
        tint: 0.045,
        items: {
          quest: [['Squib Jig 3', 'On the right side of the beach, guarded by two enemies.']],
        },
      },
      {
        id: 'sharpshoal-reef',
        name: 'Sharpshoal Reef',
        hue: 235,
        tint: 0.05,
        items: {
          keys: [['Brig Key', 'Right end of the reef. Only appears late, after Hatchery Rock.']],
          quest: [['Squib Jig 4', 'Right of the boat, down into the freezing water, then left past the Saltspores.']],
        },
      },
      {
        id: 'reelers-raft',
        name: "Reelers' Raft",
        hue: 80,
        tint: 0.03,
        items: {
          quest: [['Lightning Bulb', 'Clear the enemy gauntlet, for the Bugs Adrift wish.']],
        },
      },
      {
        id: 'scourers-fort',
        name: "Scourer's Fort",
        hue: 20,
        tint: 0.05,
        items: {
          crests: [['Seafarer', 'From the left bench, go up past Meego and then right.']],
          tools: [['Saltpillo', 'One floor above the map room. Clear the gauntlet, drop down right and defeat the Pinchclaw.']],
          lockets: [['Submarine', 'Inside the submarine at the bottom right.']],
          relics: [['Bone Scroll', 'Top of the large bottom room, past the Cannoneer.']],
        },
      },
      {
        id: 'saltbreak-manor',
        name: 'Saltbreak Manor',
        hue: 320,
        tint: 0.035,
        items: {
          tools: [['Linecaster', "From Scratch, when you accept the Reeler's Rite wish."]],
          lockets: [["Reeler's Rite wish", 'From Scratch, for finishing the wish.']],
          relics: [['Choral Commandment', 'Behind a breakable wall, high in the dark corner below Scratch.']],
          keys: [['Bedchamber Key', 'From Scratch, after delivering 36 different fish.']],
          mementos: [["Reeler's Memento", 'Catch every fish.']],
        },
      },
      {
        id: 'the-pillars',
        name: 'The Pillars',
        hue: 260,
        tint: 0.035,
        items: {
          quest: [['Groll Plume', 'Defeat Abersham the Insatiable in the second fight.']],
        },
      },
      {
        id: 'gamorga',
        name: 'Storm Cursed Gamorga',
        hue: 300,
        tint: 0.05,
        items: {
          keys: [["Researcher's Key", 'Behind the door opened by hitting three power sources.']],
        },
      },
      {
        id: 'drowned-depths',
        name: 'Drowned Depths',
        hue: 250,
        tint: 0.06,
        items: {
          tools: [['Deep Pearl', 'Defeat Plasmidia.']],
          relics: [['Psalm Cylinder', 'Fish it out at the east bench. Needs the Linecaster.']],
        },
      },
      {
        id: 'hatchery-rock',
        name: 'Hatchery Rock',
        hue: 35,
        tint: 0.04,
        items: {
          crests: [['Evolved Seafarer', 'Defeat Captain Blueblood in the second fight.']],
        },
      },
    ],
  },
];

const boxFor = (category, where) => (where.startsWith('Buy ') ? 'shops' : BOX_FOR[category]);

// "Mask Shard: Trap room", but plain "Simple Key", as that says what it is.
const displayName = (category, name, box) => {
  if (category === 'crests') return `${name} Crest`;

  const kind = KINDS[category];
  if (name.endsWith(' shop')) return kind;
  if (!kind || box === 'shops') return name;

  const lastWord = kind.toLowerCase().split(' ').at(-1);
  return name.toLowerCase().split(' ').includes(lastWord) ? name : `${kind}: ${name}`;
};

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const ITEMS = REGIONS.flatMap((region) =>
  region.areas.flatMap((area) =>
    Object.entries(area.items).flatMap(([category, rows]) =>
      rows.map(([name, where]) => ({
        id: `${area.id}/${category}/${slug(name)}`,
        name: displayName(category, name, boxFor(category, where)),
        where,
        category,
        box: boxFor(category, where),
        area,
        act3: where.startsWith('Act 3.'),
        dlc: Boolean(region.dlc),
      }))
    )
  )
);
