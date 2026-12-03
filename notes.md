## Predictions (Task 1)
| Line | My prediction | Actual |
|------|---------------|--------|
| C1 | 101 | 101|
| C2 | 100 | 102 |
| C3 | 0 | 1 |
| C4 | false| true |
| C5 | 0 | false |
| Order of D1 to D5 | 0| 1 |

## Hoisting
Uncaught ReferenceError: Cannot access 'isPass' before initialization.

all of my data and result has been removed it shows an error.

## Objects and JSON (Task 2)
1. G2 and G3 look similar. Why did only G3 change the original object?
ans: because G3 is not the same copy it is a second name for the same object.

2. Why is F2 undefined, and how would you fix it?
ans:Because an arrow function has no this of its own.

3. When is ?? better than || ?
ans: Use ?? by default when assigning fallback values to numbers, strings, or booleans; only use || when you specifically want empty strings or zeros to trigger the default

4. Which error name did JSON.parse produce for single-quoted text?
ans.because the official JSON specification strictly requires double quotes (") for all property names and string values—single quotes (') are invalid JSON syntax

5. localStorage can only keep text. How do JSON.stringify and JSON.parse solve this?
ans:JSON.stringify() converts JavaScript objects or arrays into a JSON text string so localStorage can save them, and JSON.parse() converts that stored text back into usable JavaScript objects or arrays when retrieved.

## Bug log (Task 7)
| # | Symptom (what I saw) | Cause | Fix |
|---|----------------------|-------|-----|
| 1 | ... | ... | ... |
| 2 | ... | ... | ... |
| 3 | ... | ... | ... |
| 4 | ... | ... | ... |
| 5 | ... | ... | ... |
| 6 | ... | ... | ... |
| 7 | ... | ... | ... |
| 8 | ... | ... | ... |
| 9 | ... | ... | ... |
| 10 | ... | ... | ... |