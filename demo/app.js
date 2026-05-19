import { pi, add, sub} from "./math.js";

import { h2 } from "./script.js";

console.log(add(10, 20)); // 30
console.log(sub(20, 10)); // 10
console.log(pi);          // 24.5
console.log(h2);

// DOM manipulation
var h1 = document.createElement("h1");
h1.innerHTML = "Hello from JavaScript Module";
document.body.appendChild(h1);
