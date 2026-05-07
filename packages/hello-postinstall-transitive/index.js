import { greet as greetBase } from "hello-postinstall";

/**
 * @param {string} name
 * @returns {string}
 */
export function greet(name) {
  return `${greetBase(name)} (\`greet()\` called transitively!)`;
}
