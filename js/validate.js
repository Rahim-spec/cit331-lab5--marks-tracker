// validate.js: one rule per field. A rule returns "" (valid) or an error message.
const TYPES = ["Quiz", "Lab", "Assignment", "Midterm", "Final"];

function today() {
  return new Date().toISOString().slice(0, 10);
}

const rules = {
  course: (v) =>
    /^[A-Z]{3,4}\d{3}$/.test(v.trim().toUpperCase())
      ? ""
      : "Use a course code like CIT331 (3 or 4 letters, then 3 digits).",
  type: (v) =>
    TYPES.includes(v) ? "" : "Choose an assessment type.",
  obtained: (v) => {
    const n = Number(v);
    return v.trim() !== "" && Number.isFinite(n) && n >= 0
      ? ""
      : "Marks obtained must be 0 or more.";
  },
  total: (v) => {
    const n = Number(v);
    return Number.isInteger(n) && n >= 1 && n <= 200
      ? ""
      : "Total marks must be a whole number from 1 to 200.";
  },
  date: (v) =>
    v !== "" && v <= today() ? "" : "Pick a date that is not in the future.",
};

function validateRecord(data) {
  const errors = {};
  for (const [field, check] of Object.entries(rules)) {
    const message = check(String(data[field] ?? ""));
    if (message) errors[field] = message;
  }
  // A rule that compares two fields: only check it when both are valid
  if (!errors.obtained && !errors.total &&
      Number(data.obtained) > Number(data.total)) {
    errors.obtained = "Marks obtained cannot be more than the total.";
  }
  return errors;
}

// ---------- Console Tests ----------
console.log("Test 1 (valid lowercase):", rules.course("cit331"));
console.log("Test 2 (4 digits):", rules.course("CIT3315"));
console.log("Test 3 (zero total):", rules.total("0"));
console.log(
  "Test 4 (obtained > total):",
  validateRecord({
    course: "CIT331",
    type: "Quiz",
    obtained: "12",
    total: "10",
    date: "2026-01-01",
  })
);