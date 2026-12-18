# IoT-Based Home Energy Monitoring System

A web dashboard for an ESP32-based home energy monitoring simulation developed using Wokwi and Blynk Cloud.

**Live dashboard:** https://home-energy-monitor.rifecroft4.chatgpt.site

## Features

- Voltage, current, calculated power, temperature, humidity and ambient light.
- Read-only live monitoring and five-second refresh interval.
- Electrical trend charts and CSV export for the current browser session.
- Overload detection at a simulated current limit of 5 A, with relay, buzzer and LED status.
- Demo mode for presenting the overload logic independently of the Wokwi simulation.

## Architecture

ESP32 (Wokwi simulation) → Blynk Cloud → server-side API → web dashboard.

The Blynk device token is stored as a server-side environment variable, not included in client code. No actual mains voltage is measured or switched. The power display assumes unity power factor. Buzzer and LED states are inferred from the overload logic.

| Virtual pin | Parameter | Unit |
|---|---|---|
| V0 | Voltage | V |
| V1 | Current | A |
| V2 | Power | W |
| V3 | Temperature | °C |
| V4 | Humidity | % |
| V5 | Ambient light | lx |
| V6 | Overload status | 0/1 |
| V7 | Relay status | 0/1 |

## Local setup

Requires Node.js 22.13 or newer.

1. Run `npm install`.
2. Copy `.env.example` to `.env.local`.
3. For Live mode, set `BLYNK_TOKEN` in that private local file to your device token. Never commit that file or share its contents.
4. Run `npm run dev` and open http://localhost:3000.
5. Start the Wokwi simulation. Use Demo mode without a token.

To build and run production locally: `npm run build` followed by `npm start`.

This GitHub export uses the same dashboard interface and adapts its server endpoint to a standard Next.js API route. The public hosted version remains available at the link above. GitHub Pages cannot run a server-side API or store a private runtime token; use the hosted dashboard or a Node-compatible hosting provider for live data.

## Wokwi project

The dashboard is the source provided here. Add your own final Wokwi `sketch.ino`, `diagram.json`, and `libraries.txt` to a separate folder if you want to document the complete embedded system. Remove any authentication tokens from your sketch before uploading.
