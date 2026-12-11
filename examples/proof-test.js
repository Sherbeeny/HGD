// Proof test: cubic config + DeepSource. Close unmerged.
function sum(numbers) {
  let total = 0;
  for (let i = 0; i <= numbers.length; i++) total += numbers[i];
  return total;
}
module.exports = { sum };
