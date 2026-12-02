"use strict";
const fs = require("fs");
const input = fs.readFileSync("./d1.txt", "utf-8").trim().split("\n").map(Number);
const countMap = input.reduce((acc, n) => ({...acc, [n]: (acc[n] ?? 0) + 1}), {});
const top3 = Object.entries(countMap).sort(([, v1], [, v2]) => v2 - v1).slice(0,3) 
const answer = top3.reduce((acc, [id]) => acc * id,1) ;
console.log("Pt 1", answer);
// 261880080

const bottom3 = Object.entries(countMap).sort(([, v1], [, v2]) => v1 - v2).slice(0,3) 
const answer2 = bottom3.reduce((acc, [id]) => acc * id,1) ;
console.log("Pt 2", answer2);
// 80366627
