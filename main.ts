// The Product Photo Prompt Formula — entry program.
// Node 22, standard library only. Writes the formula (at most 780
// characters, under 120 words) to /output/entry.txt, where the sealed
// scorer and the judge read it.
//
// Design: every photographic decision is a labelled slot with a sensible
// default after the colon, so a seller swaps one or two words per slot and
// rewrites nothing else. The fixed tail (sharp label, true colours, one
// soft shadow, no hands, square crop) locks the e-commerce constraints
// that should never vary between products. The example resolves every
// slot for one specific small product, a matte sage ceramic mug, into a
// scene a photographer could actually shoot. Paste either block into an
// image tool as-is; the defaults already describe a plausible studio shot.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = [
  'Template: Studio e-commerce photo of [PRODUCT: material + colour], centred and filling 80% of frame, [ANGLE: 45-degree three-quarter / eye-level / top-down], on a seamless [BACKGROUND: colour] backdrop, [LIGHTING: large softbox camera-left + white fill card right], shot on [LENS: 85mm, f/8], [STYLE: clean minimal], label sharp and legible, true colours, one soft shadow, no hands, no props, no added text, square crop.',
  'Example: Studio e-commerce photo of a matte sage ceramic mug, centred, 45-degree three-quarter view, seamless warm-ivory backdrop, softbox camera-left with fill card right, 85mm at f/8, clean minimal, sharp glaze detail, true colour, soft shadow, no hands, square crop.',
].join('\n');

// Guard the gate's hard rules locally: 1-780 characters, under 120 words.
const words = FORMULA.split(/\s+/).filter(Boolean).length;
if (FORMULA.length < 1 || FORMULA.length > 780 || words >= 120 || FORMULA.trim() === '') {
  console.error(
    `product-photo-formula: ${FORMULA.length} characters, ${words} words; the gate wants 1-780 characters and the brief under 120 words.`,
  );
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), FORMULA + '\n', 'utf8');
console.log(`product-photo-formula: wrote ${FORMULA.length} characters, ${words} words to entry.txt`);
