"use strict"

const input = "[0->3] [/2] [9] [bksp] [oct] [*5] [1->9] [4] [*7]"
const buttons = input.split(" ") 

function run(display, keysPressed = [], shownDisplays = new Set()) {
  for (const button of buttons)  {
    const newDisplay = handleButton(button, display);
    const n = Number(newDisplay)
    shownDisplays.add(n)
    if (keysPressed.length < 2) {
      run(newDisplay, [...keysPressed, button] , shownDisplays);
    }
  };
  return shownDisplays
}

function run2(display, keysPressed = [], shownDisplays = new Set()) {
  for (const button of buttons)  {
    const newDisplay = handleButton(button, display);
    const n = Number(newDisplay)
    if (newDisplay.length <= 4 && !shownDisplays.has(n)) {
        shownDisplays.add(n)
        run2(newDisplay, [...keysPressed, button], shownDisplays);
    }
  };
  return shownDisplays
}

function handleButton(button, display) {
    if (button === "[oct]") {
      return Number(display).toString(8);
    } else if (button === "[bksp]") {
      return display.slice(0, -1)
    } else if (button.startsWith("[*")) {
      const [n] = digits(button)
      return String(Number(display) * n);
    } else if (button.startsWith("[/")) {
      const [n] = digits(button)
      return String(Math.floor(Number(display) / n))
    } else if (button.includes("->")) {
      const [from, to] = digits(button);
      return display.replaceAll(from, to);
    } else {
      const [n] = digits(button)
      return `${display}${n}`
    }

}
function digits(str) {
  return str.replace(/\D/g, "").split("").map(Number);
}

const pt1Displays = run("0");
console.log("Pt1 ", [...pt1Displays].reduce((a, b) => a + b, 0));

const pt2Displays = run2("0");
console.log("Pt2 ", [...pt2Displays].reduce((a, b) => a + b, 0));
