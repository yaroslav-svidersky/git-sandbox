export function average(numbers) {
  if (numbers.length === 0) throw new Error("numbers must not be empty");
  return sum(numbers) / numbers.length;
}

// Adds up all numbers.
export function sum(numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

// Returns the largest number.
export function max(numbers) {
  if (numbers.length === 0) throw new Error("numbers must not be empty");
  let largest = numbers[0];
  for (const n of numbers) {
    if (n > largest) largest = n;
  }
  return largest;
}
