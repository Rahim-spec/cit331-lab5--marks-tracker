// buggy.js: ten functions, each with ONE bug. Fix them so every test passes.
// The tests are at the bottom. Edit only the functions above the line.

// Bug 1: Missing 'return' inside curly braces (or remove braces for implicit return)
const double = (n) => n * 2;

// Bug 2: Default .sort() converts numbers to strings ("100" comes before "9")
function sortNumbers(numbers) {
  return [...numbers].sort((a, b) => a - b);
}

// Bug 3: Should be >= 50 so 50% counts as a pass
function isPass(percentage) {
  return percentage >= 50;
}

// Bug 4: Off-by-one error (i <= numbers.length accesses undefined at the end -> NaN)
function total(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

// Bug 5: Empty array crashes .reduce() without an initial value and divides by 0
function average(numbers) {
  if (numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}

// Bug 6: Used assignment (=) instead of strict inequality (!==)
function removeId(list, id) {
  return list.filter(item => item.id !== id);
}

// Bug 7: .forEach() returns undefined; use .map() to transform items into names
function cheapNames(items) {
  return items.filter(i => i.price < 100).map(i => i.name);
}

// Bug 8: Assigning 'record' copies the reference; spread ({ ...record }) creates a shallow copy
function withMarks(record, marks) {
  const copy = { ...record };
  copy.obtained = marks;
  return copy;
}

// Bug 9: Invalid JSON throws a SyntaxError unless wrapped in try...catch
function parseOrEmpty(text) {
  try {
    return JSON.parse(text);
  } catch {
    return [];
  }
}

// Bug 10: Missing ^ and $ anchors allowed extra characters like "CIT3315"
function isCourseCode(code) {
  return /^[A-Z]{3}\d{3}$/.test(code);
}

// ---------------- Tests: do not edit below this line ----------------
const tests = [
  { name: "double(4)", run: () => double(4), expect: 8 },
  {
    name: "sortNumbers([10, 9, 100, 1])",
    run: () => sortNumbers([10, 9, 100, 1]),
    expect: [1, 9, 10, 100],
  },
  { name: "isPass(50)", run: () => isPass(50), expect: true },
  { name: "total([1, 2, 3])", run: () => total([1, 2, 3]), expect: 6 },
  { name: "average([]) must not crash", run: () => average([]), expect: 0 },
  {
    name: "removeId([{id:1},{id:2}], 1)",
    run: () => removeId([{ id: 1 }, { id: 2 }], 1),
    expect: [{ id: 2 }],
  },
  {
    name: "cheapNames under Rs 100",
    run: () => cheapNames([
      { name: "Tea", price: 80 },
      { name: "Karahi", price: 1450 },
    ]),
    expect: ["Tea"],
  },
  {
    name: "withMarks keeps the original unchanged",
    run: () => {
      const r = { obtained: 5 };
      const c = withMarks(r, 9);
      return [c.obtained, r.obtained];
    },
    expect: [9, 5],
  },
  {
    name: 'parseOrEmpty("not json")',
    run: () => parseOrEmpty("not json"),
    expect: [],
  },
  {
    name: 'isCourseCode("CIT3315") must be false',
    run: () => [isCourseCode("CIT331"), isCourseCode("CIT3315")],
    expect: [true, false],
  },
];