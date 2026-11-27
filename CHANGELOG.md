# MindGarden changelog

## v3.36.0 — Smart City: racing circuit, seafood, durian, palm oil, wau kites, weddings and fireworks
**🏁 Grand Prix circuit** (RM 15,000, City level, one per city)
- An oval track with red-and-white kerbs and a chequered start line.
- A grandstand full of fans, pit garages and a lit control tower.
- Four race cars lap the track all day.
- +400 visitors, +RM 1,500/day and 80 jobs.
- New mission: 🏁 **Race weekend**. Host the race at your circuit for a big tourism boost, or run a big-screen watch party in the park.

**🦐 Seafood restaurant** (RM 1,800, Town level, coast only)
- Stands on stilts at the water's edge, with a red roof and a deck over the sea.
- Glowing live-seafood tanks, red lanterns and outdoor tables with red chairs.
- +35 visitors, +RM 280/day and 16 jobs.

**🍈 Durian stall** (RM 400)
- A wooden stall with a green canopy, piles of durians and customers.
- In durian season (June–August and November–January, by your real calendar), the piles grow and income doubles.
- New mission: 🌳 **Durian season**, with a durian feast at your stalls or a pop-up durian market.

**🌴 Oil palm estate** (RM 1,500)
- Rows of oil palms, sometimes with a harvest lorry loaded with fruit bunches.
- +25 jobs, +RM 220/day.

**🪁 Wau kites**
- On sunny, cloudy and dry days, residents fly colourful wau kites over the parks.
- The kites have wide wings, a crescent tail and long ribbons, and sway in the wind.
- No kites in rain, haze or at night.

**💍 Wedding reception (kenduri)**
- A new mission. Choose a canopy at the community hall, or a canopy on the street with a road closure.
- On the street: a white-and-gold wedding canopy, a pelamin (bridal dais), round tables and guests in festive colours, behind barricades.
- Weddings close the quiet street outside a family's house, a hall, a park or a place of worship.

**🎆 Fireworks and the New Year countdown**
- Fireworks light up the night sky after the 🎆 **New Year countdown** mission, Merdeka Day, Malaysia Day and Chinese New Year.
- They also go off on the real 31 December and 1 January.
- The fireworks are colourful bursts that rise, spread and fade. They stop if it rains.
- The New Year countdown is a national celebration, with about 75% of residents joining in.

**Also**
- Watch mode now visits the circuit, seafood restaurants, the canyon swing and estates.
- New building goals: build a durian stall, build an oil palm estate.
- All names, missions and messages are in all 4 languages.

## v3.35.0 — Smart City: shape the land, and the canyon swing
**⛰️ Shape the land (free, like Sea)**
- New Hill ⛰️ and Mountain 🏔️ tools in the quick-tools row. Both are free.
- Tap empty land to raise a hill or a mountain. The 🚜 bulldozer flattens it again, also for free.
- You can build homes and other buildings on hills. Mountains stay natural, apart from scenic lookouts and the canyon swing.
- Shaped land is saved, survives a reload and stays in place when the city map grows.
- Hills and mountains have a new look:
  - Hills are grassy mounds with trees.
  - Mountains are terraced rock with green ledges and peaks. The more mountains you place side by side, the taller the range grows.
- This applies to the existing scenery around the map edges too.

**🪂 Canyon swing** (RM 6,000, unlocks at Town level, one per city)
- Build it on a mountain at a cliff edge: beside the sea, a river, a pond or lower land. A message explains the rule if the spot is wrong.
- The rock cliff has a concrete deck, a teal steel gantry, a shaded queue shelter with visitors and a safety fence.
- Two riders swing from the gantry out over the drop and back.
- +150 visitors, +RM 500/day and a happiness boost.

## v3.34.3 — Smart City: gentler rain rhythm; fishing jetties never sit over land
**🌧️ Rain once every 2–3 days, at different times of day**
- It rained too often: about 2 days in 3 during the monsoon months. Rain now follows a steady rhythm:
  - Monsoon months (November to January): one rainy day every 2–3 days (about 38% of days).
  - Inter-monsoon and the rest of the year: every 2–3 days.
  - Dry mid-year months (June to September): every 3–4 days.
- Each rainy day has its own time: 🌧️ rain this morning, this afternoon, this evening or tonight. Thunderstorms (⛈️) come in the afternoon or evening, with lightning.
- Rain falls only during that part of the day/night cycle. The status bar says when, for example "Rain this evening".
- Dry days are sunny or cloudy, with some hazy days in the dry season or when pollution is high.

**🎣 Fishing jetty fix**
- Fixed: a jetty could stick its pier out over land.
  - A road bridge over the sea counted as "next to the sea".
  - A jetty whose neighbouring sea was later filled in had no water to face, so it pointed north by default.
- Now:
  - Jetties and beaches need real open sea beside them; a bridge doesn't count.
  - The pier always points toward the most open water.
  - If the coast is later reshaped so no sea remains, the jetty keeps a short deck on its own tile, with no pier over land and no boats.
  - Fishing boats only appear on open sea.

