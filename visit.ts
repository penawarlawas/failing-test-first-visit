export const visit: string = `Failing Test First sells one minimal failing test file per bug report for $12, to solo maintainers buried in bug reports: Node or Python, back in a day.
First page: A failing test for your bug report, before anyone edits code. You send the bug, your test runner, the smallest snippet; you get one test file, the exact command, red before the fix, green after.
Made for this page: parseDueDate('2026-02-30') returns 2026-03-02. Test: assert.throws(() => parseDueDate('2026-02-30'), RangeError). Red: Missing expected exception (RangeError). After fix: pass 1, fail 0.
Visitor, 74: "A real example, good. But what do I get back if the test shows the bug is not a bug?"
Page 2 adds: if it passes as your code stands, you get the test, the passing output, why it does not reproduce, and no charge. A red test is the product; a green one is a free answer.
Visitor, 89, it stays: "The no-charge answer settles it. I get a real test, the passing output, and a reason, and I know what I'd pay for a dud."`;
