// Entry for make.fun's "The Funniest 2030 Prediction in One Line".
// It writes one G-rated one-line prediction about ordinary life in 2030
// to /output/entry.txt, as the bounty's program harness expects.
const { mkdirSync, writeFileSync } = require('node:fs');

const prediction =
  "By 2030, my smartwatch will suggest a walk, my fridge will suggest a snack, and I'll finally know what it's like to have parents.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', prediction);
