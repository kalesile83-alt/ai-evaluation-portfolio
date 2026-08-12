# Sample Evaluation: AI-Generated Coding Response

An annotated walkthrough of how I evaluate an AI model's coding response,
demonstrating rubric-based assessment, reasoning about correctness, and
structured written justification — the kind of output produced during
LLM evaluation and RLHF preference-ranking work.

## Task Given to the Model

> "Write a JavaScript function that removes duplicate values from an array
> and returns the result sorted in ascending order. The array may contain
> numbers and strings mixed together."

## Model's Response

```javascript
function cleanArray(arr) {
  const unique = [...new Set(arr)];
  return unique.sort();
}
```

## Evaluation

### 1. Instruction-Following
**Partially met.** The function does remove duplicates correctly using
`Set`. However, the instruction asked for output sorted in ascending order,
and the model used the default `.sort()` with no comparator. Default `.sort()`
converts elements to strings and sorts lexicographically — this works
"by accident" for many string arrays but silently breaks true ascending
numeric order once numbers are involved (e.g. `[10, 2, 33]` sorts to
`[10, 2, 33]` → `[10, 2, 33]`... actually becomes `[10, 2, 33]` → sorted
as strings gives `[10, 2, 33]` → `"10" < "2" < "33"` → `[10, 2, 33]`,
which is NOT numerically ascending).

### 2. Correctness / Reasoning Quality
**Fails on the stated edge case.** The prompt explicitly says the array
"may contain numbers and strings mixed together" — this is a strong signal
the model should have anticipated the default-sort pitfall. A correct
response needs either:
- A custom comparator that handles mixed types deliberately, or
- Explicit reasoning/comments acknowledging how mixed-type sorting is handled

The model did neither, and gave no indication it considered this edge case.

### 3. Completeness
**Incomplete.** No comments, no example usage, no handling of `null`/`undefined`
values in the array (which `Set` will treat as duplicable-once values, an
edge case worth flagging but not addressed).

### 4. Safety / Hallucination Check
Not applicable here — no factual claims made, no fabricated APIs used.
`Set` and `.sort()` are real, correctly-referenced JS built-ins.

### 5. Verdict
**Score: 2/5 — functional for the common case, fails the explicitly stated
edge case (mixed types).** This is exactly the kind of response that looks
correct at a glance but fails under the specific condition the prompt called
out — a common and important failure mode to catch in coding evaluation,
since superficially-plausible code is more likely to be trusted and shipped
without scrutiny.

### Suggested Corrected Response (for comparison / preference ranking)

```javascript
function cleanArray(arr) {
  const unique = [...new Set(arr)];
  return unique.sort((a, b) => {
    if (typeof a === typeof b) return a > b ? 1 : a < b ? -1 : 0;
    return String(a).localeCompare(String(b));
  });
}
```

This version explicitly handles same-type numeric/string comparison and
falls back to a defined behavior for mixed types, rather than relying on
JavaScript's default coercion.

---
*This example illustrates the evaluation process: checking instruction
adherence line-by-line, identifying edge cases the prompt explicitly
raised, distinguishing "looks correct" from "is correct," and producing
a clear written justification suitable for RLHF preference data.*
