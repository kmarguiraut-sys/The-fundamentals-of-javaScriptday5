const tab = ["Farid", "Xavier", 42];
// console.log(tab.length);

// tab.push("Bastien");
// allows you to push a new value in the tab. It modifies array directly
// console.log(tab);

const variable = tab.push("Tom");
console.log(variable); // 4 - the new length value return
// ⬆️ the value is the new length of tab
console.log(tab); // [ 'Farid', 'Xavier', 42, 'Tom' ] => the content of the array
// ⬆️ its value is what's inside the array (variable tab)

const newVariable = tab.push("Keanu", "Soraya"); // it pushes 2 new values into tab
console.log(newVariable); // its new length value is 6
console.log(tab); // its new value is [ 'Farid', 'Xavier', 42, 'Tom', 'Keanu', 'Soraya' ]