## v3.34.2 — Smart City fix: ships sailed through each other
- Fixed: cargo ships could sail straight through cruise ships. All ships followed the same centre line of a sea route, and each cruise ship shared its seaport's dock with the cargo ship.
- New sea traffic rules:
  - **Keep to your side:** ships keep to the right-hand side of the channel, so ships going opposite ways pass side by side.
  - **Safe distance:** a ship following another in the same lane slows and waits. The gap depends on ship size; the cruise ship is the longest.
  - **Gentle turns:** ships turn smoothly at corners instead of snapping round.
- **Separate cruise berth:** cruise ships now berth on their own spot at least 2 tiles from any other dock. Their way out to sea keeps clear of other docks, so they never block or clip a cargo ship coming or going.
- **Tested:** 10 minutes of simulated sea traffic in three harbour layouts, including a crowded one with ports side by side. Ships overlapped 1,440 times before the fix and 0 times after, and every ship kept moving, none stuck.

## v3.34.1 — Fix: Sentence Detective answers pushed the page sideways on phones
- Fixed: in harder Sentence Detective puzzles, long answer words such as "straightforward" made the row of 4 answers wider than a phone screen. The last answer was cut off and the game card slid sideways when touched. On a 360-pixel phone the row was 191 pixels too wide.
- The answers are now a 2 × 2 grid. Very long words wrap inside their button, and each button is bigger and easier to tap.
- Every game was checked in all 4 languages and all 4 difficulty modes, plus all 50 Sentence Detective puzzles in each mode, on a narrow 360-pixel screen. Nothing overflows sideways any more.

## v3.34.0 — Smart City: beaches, fishing jetties, cruise ships and the Theme park
**Tidier build list**
- Road bridge, river, water pond, park and wetland now appear only in the quick-tools row at the top. They are no longer repeated in the building list below.
- River now has its own icon (🏞️) instead of sharing 🌊 with Sea.

**🏖️ Beach** (RM 900, coast only)
- Sand, coloured umbrellas, towels, sunbathers and coconut palms.
- +25 visitors, +RM 60/day and a little extra happiness.

**🎣 Fishing jetty** (RM 1,200, coast only)
- A wooden jetty reaching out to sea, a fish-market hut, fish crates and anglers with rods.
- Two fishing boats move about offshore.
- +12 jobs, +RM 150/day.
- Beaches and jetties must touch the sea. A clear message explains this if you try to build one inland.

**🛳️ Cruise ships**
- Every seaport (up to 2) now gets a white cruise ship with lit decks, a red funnel and orange lifeboats.
- It sails in and out along the real sea route.
- Cruise passengers add +60 visitors per seaport.

**🎢 Theme park** (unlocks at City level)
- Upgrade a Fun fair for RM 10,200, or build one new for RM 12,000.
- Has a fairy-tale castle, a turning Ferris wheel with coloured cabins and a roller coaster train running round its track.
- Lights glow at night.
- +260 visitors, +RM 900/day, +60 jobs. It uses some power.

**Also**
- New building goals: build a beach, build a fishing jetty.
- Watch mode now also visits beaches, jetties, data centres and car factories.

## v3.33.0 — Smart City: Malaysian weather, data centres and the car industry
**🌦️ Weather**
- The city now has its own daily weather. Before, it only rained during flood or landslide missions.
  - ☀️ Sunny, ⛅ cloudy, ⛈️ afternoon thunderstorm, 🌧️ monsoon rain and 🌫️ hazy days.
- The chances follow your real calendar month:
  - November to January: the north-east monsoon, with rain or storms on about half of all days.
  - March, April and October: afternoon thunderstorms.
  - June to September: drier, with some haze.
- Thunderstorms build up in the afternoon, with flashes of lightning. Monsoon rain falls steadily, with short breaks.
- Overcast days bring extra clouds: white on cloudy days, grey when it rains. About half the pedestrians open umbrellas.
- Today's weather shows in the status bar, and each new day starts with a weather notice. All text is in all 4 languages.
- Heavy pollution, or 3 or more data centres without green cooling, makes hazy days more likely. Hot sunny days add 10% to data-centre cooling demand.

**🖥️ Data centre** (RM 9,000, unlocks at City level)
- Earns up to RM 1,400 a day and creates 45 jobs.
- Uses a lot of power and water: 62 power units and 34 water units each. With weak power or water, its income drops, down to about a third.
- Adds pollution and sends up cooling steam. It is a new planning puzzle: build a substation, a water plant or solar nearby.

**🏛️ Mayor's Office: Data centre rules** (appear once you have a data centre)

| Rule | Cost per data centre per day | Effect |
|---|---|---|
| Green cooling | RM 300 | Half the pollution, 40% less water, no steam |
| Solar-powered | RM 200 | 45% less power from the grid |
| Water recycling | RM 150 | 45% less water |

The panel shows how much power and water your data centres use and the daily cost of the rules.

**🏭 Car industry**

