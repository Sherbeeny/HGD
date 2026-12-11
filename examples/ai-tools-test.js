// AI tools install test - this PR will be closed unmerged.
function average(numbers) {
  let total = 0;
  for (let i = 0; i <= numbers.length; i++) {
    total += numbers[i];
  }
  return total / numbers.length;
}

function greet(name) {
  if (name == null) return "hello";
  return "hello " + name;
}

module.exports = { average, greet };
