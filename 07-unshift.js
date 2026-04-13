const tab = ["A", "B", "C", "D"];
const unshifted = tab.unshift("Z");
// ⬆️⬆️⬆️ the method unshift is used to add a value at index 0 of an array
console.log(tab); // => [ 'Z', 'A', 'B', 'C', 'D' ]
console.log(unshifted); // it also has a return value => 5
