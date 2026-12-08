export function average(numbers) {
  if (numbers.length === 0) throw new Error("numbers must not be empty");
  return sum(numbers) / numbers.length;
}

export function sum(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}

export function max(numbers) {
  let best = numbers[0];
  for (const n of numbers) {
    if (n > best) best = n;
  }
  return best;
}
