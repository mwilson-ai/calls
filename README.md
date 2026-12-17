# Direct care minutes

A small calculator for turning a day's care time into Calls.

**Open it:** https://mwilson-ai.github.io/calls/

## What it does

- **Direct Care (PC001)** and **Indirect Care (PC002):** add a row for each period, as start and end times or as a number of minutes.
- **Fee For Service:** time taken off the total, as minutes or as start and end times.
- **Summary:** direct care plus indirect care, minus fee for service.
- **Calls:** the total minutes divided by 15. Left-over minutes of 1 to 7 round down; 8 or more round up.

Marina, the mascot at the top of the page, shows a different encouraging line each day.

## Put it on your phone

Open the link, then:

- **iPhone or iPad (Safari):** Share, then **Add to Home Screen**.
- **Android (Chrome):** the menu, then **Add to Home screen** or **Install app**.

After the first visit it also works without a connection.

## Privacy

Everything you type stays in your own browser on your own device. Nothing is sent anywhere, and there are no accounts or tracking. Entries are kept for the current day and the tool opens blank on a new day.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole tool: layout, styles and calculation. |
| `affirmations.js` | The daily lines Marina shows. Keep at least 366 so a year has no repeats. |
| `iud-mascot-small.png` | Marina. |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Home-screen name and icon. |
| `sw.js` | Offline support. |

To change the tool, edit the files and push to the `main` branch. The site updates within a few minutes.
