// playground.js: practice functions and objects.
// show() prints a result on the page and in the Console.
const out = document.querySelector(&quot;#out&quot;);
function show(label, value) {
const text = typeof value === &quot;object&quot; ? JSON.stringify(value) : String(value);
out.textContent += label + &quot;: &quot; + text + &quot;\n&quot;;
console.log(label, value);
}