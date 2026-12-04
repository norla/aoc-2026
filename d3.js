
"use strict";

const fs = require("fs");
const input = fs.readFileSync("./d3.txt", "utf-8").trim().split("\n").map(s => s.split(""));
let squares = 0;
for (let y=0; y<input.length; y++) {
  for(let x=0; x < input[y].length; x++) {
    if (input[y][x] === "#") {
      for (let d = 1; d < input.length; d++) {
        if (input[y+d]?.[x+d] === "#" && input[y]?.[x+d] === "#" && input[y+d]?.[x] === "#") {
          squares++
        }
      }
    }
  }
}
console.log("Pt 1: ", squares); // 290

squares = 0;
for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    if (input[y][x] === "#") {
      for (let x2 = x - 1; x2 >= 0; x2--) {
        for (let y2 = y; y2 < input.length; y2++) {
          const xD = x - x2;
          const yD = y2 - y;
          if (input[y2]?.[x2] === "#"
            && input[y2 + xD]?.[x2 + yD] === "#"
            && input[y + xD]?.[x + yD] === "#") {
            squares++
          }
        }
      }
    }
  }
}
console.log("Pt 2: ", squares); // 1115
