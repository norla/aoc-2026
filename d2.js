"use strict";
const fs = require("fs");
 // const input = "roygbvroygbvroygbv".split("")
const input = fs.readFileSync("./d2.txt", "utf-8").trim().split("");

const waypoints = "roygbv";
let pos = 0;
let totalSteps = 0;
for (const step of input) {
  const nextPos = waypoints.indexOf(step)
  if (nextPos > pos) {
    totalSteps += nextPos - pos;
  } else {
    totalSteps += nextPos - pos + waypoints.length;
  }
  pos = nextPos
}

console.log("Pt 1", totalSteps);
// 3686

pos = 0;
totalSteps = 0;
while (input.length) {
  for (let i = waypoints.length; i > 0; i--) {
    const wantedInstruction = waypoints[(i + pos) % waypoints.length];
    const index = input.indexOf(wantedInstruction);
    if (index > -1) {
      const step = input[index];
      input.splice(index, 1)

      const nextPos = waypoints.indexOf(step)
      if (nextPos > pos) {
        totalSteps += nextPos - pos;
      } else {
        totalSteps += nextPos - pos + waypoints.length;
      }
      pos = nextPos
      break;
    }
  }
}

console.log("Pt 2", totalSteps)
// 5995
