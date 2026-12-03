// app.js: the Marks Tracker page (DOM code). Calculations live in calc.js.
const body = document.querySelector("#records-body");
const emptyMessage = document.querySelector("#empty-message");
const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");

let records = [...sampleData]; // a copy, so sampleData never changes
const view = { course: "all", sort: "newest" };

// ---------- Filtering and sorting ----------
const sorters = {
newest: (a, b) =&gt; b.date.localeCompare(a.date),
highest: (a, b) =&gt; percent(b.obtained, b.total) - percent(a.obtained, a.total),
lowest: (a, b) =&gt; percent(a.obtained, a.total) - percent(b.obtained, b.total),
course: (a, b) =&gt; a.course.localeCompare(b.course) || b.date.localeCompare(a.date),
};
function visibleRecords() {
const list = view.course === &quot;all&quot;
? [...records]
: records.filter(r =&gt; r.course === view.course);
return list.sort(sorters[view.sort]);