| Building | Price | Unlocks at | Jobs | Income | Notes |
|---|---|---|---|---|---|
| 🚘 Car factory | RM 4,200 | Town | 110 | +RM 520/day | Sawtooth roof, chimney smoke, new cars parked out front. Pollutes like a factory |
| 🔧 Car workshop | RM 500 | start | 14 | +RM 90/day | Car on a lift and a stack of tyres |
| 📦 Spare-parts warehouse | RM 1,400 | Town | 20 | +RM 170/day | Sends delivery trucks |

- 🚛 Car-carrier trucks loaded with new cars drive from car factories to workshops, malls, petrol stations, shops and the seaport.
- New building goal: build a car workshop.

## v3.32.1 — Fix: link previews in WhatsApp, LinkedIn and Facebook
- Fixed: shared MindGarden links could show only the bare web address, with no title, description or picture.
- Every page now gives its full address (`og:url`) and an absolute address for the preview picture. Sites that build link previews, such as WhatsApp, LinkedIn and Facebook, need full addresses.
- The home page, Smart City, Mahjong Garden, Chess, Xiangqi, Tower and Seed Rush each now show their own title and description when shared.
- Smart City's preview tags were incomplete. They now match the other pages.
- Game pages build 3.20.4. Only the preview tags changed; gameplay is untouched.

## v3.32.0 — Smart City: clouds, bigger pedestrians, close-ups in Watch mode
**Clouds**
- A few voxel clouds now drift slowly across the sky, with soft see-through shadows moving over the ground below.
- Bigger maps get more clouds (8 to 36), always scattered rather than covering the whole sky.
- On rainy days extra grey clouds roll in and the wind picks up. At night the cloud shadows fade.
- Clouds fade out as you zoom in, and are gone completely at close zoom, so they never hide what you are building.
- Clouds stop drifting while the game is paused, and they appear in postcards.

**Pedestrians**
- People are about 70% bigger, so they can be seen walking at normal zoom.
- More clothing colours.

**Watch mode**
- Every third stop is a close-up on someone walking along the street.

## v3.30.4 — Seed Rush: more responsive phone controls
- Swipe anywhere on the screen to turn, even below the maze, so your thumb does not cover the ladybird. Turns happen while your finger is still moving.
- Corner assist: a slightly late swipe still turns at the corner you just passed, and an early swipe waits for the next corner.
- Tapping a spot still sends the ladybird there. It now keeps running afterwards instead of stopping.
- On touch screens the robots are 12% slower, and they must come a little closer before they catch you.
- Seed Rush build 3.20.3.

## v3.30.3 — Seed Rush: tap or hold to move on phones
- Seed Rush is now easy to steer on a phone. Tap any spot on the maze and the ladybird walks there by itself along the shortest route, then stops. A pulsing red ring shows where it is heading.
- Keep your finger on the maze and the ladybird follows it as you move.
- Tapping a hedge picks the nearest path the ladybird can reach.
- The arrow keys and arrow buttons still work as before.
- Seed Rush build 3.20.2.

## v3.30.2 — Smart City: air-show smoke instead of the banner
- The tourism helicopter now trails 5 ribbons of coloured smoke (red, orange, yellow, green and blue), like an air show, instead of a plain banner.
- The smoke widens and fades to white as it drifts behind the helicopter.
- The "✈️ Visit Malaysia!" or "🧳 Cuti-cuti Malaysia!" sign now follows the helicopter itself.

## v3.30.1 — Smart City fix: aircraft clear tall buildings; no drawn flags
- Fixed: drones and helicopters could fly through high-rise buildings. They used to fly at a fixed height.
  - Each flight path now measures the real height of every building under and beside it, then flies above the tallest one.
  - This covers airport helicopters, drones and the Visit Malaysia banner helicopter.
  - Flight heights update automatically as the city grows.
- Removed all drawn flags, because a simplified flag can look like an incorrect national flag:
  - The banner is now plain white with a gold edge. The sign above it reads "✈️ Visit Malaysia!" or "🧳 Cuti-cuti Malaysia!".
  - Street decorations for Merdeka and Malaysia Day are now gold and blue festive pennants.
  - Flag emoji are replaced: 🎆 Merdeka Day, 🎊 Malaysia Day and 🎉 on the celebration card.

## v3.30.0 — Smart City: festival streets, Cuti-cuti Malaysia and the banner helicopter
**Closed streets now show the celebration**
- A street closed for a festival now has red-and-white barricades with "no entry" signs and traffic cones at both ends.
- Inside the barricades there are food stalls and a crowd of residents in festive colours:
  - Chinese New Year: red and gold stalls, a string of red lanterns and two lion dancers (red and yellow) that move up and down the street.
  - Hari Raya and the Malaysian open house: green and gold bazaar stalls with pelita lamps.
  - Deepavali: a large kolam on the road, oil lamps, and orange and pink stalls.
  - Merdeka and Malaysia Day: festive pennants along both sides and a parade float driving down the street.
  - Thaipusam: devotees in yellow carrying kavadi.
  - Wesak: a lit float procession. The Mid-Autumn festival gets coloured lanterns.
