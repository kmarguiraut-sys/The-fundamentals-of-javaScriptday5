let tab = ["Tom", "Bastien", 42];

// tab = ["a"];
// console.log(tab);

const firstElment = tab[0];
// it works the same way as () to access the first elements
// console.log(firstElment);

const secondElement = tab[0][2];
// tab[0] accesses the first element of the array → "Tom"
// [2] then accesses the 3rd character of the string "Tom" → "m"
// This is because strings can also be indexed just like arrays

// console.log(secondElement);

// ⬇️⬇️⬇️ Unlike for strings you can modify the value of an array //
tab[0] = "Yann"; // We replace the element at index 0 in the variable tab by "Yann"
console.log(tab);
// the new value of tab is now: ['Yann', 'Bastien', 42 ]
