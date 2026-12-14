# Boleh Survive? 🇲🇾

A 3-minute, mobile-first Malaysian 12-month financial survival decision-card game. Built as a 100% static client-side web app with zero build steps, zero backend, and zero personal data stored.

## Quick Start (GitHub Pages)
1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your live game will be available at `https://<your-username>.github.io/<repo-name>/`.

## Personalize the WhatsApp CTA
Open `app.js` and update the `CONFIG` block at the top:

```js
const CONFIG = {
  agentName: "Your Name",
  whatsappNumber: "60123456789" // Country code + number, no + or spaces
};
```

## How to Edit `scenarios.json`
All 12 monthly cards and starting parameters live in `scenarios.json`:

- **`meta`**: Adjust `startingCash` (`6000`), `monthlyTakeHome` (`4500`), `baseLivingCost` (`3400`), `safetyNetMonthlyCost` (`250`), `startingPeace` (`75`), `startingFamily` (`70`), and emergency credit values.
- **`scenarios`**: An array of 12 monthly objects. Each object contains:
  - `month` (`1`–`12`), `monthLabel` (`"Jan"`–`"Dec"`), `tag`, `title`, `description`
  - `shockType`: Set to `null` for everyday scenarios, or `"medical"`, `"family_medical"`, or `"income_loss"` for shock cards.
  - `choices`: Exactly 2 choices (`[0]` = Left/Option A, `[1]` = Right/Option B) with `label`, `subtext`, `cash`, `peace`, `family`, `feedback`, and an optional `safetyNet` object (`cashSaved`, `peaceSaved`, `note`) that activates in **Safety Net Mode**.

> **Note:** `app.js` loads `./scenarios.json` dynamically on GitHub Pages / HTTP servers and also keeps an inline fallback copy for local `file://` preview. If you edit `scenarios.json`, test via a local HTTP server (e.g., `npx serve` or `python -m http.server`) or GitHub Pages.

## Compliance
Educational simulation using illustrative Malaysian scenarios. Not financial, Takaful, or insurance advice.
