const batches = [
  "001-010",
  "011-020",
  "021-030",
  "031-040",
  "041-050",
  "051-060",
  "061-070",
  "071-080",
  "081-090",
  "091-100",
  "101-110",
  "111-120",
  "121-125",
];

for (const batch of batches) {
  await import(`./apply-kaigo-bilingual-2022-batch-${batch}.mjs`);
}

console.log("Applied all bilingual explanations for 2022.");
