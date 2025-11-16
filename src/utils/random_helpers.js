function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 2) {
  const value = Math.random() * (max - min) + min;
  return parseFloat(value.toFixed(decimals));
}

function randomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomDelay(min, max) {
  return new Promise(resolve => setTimeout(resolve, randomInt(min, max)));
}

function generateRandomMousePath(startX, startY, endX, endY, steps) {
  const path = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const wobble = Math.sin(t * Math.PI * randomInt(2, 5)) * randomInt(5, 20);
    const x = startX + (endX - startX) * t + wobble;
    const y = startY + (endY - startY) * t + wobble;
    path.push({ x, y });
  }
  return path;
}

function generateHumanTypingDelays(text) {
  return text.split('').map(() => randomInt(80, 200));
}

module.exports = {
  randomInt,
  randomFloat,
  randomElement,
  randomDelay,
  generateRandomMousePath,
  generateHumanTypingDelays
};
