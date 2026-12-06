"use strict"

const _ = require("lodash")
const fs = require("fs");
const input = fs.readFileSync("./d4.txt", "utf-8").trim().split("\n");

const results = input.map(requiredInstructions);
const total = _.sum(results);
console.log("Pt 1: ", total)

const result2 = requiredInstructions(input.join(""));
console.log("Pt 1: ", result2)

function requiredInstructions(barcode) {
  // try chunks sized 1 up to the full length of the barcode
  // and see if there would be a conflict somewhere
  for (const size of _.range(1, barcode.length + 1)) {
    const chunks = _.chunk(barcode, size);
    let ok = true;
    for (const pos of _.range(0, size)) {
      const lettersAtPos = chunks.map((c) => c[pos]).filter((c) => c && c !== "?")
      if (_.uniq(lettersAtPos).length > 1) {
        ok = false; 
      }
    }
    if (ok) {
      return size
    }
  }
}
