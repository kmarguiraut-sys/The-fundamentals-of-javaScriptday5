const tab = ["pomme", "banane", "cerise", "mangue"];
tab.sort(); // the sort method sorts the elements of an array by alphabetical order
console.log(tab);

// ⬇️⬇️⬇️ However capital letters will be sorted before lowercase letters //

// That's because of ASCII //
// LINK TO IT => https://www.alpharithms.com/ascii-table-512119/

const newTab = ["Pomme", "banane", "cerise", "Mangue"];
newTab.sort();
console.log(newTab);

// SAME HERE WITH NUMBERS (NUMBERS ARE CONSIDERED AS LETTERS)

const newTab2 = [1, 39, 7, 2, 8, 51];
newTab2.sort();
console.log(newTab2); // => [ 1, 2, 39, 51, 7, 8 ]