- Lanterns, lamps and stall lights glow at night. The street reopens the next day as before.

**New missions**
- 🧳 Cuti-cuti Malaysia weekend: holidaymakers from other states visit. Promoting food trails and homestays earns more for each food place and heritage building.
- 🚁 Visit Malaysia tourism expo: with the "Banner helicopter and expo booths" option, a yellow helicopter circles the city for the rest of the day towing a banner with a "Visit Malaysia!" sign. Income grows with your heritage buildings.
- Both missions are available from the first village, with no penalty for small towns.
- The banner sign is in all 4 languages.

## v3.29.1 — Smart City fix: the postcard can be copied
- Fixed: the 📷 postcard button opened the Windows share window and never copied the picture, so pasting into WhatsApp or Paint gave nothing.
- The button now opens a preview of the postcard with these buttons:
  - 📋 Copy puts the picture on the clipboard, ready to paste into WhatsApp, Paint or an email.
  - 💾 Save picture saves it to the Downloads folder.
  - 📤 Share appears only on devices that support sharing, such as phones.
  - Close.
- If a browser cannot copy pictures, the preview says so and suggests Save picture. All text is in all 4 languages.

## v3.29.0 — Smart City: Malaysian festivals at national scale, local food and heritage
**National celebrations now involve most of the city**
- Major festivals are celebrated by most Malaysians at open houses, in their neighbourhoods and at places of worship, so they now draw most of the city instead of a few hundred people:
  - Merdeka Day: about 90% of residents.
  - Malaysia Day, Hari Raya Aidilfitri and Chinese New Year: about 85%.
  - Deepavali and the Malaysian open house: about 80%.
  - Gawai and Kaamatan, and the Mid-Autumn lantern festival: about 70%.
  - Wesak Day: about 65%.
  - Thaipusam: about 60% of residents, but the highest share of visitors from other towns.
- Residents celebrate at home and in their own neighbourhood, so venues no longer cap how many residents take part. Parks, roads, food places, places of worship and heritage sites decide how many visitors the city can welcome.
- Rewards grow with the crowd, so national festivals are now a good source of income for small towns.
- Concerts, expos and other ticketed events keep the venue-based model. Gotong-royong stays at about 30%.
- The result line is in all 4 languages, for example: "(340 participants · 85% of residents celebrating · 30 visitors)".
- The mission card shows "National celebration" with residents celebrating, the share of residents, visitors expected and room for visitors.

**New celebrations**
- 🇲🇾 Malaysia Day (16 September), 🌾 Gawai and Kaamatan harvest festival, 🪷 Wesak Day and 🏮 Mid-Autumn lantern festival.
- 🍛 Malaysian food festival (nasi lemak, roti canai, char kuey teow, satay, teh tarik). It earns more for each food place in the city.
- 🏛️ Heritage walk. It earns more for each heritage building.
- Merdeka, CNY, Hari Raya, Deepavali and Thaipusam have new descriptions and options that reflect open-house culture. The stewarded option can close a street for the day for every major festival.

**Festive decorations**
- After a celebration is held, the city is decorated for the rest of that day:
  - Merdeka and Malaysia Day: Jalur Gemilang flags.
  - Chinese New Year: red lanterns.
  - Hari Raya and the open house: pelita lamps.
  - Deepavali: kolam patterns and oil lamps.
  - Mid-Autumn: coloured lanterns.
  - Wesak: yellow lanterns.
- Lanterns and lamps glow at night.

**New local food and heritage buildings** (in "🍜 Local food & heritage")

| Building | Price | Unlocks at | Visitors | Income |
|---|---|---|---|---|
| ☕ Kopitiam (heritage coffee shop) | RM 650 | start | +6 | +RM 110/day |
| 🍛 Mamak restaurant (24 hours) | RM 700 | start | +8 | +RM 130/day |
| 🏡 Kampung house homestay | RM 600 | start | +12 | +RM 80/day |
| 🏪 Heritage shophouses | RM 1,200 | Town | +30 | +RM 180/day |
| 🏺 Heritage museum | RM 2,600 | Town | +70 | +RM 260/day |
| 🥁 Cultural performance centre | RM 3,600 | City | +120 | +RM 420/day |

- Kopitiam: marble tables and a red signboard.
- Mamak: zinc awning, plastic stools and a "24 hours" sign that lights up at night.
- Kampung house: stilts, a coconut tree and wooden stairs.
- Heritage shophouses: a row of 3 pastel shophouses with a five-foot way and red lanterns.
- Heritage museum: a colonial building with columns and gold domes.
- Cultural performance centre: a curved-horn roof and an open-air stage with dancers.
- The kopitiam and mamak meet residents' need for shops. Heritage buildings also add happiness (up to +8) and bring more visitors to festivals.
- The food court is now called "Food court / hawker centre", because the mamak has its own building.
- New building goals for the kopitiam, mamak, kampung house, shophouses and museum.

