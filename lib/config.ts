import type { HomeAirport, Station } from "./types";

/** The only airport the app shows traffic for; the radar centres on it. */
export const HOME_AIRPORT: HomeAirport = {
  iata: "YOW",
  icao: "CYOW",
  name: "Ottawa",
  lat: 45.3225,
  lon: -75.6692,
  // Thresholds and TRUE headings from OurAirports. 04/22 is a short
  // general-aviation strip; airliners use 14/32 and 07/25.
  runways: [
    {
      lengthFt: 10000,
      ends: [
        { ident: "14", lat: 45.32703, lon: -75.68624, headingDeg: 126.3 },
        { ident: "32", lat: 45.31079, lon: -75.65492, headingDeg: 306.3 },
      ],
    },
    {
      lengthFt: 8000,
      ends: [
        { ident: "07", lat: 45.3133, lon: -75.671, headingDeg: 57.2 },
        { ident: "25", lat: 45.3252, lon: -75.6448, headingDeg: 237.2 },
      ],
    },
    {
      lengthFt: 3300,
      ends: [
        { ident: "04", lat: 45.32668, lon: -75.68902, headingDeg: 26 },
        { ident: "22", lat: 45.3343, lon: -75.6835, headingDeg: 206 },
      ],
    },
  ],
};

/** Radius of the airport panel's scope, km from the airport. */
export const AIRPORT_VIEW_KM = 12;

/**
 * The point distances are measured from: the airport itself. Override
 * per-deployment with HOME_LAT / HOME_LON.
 */
export const DEFAULT_STATION: Station = {
  lat: HOME_AIRPORT.lat,
  lon: HOME_AIRPORT.lon,
  label: `${HOME_AIRPORT.name} airport (${HOME_AIRPORT.iata})`,
  query: null,
};

/** Hosted feedback form (Google Form, emails Jesse on each response) linked from the footer. Keeps his email off the page. */
export const FEEDBACK_URL = "https://docs.google.com/forms/d/e/1FAIpQLSe-npNVrYdaUuQ3yYss7LBNGBLA12gc4OrGQXITG7Zj1Yq4ig/viewform";
