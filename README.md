# Direct care minutes

A small calculator for turning a day's care time into Calls.

**Open it:** https://mwilson-ai.github.io/calls/

## What it does

The day is tallied as two separate results, one per billing code.

- **PC001:** Direct Care minutes minus Fee For Service minutes.
- **PC002:** Indirect Care minutes.
- **Calls:** each result is divided by 15. Left-over minutes of 1 to 7 round down; 8 or more round up.

Every row can be entered as start and end times or as a number of minutes.

On a phone, times are typed as digits (830 for 8:30, 230 or 1430 for 2:30 PM) with an AM/PM button to correct the guess. Turn on **Time picker** at the top to use the phone's scrolling time picker instead.

Marina, the mascot at the top of the page, shows a different encouraging line each day.

## Put it on your phone

Open the link, then:

- **iPhone or iPad (Safari):** Share, then **Add to Home Screen**.
- **Android (Chrome):** the menu, then **Add to Home screen** or **Install app**.

After the first visit it also works without a connection.

## Privacy

Everything you type stays in your own browser on your own device. Nothing is sent anywhere, and there are no accounts or tracking. Entries are not saved: the tool opens blank every time, and closing or refreshing the page clears them.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole tool: layout, styles and calculation. |
| `affirmations.js` | The daily lines Marina shows. Keep at least 366 so a year has no repeats. |
| `iud-mascot-small.png` | Marina. |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Home-screen name and icon. |
| `sw.js` | Offline support. |

To change the tool, edit the files and push to the `main` branch. The site updates within a few minutes.
