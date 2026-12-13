import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

const PATH = "/planes-over-ottawa";

export const metadata: Metadata = {
  title: "Why are planes flying over my house in Ottawa? | Flights Overhead",
  description:
    "The wind decides which runway Ottawa airport uses, and the runway decides which neighbourhoods planes fly over. Here's how it works, how low they get, and how to check the plane you just heard.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Why are planes flying over my house in Ottawa?",
    description:
      "The wind picks the runway at Ottawa airport, and the runway picks the flight path. Check the plane you just heard on the live map.",
    url: `${SITE_URL}${PATH}`,
    siteName: "Flights Overhead",
    type: "article",
  },
};

const NOISE_URL =
  "https://yow.ca/about-yow/environmental-social-and-governance-esg/noise-management-program";

/**
 * One row per runway end that airliners use at YOW. Headings match
 * lib/config.ts; "from" and "toward" are the compass sides of the airport.
 */
const RUNWAYS = [
  { ident: "25", heading: 237, arrivalsFrom: "northeast", departuresToward: "southwest" },
  { ident: "07", heading: 57, arrivalsFrom: "southwest", departuresToward: "northeast" },
  { ident: "32", heading: 306, arrivalsFrom: "southeast", departuresToward: "northwest" },
  { ident: "14", heading: 126, arrivalsFrom: "northwest", departuresToward: "southeast" },
];

const linkClass =
  "text-accent-ink underline underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-accent-ink";

function MapButton() {
  return (
    <Link
      href="/?utm_source=site&utm_medium=guide&utm_campaign=planes-over-ottawa"
      className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-semibold text-on-accent transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
    >
      Open the live map
    </Link>
  );
}

export default function PlanesOverOttawa() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 text-[length:var(--type-1)] leading-relaxed text-ink-dim sm:py-16">
      <p className="mb-6 text-[length:var(--type-0)]">
        <Link href="/" className={linkClass}>Flights Overhead</Link>
      </p>

      <h1 className="type-heading mb-4 text-[length:var(--type-5)] leading-tight text-ink">
        Why are planes flying over my house?
      </h1>
      <p className="mb-6 text-[length:var(--type-2)] text-ink">
        If you live in Ottawa, the plane you just heard is most likely landing at or leaving
        Ottawa airport (YOW). Which part of the city it flies over depends mostly on the wind.
      </p>
      <MapButton />

      <h2 className="type-heading mt-12 mb-3 text-[length:var(--type-3)] text-ink">The wind picks the runway</h2>
      <p className="mb-4">
        Planes take off and land into the wind. It gives them more lift at a lower ground
        speed, so they need less runway. When the wind changes direction, the airport switches
        runways, and the whole stream of arrivals and departures moves to a different side of
        the city. That&apos;s why you can go weeks without noticing planes and then hear them all day.
      </p>
      <p className="mb-4">
        YOW has two runways that airliners use: 07/25 (2,438 m) and 14/32 (3,048 m). A third,
        04/22, is short and used by small planes. A runway&apos;s number is its compass heading
        with the last zero dropped, so runway 25 points to about 250 degrees on a
        compass, toward the southwest.
      </p>
      <p>
        Ottawa&apos;s winds mostly come from the west, so NAV CANADA usually assigns runway 07/25.
        Pilots of heavy planes can ask for the longer 14/32, especially on hot days.{" "}
        <a href={NOISE_URL} className={linkClass}>(YOW)</a>
      </p>

      <h2 className="type-heading mt-12 mb-3 text-[length:var(--type-3)] text-ink">Where each runway sends planes</h2>
      <p className="mb-4">
        Near the airport, planes fly straight along the runway line. Arrivals line up about
        14 km out, and departures usually hold the runway heading for several kilometres
        before turning toward where they&apos;re going.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[length:var(--type-small)]">
          <thead>
            <tr className="border-b border-line-strong text-ink">
              <th scope="col" className="py-2 pr-4 font-semibold">Runway in use</th>
              <th scope="col" className="py-2 pr-4 font-semibold">Arrivals come in from the</th>
              <th scope="col" className="py-2 font-semibold">Departures climb out to the</th>
            </tr>
          </thead>
          <tbody>
            {RUNWAYS.map((r) => (
              <tr key={r.ident} className="border-b border-line">
                <th scope="row" className="py-2 pr-4 font-semibold text-ink">
                  {r.ident} <span className="font-normal text-ink-faint">({r.heading}°)</span>
                </th>
                <td className="py-2 pr-4">{r.arrivalsFrom}</td>
                <td className="py-2">{r.departuresToward}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4">
        The live map works out which runway is probably in use from the current wind and the
        planes on approach, and says it in plain words, like &ldquo;in from the WSW&rdquo;.
      </p>

      <h2 className="type-heading mt-12 mb-3 text-[length:var(--type-3)] text-ink">How low do they get?</h2>
      <p>
        Arriving airliners come down a slope of about 3 degrees. That puts them roughly 500 m
        (1,700 ft) up when they&apos;re 10 km from the runway, and about 260 m (850 ft) at 5 km.
        If a plane looks low and slow with its wheels down, you&apos;re probably under the
        approach for whichever runway is in use today.
      </p>

      <h2 className="type-heading mt-12 mb-3 text-[length:var(--type-3)] text-ink">Planes that aren&apos;t going to Ottawa</h2>
      <p>
        Not every plane is landing here. Some are passing high over the city on their way
        between other airports, often 10 km up, where they look tiny and sound like a distant
        rumble. Others are small planes, helicopters or RCAF aircraft. Tap any of them on the
        map to see what it is.
      </p>

      <h2 className="type-heading mt-12 mb-3 text-[length:var(--type-3)] text-ink">Planes late at night</h2>
      <p>
        YOW has no curfew. Most flights run from about 5 a.m. departures to 1 a.m. arrivals.
        From May to September, some charter and technical-stop jet departures from runway 32
        aren&apos;t allowed between 11 p.m. and 7 a.m.{" "}
        <a href={NOISE_URL} className={linkClass}>(YOW)</a>
      </p>

      <h2 className="type-heading mt-12 mb-3 text-[length:var(--type-3)] text-ink">If the noise is a problem</h2>
      <p>
        The airport runs a noise management program and takes complaints through{" "}
        <a href={NOISE_URL} className={linkClass}>its noise page</a>, or by phone at 613-248-2023
        (weekdays, 8 a.m. to 3 p.m.). Flight paths are designed by NAV CANADA under Transport
        Canada rules.
      </p>

      <div className="mt-12 border-t border-line pt-8">
        <p className="mb-4 text-ink">Next time one goes over, check what it is.</p>
        <MapButton />
      </div>

      <footer className="mt-16 border-t border-line pt-4 text-[length:var(--type-0)]">
        <p>
          Sources:{" "}
          <a href={NOISE_URL} className={linkClass}>YOW noise management program</a>
          {" "}(runways, curfew, complaints). Runway headings from the airport layout used by the map.
        </p>
        <p className="mt-2">
          A free project by{" "}
          <a href="https://studiolittle.ca" className={linkClass}>Studio Little</a>. Flight data by{" "}
          <a href="https://adsb.lol" className={linkClass}>adsb.lol</a>.
        </p>
      </footer>
    </main>
  );
}
