# Orbital — Interactive Solar System Explorer

Explore eight planets, compare their physical properties, bookmark favorites and take a five-question quiz. Illustrations are artistic approximations, not photographs. Explorer images are individually framed. The comparison view shows relative equatorial diameters.

## Run

Use Node.js 22 or newer. Run `npm install`, then `npm run dev`. For production, run `npm run build` and serve `dist/`. The build generates the planet and star images locally without external services. Vercel can use the Vite preset.

## Stack

React, TypeScript, Vite, Lucide React, Space Grotesk, Node.js, Sharp and SVG. The image generator uses orthographic ray casting, seeded noise, diffuse lighting and ring shadows. Bookmarks stay in your browser.

## Data

[NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) and [NASA Solar System](https://science.nasa.gov/solar-system/planets/). Distances are approximate averages, measured in millions of kilometers. Rotation durations are unsigned. Orbital periods are measured in Earth days.

Created by Abhishek Bhardwaj.
