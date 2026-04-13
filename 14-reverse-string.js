const str = "le reacteur";

const strModified = str.split("").reverse().join("");
// ⬆️⬆️⬆️ you can chain methods together
console.log(strModified);

const array = ["bastien", "alexis"];
console.log(JSON.stringify(array));
// JSON.stringify() converts a JavaScript value (like an array or object) into a JSON string.
