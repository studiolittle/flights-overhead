# Release notes

What's new on [Flights Overhead](https://flights-overhead.vercel.app), newest first.

## v0.9.0 · October 13, 2026

### The radar is the page

- The radar now leads the page, and everything else follows it.
- Each plane is drawn as a top-down outline of its kind: light single,
  twin turboprop, four-prop, rear-engine jet, narrowbody, widebody or
  four-engine jet, sized against the others.
- Every runway end has a dotted centreline out to the edge of the radar,
  coloured for arrivals or departures when that end is in use.
- Departures are amber outlines, so they stand apart from arrivals without
  relying on colour alone.
- Labels on the radar stay out of each other's way and away from the
  runway numbers, and turn away from the edge.
- A tap picks the nearest plane, so small targets are easier to hit.

### Honest status

- The status dot and the sweep follow the real state of the flight feed,
  and show how old the latest data is.
- If the feed goes down, a banner says what's wrong, but only after a
  second failed update, so a single hiccup doesn't raise an alarm.
- When the sky is quiet, the radar says so instead of looking broken.

### On phones

- A plane you tap opens in a sheet along the bottom of the screen, with the
  radar still in view above it.

### Easier for everyone

- Screen readers hear each plane's full name and whether it's selected,
  and Learning Centre topics are proper headings.
- A skip link jumps straight to the content, and a live list announces
  the flights on the radar.
- Buttons and other touch targets are at least 44 pixels.
- The Learning Centre has a flight picker.

### Also

- The light theme and its toggle are gone. The site is dark only.
- The footer is now just studiolittle.ca and the adsb.lol credit.

## v0.8.0 · September 14, 2026

### A sky behind the radar

- At night a field of stars sits behind the dashboard. By day it's a warm,
  sunlit background.
- The site switches between day and night by Ottawa time: light from 7 a.m.
  to 7 p.m., dark otherwise. The toggle is bigger and easier to hit.
- A themed loading screen shows while the dashboard starts up.

### Two tabs

- The dashboard and the Learning Centre now sit on their own tabs.

### Who else is watching

- A small counter shows how many people have the radar open right now.

### Simpler airport details

- **Airport Conditions** is now **Airport details**: the runway in use,
  the likely landing and departure runways, and the weather.
- The Ottawa local time moves up beside the radar.

### Overhead alerts are gone

- The "Overhead now" alert and its highlight have been removed.

### Also

- Bigger, clearer type across the dashboard.
- Faint text is easier to read, every section has a proper heading, and the
  page no longer scrolls sideways on narrow phones.
- The footer credit is simpler: "Flight data by adsb.lol".

## v0.7.1 · September 13, 2026

- If the weather report times out, Airport Conditions now says so in plain
  words instead of showing a technical error message.
- Two aircraft fun facts (the DHC-2 Beaver and the Cessna Caravan) no
  longer make claims we couldn't back up.

## v0.7.0 · September 11, 2026

### A radar that detects

- New aircraft now appear the way they would on a real radar: only when the
  sweep passes over them, with a ring that ripples out once to show a new
  detection.
- Planes already on the radar when you open the page show straight away,
  and a plane that briefly drops out of the data stays on screen.
- With reduced motion switched on, there's no sweep, so new planes simply
  appear.

## v0.6.2 · September 11, 2026

- A faint gold beam now sweeps slowly around the radar, so you can tell it's
  searching. It stays behind the planes, so they're still easy to tap, and
  it's switched off if your device is set to reduce motion.

## v0.6.1 · September 11, 2026

- The radar always shows 50 km around YOW, the whole approach. The 25/50 km
  zoom buttons are gone.

## v0.6.0 · September 11, 2026

### Every section has a name

- The page is now clearly labelled sections: **YOW Radar**, **Airport
  Conditions**, **Now Arriving**, **Now Departing**, **Fun Facts** and the
  **Learning Centre**.
- On desktop: the radar, airport conditions and Learning Centre on the left;
  Now Arriving, Now Departing and Fun Facts on the right.
- On phones: the radar first, then Fun Facts, Airport Conditions, Now
  Arriving, Now Departing and the Learning Centre.

