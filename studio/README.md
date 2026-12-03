# ChromatoLab Studio

A self-contained virtual B.Pharm lab. [Open Studio](https://chromatolab-studio.vercel.app/) or try the [original TLC plate simulator](https://chromatolab-tan.vercel.app/).

- Thermal and mixing bench with 20 defined materials, a phase display, and qualitative mixing models.
- Conceptual flame animation is illustrative only. It does not predict combustion or burn a substance.
- 1,000 synthetic practice cases across 10 subject areas: 40 exercises with 25 datasets each. Includes search, topic filtering, answer checking, and explanations.
- Local notebook records observations and bookmarks. No account, external API, or server-side storage.
- [Pharmacy Council of India reference](https://www.pci.gov.in/en/course-wise-regulations/): materials are original, topic-informed revision exercises, not an official or ranked list of required experiments. Follow your institution's assigned syllabus.

## Run and test
Serve this directory with `python3 -m http.server 8000` and open localhost:8000. Run `node --test lab.test.mjs`. No packages or credentials required.

## Model boundaries
Nominal pure-water phase markers assume one atmosphere. The visual models do not estimate real mixture chemistry, ignition, hazard limits, material compatibility, shelf life, clinical values, or validated procedure performance. No wet-lab procedures are provided. Generated problems use synthetic values, not patient, sample, or calibration records.