## v3.28.1 — Smart City fix: clean mission list each day
- Fixed: a new day could show ✓ ticks on missions not yet played. Cause: pressing Undo after Next Day took the city back to the previous day while keeping the new day's mission records, so the same day number came round twice.
- Undo now works only within the current day ("Nothing to undo" after Next Day).
- Ticks show only for missions already handled today, and saves already affected repair themselves when loaded.
- The "Today:" line now matches the real number of missions (for example "8 missions · 3 city incidents · 2 building goals · 3 community events") instead of the old fixed "4 missions".

## v3.28.0 — Smart City: quicker building and a plot card instead of Inspect
**Quick tools**
- The quick row now has 8 large buttons with icons and prices: Road, Bulldozer, Sea (free), River, Water pond / reservoir, Park, Wetland reserve and Bridge. No more scrolling through the building list for water and parks.
- Labels follow the chosen language, and buttons not yet unlocked show the level they need.

**Tap a building to see what it is (Inspect removed)**
- Tapping any existing building, road or water tile, with any tool selected, opens a card on the map showing what it is, its location, road connection and what it does.
- The card offers:
  - ⬆️ Upgrade buttons with the price (House → Apartment block or Condominium, Apartment → Condominium, Shop → Shopping mall, Factory → Clean factory). Locked upgrades show the level they need.
  - 🗺️ Show coverage for police, fire, health, transport and community buildings.
  - 🚜 Remove with the refund amount (larger refunds ask to confirm).
- Your selected tool stays selected, so you can keep building straight after. Tapping an empty plot builds as before.
- Holding an upgrade tool (for example Shopping mall on a shop) still upgrades in one tap.
- The Inspect button is gone; resident speech bubbles hide while the card is open.

**Phone layout**
- The cash card on the map is narrower on phones so it no longer covers the map buttons.

## v3.27.0 — Smart City: smoother traffic and growing shops
**Traffic**
- Fixed: some cars and emergency vehicles looked like they were spinning on the spot. They had very short routes (1–2 road tiles) and turned around every half-second.
- Every vehicle now gets a route of at least 3 road tiles, pauses briefly at each end before turning back, and turns around at most once every 3 seconds.

**Shops grow with the city**
- Upgrade a shop yourself: choose Shopping mall and tap a shop. You pay only the difference (RM 1,850), just like upgrading houses to apartments.
- Shop owners expand on their own: from Regional city size, when residents want more shops, one busy shop with plenty of homes nearby becomes a mall each day (turn off with the same "Residents may upgrade" switch in City administration).
- Shophouses get taller as the city grows: 2 storeys in a village, 3 in a town, and 4 with a lit rooftop sign in a city.
- 🔎 Inspect now tells you how to upgrade houses, apartments, shops and factories, and how much it costs.

## v3.26.0 — Smart City: missions grow with your city
Missions are the main source of income for a small city, so they now follow the city's size:

| City level | Missions per day | Penalties | Rewards | New missions |
| --- | --- | --- | --- | --- |
| 🌱 Village (under 120 residents) | 8 | **None** | normal | — |
| 🏘️ Growing town (120+) | 8 | Small (half) | normal | 🧹 Gotong-royong day |
| 🏙️ Regional city (360+) | 10 | Full | +20% | 🎤 Big concert night, 🚨 Street protest (police can be dispatched) |
| 🌆 Metropolitan city (900+) | 12 | Heavier (×1.5) | +40% | 🌏 World Expo (big reward with a World Trade Centre or event hall) |

- In a village, deferring a mission or leaving missions unfinished costs nothing, so a small city can't run out of money from penalties.
- Unfinished missions at Next Day are capped at 4 for penalty purposes.
- Bigger cities get one to three tough missions a day. Concerts use the stadium or sports centre; the World Expo pays more when you have visitors, hotels and an airport.
- The Missions tab now explains the current rules under your city level.
- A day already in progress keeps its mission count; the new count starts from the next day.
- Fixed: the "All buildings are available" note ran into the level text, and the finished-day summary said "The next one is coming" when all missions were done. Deferred incidents no longer say "Skip this building mission".

## v3.25.0 — Smart City Phase 4: airports, bridges, coverage and money you can see
**Airports with real runways**
- A new airport now comes with a terminal, control tower and a 4-tile runway, laid out automatically in a straight line beside the terminal (it needs 4 empty tiles in a row).
- Planes land on the runway, roll to the terminal, turn around, take off and climb away, instead of flying into the building. A small plane is parked at the gate. Runway edge lights glow at night.
- Existing airports get a runway automatically when there is room; otherwise they keep the old flight path.
- Bulldozing any part of the runway removes the airport (with the usual partial refund).

**Bridges and rivers that bend**
- Bridges are drawn like roads: straight sections, corners, T-junctions and crossings, with railings only on the open sides.
- Rivers join their neighbouring river, pond, sea and wetland tiles, so curves and bends look continuous, with sandy banks.
- Roads can now cross rivers: building a road on a river tile makes a road bridge (RM 480). Bulldozing it gives the river back.

**Smoke and steam**
- Fixed: some nuclear plants and factories had no smoke when the city had many of them. Smoke now follows what's on screen, and both nuclear cooling towers release steam.

