// Entry for make.fun's "The Funniest 2030 Prediction in One Line".
// It writes one G-rated one-line prediction about ordinary life in 2030
// to /output/entry.txt, as the bounty's program harness expects.
const { mkdirSync, writeFileSync } = require('node:fs');

// The gate wants 1 to 160 characters of UTF-8 text, not only white space,
// so the line is kept short, plain ASCII and free of a trailing newline.
const prediction =
  "By 2030, my smartwatch will suggest a walk, my fridge will suggest a snack, and I'll finally know what it's like to have parents.";

if (prediction.length < 1 || prediction.length > 160) {
  throw new Error('the prediction must fit the gate: 1 to 160 characters');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', prediction, 'utf8');
