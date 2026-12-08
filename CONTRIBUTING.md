# ChromatoLab feedback and contribution guide

ChromatoLab is a browser-based training simulator. Feedback from pharmacy learners, educators and developers is welcome.

## Try a demo

- [Thin-layer chromatography practice bench](https://chromatolab-tan.vercel.app/)
- [Experimental pharmacology simulator](https://chromatolab-pharm.vercel.app/)
- [ChromatoLab Studio](https://chromatolab-studio.vercel.app/)

## Report a problem or suggest an improvement

Open an [issue](https://github.com/ADII1205/ChromatoLab/issues/new) with the simulator or screen you used, browser/device, steps to reproduce, expected behavior and actual behavior. For a learning-content correction, identify the exercise and explain the correction with a reliable reference if available. For a feature suggestion, describe the learning goal and how to tell whether the feature works.

Use synthetic examples only. Do not include patient records, student identifiers, credentials or other personal information in issues, screenshots or CSV attachments.

## Verify changes locally

From the repository root, use Node.js 20+ and Python 3:

```sh
npm test
npm start
```

Open http://localhost:8080/. For UI changes, check keyboard operation, narrow screens and reduced-motion behavior where relevant. State which tests you ran and what remains unverified in any proposed change.

## Scope

The models are illustrative and not calibrated for real compounds, experimental decisions or clinical use. Avoid presenting virtual measurements as validated laboratory evidence. Check with the maintainer before proposing substantial code changes or assuming reuse rights; this guide does not grant a software license.