**Coverage maps for more services**
- Coverage now shows for the Police station, Fire station, Hospital, Clinic, Bus terminal, Subway station, Taxi stop, and community buildings (Community hall, Mosque/Surau, Temple, Church, Event hall).
- It also shows when you use 🔎 Inspect on one of these buildings.
- A legend on the map explains the colours: quick to reach, slow to reach, too far.

**Money always visible**
- A 💰 cash card on the map shows your cash, the expected daily balance (▲ profit or ▼ loss per day) and the price of the building you've selected. It turns orange when cash is low or the city is losing money.
- The daily balance uses exactly the same calculation as Next Day.
- Every build, bulldoze and refund shows a short "−RM" or "+RM" label above the plot.
- Cash is now the first number in the stats row.

All 7 Smart City regression tests and the earlier browser checks still pass.

## v3.24.0 — Smart City Phase 3: reasons to come back
**Simpler screen, map first**
- The map now comes first on phones, with Undo and Next Day right below it.
- Everything else sits in four tabs: 🛠️ Build · 🎯 Missions · 📊 Reports · 🏛️ Mayor. A dot on Missions shows when something needs you.
- On wide screens the map stays on the left while you use the tabs on the right. The stats row scrolls sideways on phones, and the compass moved to the bottom corner.

**City levels and landmarks**
- Four levels by population: Village → Growing town (120) → Regional city (360) → Metropolitan city (900). Each level unlocks new buildings, with a celebration that lists what's new.
- The Missions tab shows your level, a progress bar and the next unlocks. Locked buildings appear greyed out with the level they need.
- Three new one-of-a-kind landmarks, each with its own 3D model, extra visitors, happiness and daily income: 🕰️ Clock Tower (Growing town), 🗼 Sky Tower (Regional city) and 🌆 Twin Towers (Metropolitan city).
- **Existing cities keep every building unlocked.** Levels lock buildings only in new cities (after "Reset city"). Daily missions never ask for a locked building.

**Daily Mayor's report card**
- Each Next Day gives a grade from A to F based on happiness, safety, health, water, power, traffic and missions handled, with an encouraging note, your best area and the area that needs work.
- A "Help me fix it" button picks a building that helps. A good-mayor streak counts days in a row graded A or B.
- The Reports tab keeps your last 7 report cards; tap one to see it again.

**Scenario maps** (Missions tab)
- 🏝️ Island Town (20 days): grow to 480 residents, open a seaport, keep happiness at 65%.
- 🌊 River City (25 days, floods are common): 650 residents, safety and health at 70%, 2 wetland reserves.
- ⛈️ After the Storm (15 days): restore water and power to 80% and happiness to 65%.
- Earn 1–3 stars depending on how quickly you finish. Scenarios have their own saves, and "Return to my city" takes you back to your own city exactly as you left it.

**Postcards and city name**
- 📷 on the map saves a framed postcard with your city's name, day, population, level and latest grade, or opens the share sheet on phones.
- Name your city in the Mayor tab.

All 7 Smart City regression tests and the Phase 2 browser checks still pass.

## v3.23.0 — Smart City Phase 2: gameplay that matters
**Emergencies on the map**
- Fires, crime, vandalism, road accidents and dengue calls now appear on the map: flames and smoke for fires, flashing beacons for police calls, a red marker for medical calls.
- Tap the flashing spot (or the first mission button) to send a real crew: a 🚒 fire truck, 🚓 police car or 🚑 ambulance leaves the nearest connected station and drives there along your roads.
- Response time depends on where you built your stations. Arriving within 10 seconds earns +RM 150, and within 20 seconds +RM 70. Slow responses suggest building closer.
- The mission button shows the expected arrival time. With no station connected by road, it says so, and you can still hire outside help.
- Coverage view: choose the Police, Fire station, Hospital or Clinic tool to see which roads are reached quickly (green), slowly (yellow), and which homes are too far (red).

**A friendlier daily rhythm**
- 4 missions a day instead of 10 (2 incidents, 1 building goal, 1 community event), with a short 4-second pause instead of 15 seconds.
- **Next Day is never locked.** Unfinished missions add a little disruption and reset the streak, but the game never stops you.
- Older saves keep the first four missions of the current day.

**Residents have a voice**
- Speech bubbles above homes say what residents need: a clinic, a park, shops, a bus stop, police, a fire station, a road, water, power, jobs, or less traffic. Happy neighbourhoods say so too.
- Tap a bubble to pick the building that helps. The 💬 button turns bubbles on or off.

**Demand bars and a growing city**
- A "What residents want" bar shows demand for Homes, Shops and Jobs. Tap a bar to choose a matching building.
- Residents now upgrade their own homes for free: in happy, connected neighbourhoods with water, power, shops and jobs, houses become apartments and apartments become condominiums, behind the construction crane. Turn this on or off under City administration.

**Smaller changes**
- New, smaller traffic lights with red, amber and green lamps, and a slimmer IoT sensor.
- All 7 existing Smart City regression tests still pass. Your city save is unchanged.

