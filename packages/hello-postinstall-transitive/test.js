import { strictEqual } from "node:assert/strict";
import { greet } from "hello-postinstall-transitive";

strictEqual(greet("test"), "Hello, test (`greet()` called transitively!)");
console.log("hello-postinstall-transitive:", greet("World"));
