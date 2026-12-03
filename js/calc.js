// calc.js: pure functions. No DOM and no storage in this file.
function percent(obtained, total) {
return (obtained / total) * 100;
}
function letterGrade(pct) {
if (pct &gt;= 85) return &quot;A&quot;;
if (pct &gt;= 70) return &quot;B&quot;;
if (pct &gt;= 60) return &quot;C&quot;;
if (pct &gt;= 50) return &quot;D&quot;;
return &quot;F&quot;;
}
function summarise(records) {
if (records.length === 0) {
return { count: 0, average: 0, best: 0, passed: 0 };
}
const pcts = records.map(r =&gt; percent(r.obtained, r.total));
const sum = pcts.reduce((total, p) =&gt; total + p, 0);
return {
count: records.length,
average: sum / records.length,
best: Math.max(...pcts),
passed: pcts.filter(p =&gt; p &gt;= 50).length,
};
}