## v3.22.0 — Smart City Phase 1: a city that looks alive
**Graphics**
- Sunlight and soft shadows: every building casts a shadow, and walls get gentle shading so the city looks solid.
- Day and night: an automatic cycle (about 6 minutes) with sunset colours. At night, windows, street lamps, headlights, shop fronts and aircraft lights glow. A new 🌓 button switches between automatic, always day and night (saved on the device).
- Weather: rain falls during flood and landslide missions; a haze tint appears during haze alerts or when pollution is high.
- New building models, each with variations so neighbours don't look identical:
  - Houses in three styles (gable roof, hip roof, double-storey terrace), with different wall and roof colours, gardens and parked cars.
  - Apartments: brick blocks with balconies, in three heights. Condominiums: glass towers on a podium with a rooftop pool, or twin towers.
  - Offices: glass towers with fins, a rooftop helipad, antenna or crown. Shops: shophouses with a five-foot way, awnings and signboards.
  - City Hall with columns, pediment, copper dome and flag. Community hall with porch. Factory with sawtooth roof and striped chimney.
  - Hotel with balconies, glowing sign and pool. Mall with glass atrium and rooftop car park. Hospital with red cross and rooftop helipad.
  - Police station with a parked patrol car. Fire station with garage doors, fire truck and hose tower. Warehouse with roller doors. Logistics hub with loading docks and trucks.
- Vehicles now face the way they drive, keep to the left lane, and each type has its own shape: cars, taxis with roof signs, police cars with light bars, ambulances with crosses, fire trucks with ladders, long buses, and lorries with coloured containers. Emergency lights flash.
- Aircraft: helicopters with spinning main and tail rotors, quad-rotor drones, and passenger planes that take off from and land at your airport.
- Ships: container ships stacked with containers, barges, and yachts with sails, all turning to follow their route, with a wake.
- Construction: a new building rises behind scaffolding with a turning tower crane (about 18 seconds).
- Chimney smoke now rises from the factory chimney and drifts with the wind.

**Performance**
- The city is now drawn in cached 16×16-tile blocks and only rebuilt where something changed, instead of rebuilding the whole scene 60 times a second. Much more detail now draws at about the same speed as the old, simpler scene in testing.

**Tidy-up**
- Smart City now follows the language chosen on the main menu, and changing it in Smart City updates the menu too.
- "← MindGarden" returns to the Big games list in the right language.
- Removed the old "v3.2.31" from the title; added the build number and social-sharing tags.
- Translated the remaining English-only labels on the dashboard (Pollution, Environment (ESG), Ports, routes).
- Your existing city save (`mindgarden_city3d_v2_single`) is unchanged and loads as before. All existing Smart City regression tests pass.

## v3.21.0 — Logic Squares diagonal rule
- **Challenge** and **Expert** now use the diagonal rule: both long diagonals (shaded purple) must also contain each number once, as well as every row, column and box.
- Challenge: 4×4 grid with diagonals and fewer starting numbers. Expert: 6×6 grid with diagonals (about 23 empty squares).
- Every puzzle still has exactly one solution, checked with the diagonal rule included. A diagonal repeat shows in red and does not count as a win.
- Relax and Gentle are unchanged.

## v3.20.1 — Seed Rush label and tidy-up
- Seed Rush: the 🌱 counter in the top bar now reads **Seeds left: 204** (Benih tinggal / 剩余种子 / 剩餘種子), so players know what it counts.
- Seed Rush is now cached by the offline service worker (`service-worker.js`, cache `mindgarden-v3.20.1-pwa`).
- README: removed the three outdated development screenshots; updated the game list to 15 games including Seed Rush and Sky Coordinator.
- `version.json` and the main page build set to 3.20.1 so the update banner only appears for real updates.

## v3.20.0 — Category menu, new Sentence Detective, Logic Squares fix
**Main menu**
- The home screen now shows four large category buttons: Words & Language, Memory & Attention, Numbers & Logic, and Big games. Tapping one opens that category's own game list. No sideways scrolling and no long page to scroll through.
- **Back** returns to the screen you came from (game → category → home). If a game was opened from a bookmark, Back goes to its category. A 🏠 button jumps straight home from anywhere.
- Today's three and the daily streak stay on the home screen, under the category buttons.
- On phones, Settings is shown as an icon so the top bar has room for the screen title.

**Sentence Detective (English and Malay), new content**
- Replaced the old 10 paragraphs (reused five times each) with **100 different passages per language**: 25 for each comfort level, from simple daily-life sentences (Relax) to linking words and cause and effect (Challenge) and precise vocabulary (Expert).
- Every passage has one blank and three hand-written wrong choices that fit the grammar but not the meaning. A wrong choice never appears in the passage itself, so the answer can no longer be guessed by spotting the word that isn't there.
- Each comfort level keeps its own ✓ completion marks.

**Logic Squares fix**
- Fixed: a correctly filled grid was sometimes not accepted, because some puzzles had more than one valid answer and only the stored one counted. Puzzles are now generated with exactly one solution, and any complete grid with no clashes counts as a win.

