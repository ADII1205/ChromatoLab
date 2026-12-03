# ChromatoLab | Experimental Pharmacology

[ChromatoLab homepage](https://chromatolab-pharm.vercel.app/) · [Open the virtual instrument](https://chromatolab-pharm.vercel.app/pharmacology.html) · [Chemistry Studio](https://chromatolab-studio.vercel.app/) · [Original TLC simulator](https://chromatolab-tan.vercel.app/)

The instrument opens straight into a workspace: experiment setup on the left, signal trace, concentration–response curve, analysis, and acquisition log on the right. A single response can be recorded manually, or the remaining virtual concentrations can be acquired in sequence.

## Animated practicals
[Acid–base titration](https://chromatolab-pharm.vercel.app/practical.html?lab=titration), [sieve analysis](https://chromatolab-pharm.vercel.app/practical.html?lab=sieve), and [tablet friability](https://chromatolab-pharm.vercel.app/practical.html?lab=friability) include interactive instruments, optional guides, alternate sample sets, and CSV exports. Run `node --test practical-model.test.mjs` to test the simulator state and result calculations. These are classroom models, not validated laboratory procedures.

## Common experiments by subject
[Open the practical index](https://chromatolab-pharm.vercel.app/experiments.html) to browse a curated set of revision topics and open their PCI syllabus sections. Interactive simulator links are shown only where a related virtual exercise exists. The bench supports tap-to-transfer on touchscreens and desktop drag from the pipette to the vessels.

## Hands-on colorimetry
[Open the glassware bench](https://chromatolab-pharm.vercel.app/wetlab.html). Prepare a water blank and three virtual dye standards using the graduated pipette, tubes and cuvette. Record absorbance readings, estimate a blinded concentration, and export the record. The guide can be hidden for independent practice. Run `node --test glassware.test.mjs`. Bench values are synthetic.

## PCI syllabus reference
The [syllabus browser](https://chromatolab-pharm.vercel.app/syllabus.html) indexes course titles and codes across all eight semesters for both PCI editions. Practical rows open the relevant official PDF page. The original documents define the requirements; this index is not a wet-lab guide. Run its tests with `node --test pci.test.mjs`.

## Exercises
- **Graded response:** Build a concentration–response curve point by point.
- **Competitive antagonism:** Acquire A (reference agonist) and B (with antagonist). Compare the rightward shift with the similar observed maximum.
- **Partial agonism:** Compare potency and maximal response without normalizing each condition to its own maximum.

The time traces and measurements are synthetic. Responses use an idealized Hill function. The apparent EC₅₀ is estimated from the observed midpoint via interpolation on the log concentration axis; it is not a four-parameter fit. Incomplete curves are intentionally not assigned an EC₅₀. Values and timing are for the simulator only; this does not model an actual preparation, laboratory protocol, or clinical dose. [Concept reference: Assay Guidance Manual](https://ncbi.nlm.nih.gov/sites/books/NBK91994/?report=printable).

## Development
Serve this folder with `python3 -m http.server 8000` and open http://localhost:8000. Run `node --test response.test.mjs`. No dependencies or account needed. Notes and run history are browser-local. The response table and selected trace have separate CSV exports.
