# FinGuard AI

FinGuard AI is a simulated banking application risk dashboard for hackathon demos. It helps an operations team notice unusual application behavior, see which synthetic service is affected, and review supporting evidence.

> **Demo only:** The app uses made-up data and local browser state. It does not connect to a real bank, payment system, or live application. It does not scan networks or run security tests. An anomaly is a signal for human review; it is not proof of a cyberattack. The thresholds shown here are illustrative and are not production banking rules.

## Project at a glance

- **Frontend:** React 18, Vite 6, and JavaScript
- **UI:** Tailwind CSS setup with responsive CSS styles
- **Charts:** Recharts
- **Icons:** Lucide React
- **Data:** Synthetic data held in local React state
- **Backend or database:** None. The timer and simulation run in the frontend.
- **Demo URL:** [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Requirements:** Node.js. No API keys, authentication, database, or paid services.

## Start the ready-made demo on Windows

1. Open the `finguard-ai` project folder in a terminal.
2. If this is a fresh clone, run `npm install`, then `npm run build` once. This creates the local `dist/` files used by the shortcut.
3. Double-click `start-demo.cmd`.
4. Leave the terminal window open. In your browser, visit **http://127.0.0.1:8000**.
5. To stop the demo, click the terminal window and press **Ctrl+C**.

After the build is ready, the shortcut serves the frontend without needing npm or an internet connection. Node.js must be installed and available as the `node` command.

## Install dependencies and run the development version

To edit the source code, open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Keep the terminal open while the app is running. To make a production build and preview it with Vite:

```bash
npm run build
npm run preview
```

The Windows shortcut `start-demo.cmd` serves the included `dist/` build on port 8000. The regular Vite development server uses its own default port unless you pass one, for example:

```bash
npm run dev -- --port 8000
```

## Demo walkthrough

1. Start on **Overview** to show overall health, active alerts, payment failures, service status, the live chart, and recent alerts.
2. Open **Demo Simulator** and choose **Simulate Risk Spike**. Payment API failures and latency rise over several timer ticks.
3. When the failure rate crosses the illustrative 10% threshold, one High severity alert appears. Open it to review the synthetic evidence, automated explanation, and suggested human review steps.
4. Acknowledge the alert if you want to show the review control.
5. Choose **Simulate Recovery**. Payment metrics return toward baseline and the alert becomes resolved while staying in the timeline.
6. Select **Reset Demo** to restore the healthy baseline, clear alerts, and restart chart history.

The simulation updates about every 1.6 seconds. Refreshing the page starts a new local simulation; data is not saved to a database.

## Dashboard sections

### Overview

Four KPI cards show overall application health, active risk alerts, Payment API failure rate, and services requiring review. The page also includes a 30-interval failure-rate chart, a service health table, and recent alerts. These views read from the shared simulation state.

### Services

Payment API, Login Service, Transaction Service, and Notification Service each show status, request volume, failure rate, and average latency. **View Details** opens recent synthetic metrics and related alerts.

### Alerts

Filter alerts by All, High, Medium, or Low severity. An alert’s detail panel shows the affected service, first observed time, what changed, the threshold, synthetic evidence, an **Automated explanation**, and suggested human review steps. The explanation is a template, not a confirmed diagnosis.

### Demo Simulator

- **Normal Traffic:** Keeps services near their healthy baselines with small bounded changes.
- **Simulate Risk Spike:** Raises Payment API failures and latency over several timer ticks. It creates one High severity alert when the 10% threshold is crossed, without creating duplicates on later ticks.
- **Simulate Recovery:** Gradually returns metrics to baseline and resolves the incident while preserving its alert timeline.

## Illustrative risk thresholds

| Status | Failure rate |
| --- | --- |
| Healthy | Below 3% |
| Warning | 3% to below 10% |
| High Risk | 10% or above |

Overall health reflects the worst current service status. These thresholds are for explaining the demo only.

## Project structure

```text
finguard-ai/
├── index.html          Browser entry page
├── package.json        Dependencies and npm commands
├── vite.config.js      Vite setup and production bundle splitting
├── tailwind.config.js  Tailwind CSS setup
├── postcss.config.js   CSS processing setup
├── start-demo.cmd      Windows shortcut for the ready-made demo
├── preview.mjs         Local server for dist/ on port 8000
├── dist/               Built frontend files
└── src/
    ├── main.jsx        Starts React in the browser page
    ├── App.jsx         Dashboard views, navigation, timer, and shared UI state
    ├── simulation.js   Baselines, synthetic metrics, thresholds, and alert data
    └── styles.css      Colors, layout, spacing, and responsive styles
```

## How the app works

- `simulation.js` is the rulebook and number generator for the pretend services.
- `App.jsx` stores the current numbers and shares them across the dashboard screens.
- A timer asks the simulation for new numbers about every 1.6 seconds.
- React redraws the page when numbers change. Recharts draws the chart, and Lucide React supplies icons.
- `preview.mjs` sends the already-built frontend files to your browser. It is not a banking backend and does not process banking data.

## Troubleshooting

- **The page does not open:** Make sure the `start-demo.cmd` terminal is still open, then visit `http://127.0.0.1:8000`.
- **Port 8000 is already in use:** Stop an older FinGuard terminal with Ctrl+C, then start `start-demo.cmd` again.
- **`node` is not recognized:** Install Node.js, open a new terminal, and try again.
- **`npm` is not recognized:** Install Node.js with npm, then open a new terminal. The ready-made Windows demo shortcut only needs Node.js.
- **The numbers look stale:** Refresh the browser page. Use **Reset Demo** to return the simulation to baseline.

## Dependencies

The packages are listed in `package.json`: React, React DOM, Vite, Recharts, Lucide React, Tailwind CSS, PostCSS, Autoprefixer, and the Vite React plugin. The demo needs no external images, fonts, APIs, credentials, or paid services.