## v3.19.0 — New home menu and upgraded puzzle games
**Main page (`index.html`)**
- New app-style layout: a slim top bar with **Back** and **Settings**, a clean home menu, a separate game screen and a separate Settings screen. The games no longer sit underneath the whole menu.
- Home menu groups the games into four categories: Words & Language, Memory & Attention, Numbers & Logic, and Big games (full-screen pages). Quick-jump chips scroll to each category.
- **Today's three**: three puzzles chosen each day (one per category), with ticks, a progress bar and a daily streak.
- Each game tile shows how many puzzles you have solved.
- Hash links (`#play/0`–`#play/8`, `#settings`) make the phone's Back button work and allow bookmarking a game.
- Settings screen: large buttons for language, comfort level, **text size (Normal / Large / Extra large)**, your stats (puzzles solved, days played, streak), clear progress, install app, and About.
- Seed Rush is now linked from the menu (15 games in total). `?lang=` links are honoured on the main page.
- A gentle petal celebration when a puzzle is solved (turned off when the device asks for reduced motion).
- Install banner text is now translated into all four languages.

**Game upgrades**
- Word Trails: a line traces the path you've built, neighbouring tiles you can tap next are highlighted, answer slots fill as you go, and the answer is checked automatically when the last letter is placed.
- Memory Garden: card-flip animation, a move counter and your best score for each comfort level.
- Number Steps: wrong choices are marked and locked; after solving, the steps between the numbers are shown.
- Sharp Eyes: wrong choices are marked; after solving, the missing object returns, highlighted where it was.
- Sentence Detective / Word Hunt and Idiom Lab: wrong answers are marked red and locked, and the right answer turns green.
- Logic Squares: the selected square's row, column and box are highlighted, matching numbers are highlighted, clashes show in red, a "squares left" counter appears, and a number fades when all of it has been placed.
- Gem Garden: animated pops and falling gems, combo bonuses, a score progress bar, an automatic reshuffle when no moves remain, and a hint that highlights a real swap.
- Sky Coordinator: a new radar-style airfield with a sweeping beam, runway-coloured lanes, destination badges on each aircraft (colour, shape and letter), a warning glow for low unassigned aircraft, and pulsing runway buttons once a plane is selected.

**Compatibility**
- The existing `mindgarden-settings` progress format is unchanged. The new stats are stored separately in `mindgarden-ui`.
- The update checker and the offline/PWA support are kept.

## v3.18.0 — Seed Rush (new game, `seedrush.html`)
An original maze chase: collect every seed while robots patrol their own zones and chase in packs of 2–3 when you come near. There are 100+ handcrafted-by-seed levels with tunnels, mud, one-way gates, teleports, gates and night levels; power-ups (boots, freeze, shield, magnet); a hideout shed that appears, hides you for 8 seconds, then disappears and reappears elsewhere minutes later; 3-star scoring, a daily level and unlockable skins.

## v3.16.0 – v3.17.1 — Tower Escape rebuild
Smaller, clearer graphics; predictable patrol robots (max 2 per floor) that can chase you one floor down; a single speed; tap left or right of the gardener to dig, with buttons for movement; digging allowed on ladders.

## v3.13.0 – v3.15.1 — Mahjong Garden and chess rebuild
- Western Chess and Chinese Chess rebuilt with fully tested move rules and a stronger, steadier computer opponent.
- Mahjong Garden: one large board, 100 stacked levels that are always solvable, harder layouts, reliable hints, a progress bar instead of a level list, and the duplicate on-board Undo button removed.

## v3.12.0 — Public launch readiness
- Player-facing metadata and PWA name simplified to “MindGarden”; development build remains in `version.json`.
- Added local Open Graph / Twitter preview artwork and favicon.
- Added fully translated main-page introduction in four languages.
- Improved mobile language-selector sizing, homepage text contrast and readability.
- Gave Relax mode easier introductory English/Malay Sentence Detective paragraphs; other difficulties unchanged.
- Rewrote README for visitors, added three screenshot references and clear wellness notice.
- Retained all 14 games, standalone HTML pages, existing game progress keys and offline shell.

## v3.11.4 — Chess difficulty
Three amateur computer strengths (Novice / Intermediate / Advanced) for Western Chess and Xiangqi.

## v3.11.3 — Xiangqi rules
Corrected cannon check-detection rule and tested blocked/empty cannon attacks.

## v3.11.2 — Standalone chess switch
In-page switching between Western Chess and Xiangqi.

## v3.10.2 — Tower Escape Arcade-only
Preserved compact viewport and 36 levels; removed Puzzle mode.

## v3.8.0 — Mahjong strategy
Deeper layered Mahjong with harder early and middle-game choices.

## Earlier development
MindGarden developed from an original multilingual, no-ad word-and-memory game collection (v0.9 onward), adding Smart City, Mahjong Garden, Tower Escape and chess games over subsequent releases. Older release notes are archived in Git history.
