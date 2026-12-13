// Small helpers for lists of numbers.

export function average(numbers) {
  if (numbers.length === 0) throw new Error("cannot average an empty list");
  return sum(numbers) / numbers.length;
}

// Adds up all numbers in the list.
export function sum(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}

// Returns the largest number in the list.
export function max(numbers) {
  if (numbers.length === 0) throw new Error("numbers must not be empty");
  let largest = numbers[0];
  for (const n of numbers) {
    if (n > largest) largest = n;
  }
  return largest;
}

// Returns the smallest number.
export function min(numbers) {
  if (numbers.length === 0) throw new Error("numbers must not be empty");
  let smallest = numbers[0];
  for (const n of numbers) {
    if (n < smallest) smallest = n;
  }
  return smallest;
}

// Returns the difference between the largest and the smallest number.
export function range(numbers) {
  return max(numbers) - min(numbers);
}

// Multiplies all numbers.
export function product(numbers) {
  return numbers.reduce((result, n) => result * n, 1);
}

// Returns how many numbers are in the list.
export function count(numbers) {
  return numbers.length;
}

// Tells whether the list has no numbers.
export function isEmpty(numbers) {
  return numbers.length === 0;
}