### Fun Facts, front and centre

- The new **Fun Facts** section always shows something: the nearest flight's
  fun facts, or the full story of any plane you tap on the radar, with its
  photo and route. Close it with ✕ to go back to the nearest flight.

### Simpler arrivals and departures

- **Now Arriving** and **Now Departing** are small, text-only cards that
  always show the flights nearest the airport, whatever you tap.
- The YOW Traffic list is gone; tap a plane on the radar instead.

## v0.5.0 · September 11, 2026

### Faster updates

- Flights now refresh every 10 seconds instead of every 40, so turns,
  climbs and descents show up sooner and new arrivals appear quicker.
- Refreshing pauses while the tab is in the background and catches up the
  moment you come back.
- Every visitor shares the same few-seconds-old snapshot, so the site stays
  light on the free flight-data feed however many people are watching.

### Helicopters

- Helicopters on the radar now look like helicopters, with a spinning main
  rotor, instead of planes. Think Ornge air ambulances heading for the
  hospital helipad.

### Also

- The browser tab icon is now an airplane.
- "It's 5 o'clock somewhere" is gone from the local time.

## v0.4.0 · September 11, 2026

### A tidier airport panel

- The wind, weather, local time and the raw weather report (METAR) move up
  into one compact list under the radar, right beside the runways in use.
- Everything in it is small and left-aligned, with a label for each row.
- The big wind and weather block at the bottom of the panel is gone.
- The radar's colour key and the "Tap any plane" hint are left-aligned too.

## v0.3.0 · September 11, 2026

### Tap a plane, see its story

- Tap any plane on the radar to see its flight: the airline, the aircraft,
  a photo, where it's coming from or going, and its fun facts.
- On phones the card opens right under the radar. On desktop it takes over
  the Now Arriving or Now Departing card beside the radar, marked
  **Selected**.
- **Clear**, or tapping the plane again, goes back to the flights nearest
  the airport.
- Each flight shows up once, never twice, on both phones and desktop.
- Planes on the radar are easier to hit with a finger.

### The airport comes first

- The YOW Airport panel now leads the page: the radar, the runways in use in
  one line ("Landing RWY 32, in from the SE"), the local time, then the wind
  and the latest weather report.
- **Radar zoom:** switch between 25 km and 50 km. Your choice is remembered.
  Runways are drawn larger than life so they stay readable when zoomed out.
- The dashed approach and climb-out lines are gone from the radar.
- Now Arriving and Now Departing are compact cards in the right-hand column.
  Fun facts lead each card; altitude, speed and distance shrink to one line.
- The Learning Centre sits under the airport. Its text stays put, but the
  tags on flight terms show the flight on the board right now, highlighted
  in gold.
- On phones the welcome note moves to the bottom, so the radar is the first
  thing you see.
- **Removed:** the home postal code and range settings. Distances are now
  measured from YOW, and flights are tracked out to 50 km.

### Also

- Dark mode is now the default. The light theme is still one tap away.
- Added Google Analytics to count visitors.

## v0.2.0 · September 10, 2026

### Learn as you watch

- **Learning Centre:** a plain-language guide to everything on the board,
  from flight numbers and callsigns to runways, wind and weather codes.
- Every field on the flight card has a short explainer and a "Learn more".
- Aircraft fun facts are refreshed from the spreadsheet: 92 aircraft types.
  Fun facts are always shown, never hidden behind a tap.

### Built around YOW

- Arrivals and departures lead the page, one flight each.
- The radar and airport panel centre on Ottawa airport, and the board shows
  only YOW arrivals and departures.
- By default the app watches YOW with a 50 km range.

### Look and feel

- A fresh design with light and dark themes and a theme switch.
- The flight card fades smoothly from one flight to the next.
- A welcome note from Jesse, a beer-stein icon, a local-time clock and a
  reminder that it's 5 o'clock somewhere.
- Status details moved to the footer; desktop notifications removed.

## v0.1.0 · September 9, 2026

- **First release:** a live board of the aircraft passing overhead, with
  what each plane is and where it came from.
- Switched live flight data to the adsb.lol community feed so the site works
  once deployed, refreshing every 40 seconds.
