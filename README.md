# ChromatoLab

**[Open Experimental Pharmacology ↗](https://chromatolab-pharm.vercel.app/)** · [Instrument source and tests](pharmacology/)

Acquire a virtual concentration series, replay individual traces, compare responses on a log scale, and estimate apparent EC₅₀. The chemistry and TLC tools stay available below.

**[Open ChromatoLab Studio ↗](https://chromatolab-studio.vercel.app/)** · [Studio source and tests](studio/)

Studio is the expanded B.Pharm workspace: a virtual thermal/mixing bench, 20 model materials, and a searchable library of 1,000 synthetic cases across 40 practical topics. The original TLC simulator remains available below.

**[Open the live demo on Vercel ↗](https://chromatolab-tan.vercel.app/)** · [GitHub Pages mirror](https://adii1205.github.io/ChromatoLab/)

**A browser-based thin-layer chromatography practice bench.** Pick a modeled mixture, vary solvent strength and sample load, watch the plate develop, then record a measured retention factor in a local notebook.

![ChromatoLab plate and notebook preview](docs/bench.svg)

## Try the exercise

1. Pick **Close-running pair**. Set solvent strength to 42% and select **Develop plate**.
2. Use **Use spot center** for a selected spot, or move the reading cursor with the slider. Record the result.
3. Increase sample load and repeat. Compare the two lower spots and the estimated separation index.
4. Change solvent strength to move the group along the plate. Look for the best separation rather than the greatest motion.
5. Export the notebook as CSV to compare readings outside the app.

The measured ratio is **Rf = (spot position − origin) / (solvent front − origin)**. It is undefined until the front has moved, and readings outside the developed region are rejected. Measurement resolution is 0.1 mm. The bench also displays an illustrative Rf rounding interval based on the spot cursor's half-step (±0.05 mm), holding the simulated origin and solvent front fixed and clipping to the developed region. A shorter solvent travel produces a wider Rf interval for the same cursor resolution. This is not a confidence interval or a complete estimate of real experimental uncertainty.

## JavaScript package

The package exposes the existing deterministic TLC engine as `@adii1205/chromatolab`. Publication to GitHub Packages is a separate manual workflow; installation is available once a version is published and your account has package access.

Configure your npm registry scope in a local `.npmrc`:

```ini
@adii1205:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Use a GitHub personal access token (classic) with `read:packages` as the local `NODE_AUTH_TOKEN` environment variable. Never commit the token itself.

```sh
npm install @adii1205/chromatolab
```

```js
import { calculateRf, rfReadingInterval, simulate } from '@adii1205/chromatolab';

console.log(calculateRf(10, 30, 50)); // 0.5
console.log(rfReadingInterval(10, 30, 50)); // cursor rounding bounds
console.log(simulate({ sample: 'challenge', strength: 42 }).pairs);
```

All positions are in millimetres. Invalid Rf readings return `null`; the interval assumes a fixed origin and front. Simulations are educational models, not validated laboratory data. No runtime dependencies. Requires Node 20 or later.

The repository currently has no explicit reuse license; package metadata preserves that status rather than granting new rights.

## Run and test

No libraries, API keys, backend, or build step. Node 20+ and Python 3 are sufficient for local development.

```sh
npm test
npm start
```

Open http://localhost:8080/. The module scripts require an HTTP(S) static server. Deploy the repository root using Netlify or any static host. The sample titles and measurements remain in the browser; nothing is sent off-device. Notebook persistence uses local storage when available.

## Troubleshooting and reproducibility

- If the instrument does not load when opening `index.html` directly, use `npm start` and open the HTTP URL above instead. Browser module scripts need a static server.
- Compare runs using the same modeled mixture, solvent strength and sample load. Change one setting at a time to isolate its effect.
- If Rf is unavailable, develop the plate before measuring; the solvent front must have moved, and the reading must be within the developed region.
- Export notebook readings to CSV before clearing browser site data or switching devices. Browser-local storage is not a cross-device backup.

## Model and limits

The engine independently maps solvent strength and modeled retention onto a bounded sigmoid. The solvent front follows a square-root progression, and the spots broaden as development or load increases. The separation index is twice the gap between neighboring spot centers divided by the sum of their modeled widths. These choices support comparative exercises; they are **not calibrated for real compounds**, not a solvent recipe, and not suitable for identification, real lab measurements, or safety decisions.

- `engine.mjs`: deterministic model, measurement validation, CSV formatting
- `app.mjs`: SVG plate, reduced-motion run animation, instrument controls and notebook
- `engine.test.mjs`: behavior tests for Rf, inputs, separation and export

Keyboard controls are available for all inputs. Numerical readouts accompany the graphical plate, and the browser's reduced-motion setting skips run animation.

