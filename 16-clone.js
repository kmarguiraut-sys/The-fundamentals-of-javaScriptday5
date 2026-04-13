// THE SHALLOW COPY

// Un spread operator ({ ...myObject } ou [ ...myArray ]) ne fait qu'une copie de surface (shallow copy), c'est à dire qu'il ne va copier que les éléments de premier niveau :

// JavaScript
// const myObject = {
//     a: "Le Reacteur",
//     b: {
//         value: "Bootcamp"
//     }
// }
// const spreadObject = { ...myObject };
// console.log(spreadObject === myObject)              // false
// console.log(spreadObject.b === myObject.b)          // true ⚠️

// const myArray = ["Le Reacteur", { value: "Bootcamp" }];
// const spreadArray = [...myArray];
// console.log(spreadArray === myArray)                // false
// console.log(spreadArray.at(-1) === myArray.at(-1))  // true ⚠️

// THE DEEO COPY

// La copie en profondeur (deep copy) 🔞
// Le support de structuredClone (arrivé en mars 2022) permet de faire des copies profondes d'un objet ou d'un tableau :

// JavaScript
// const myObject = {
//     a: "Le Reacteur",
//     b: {
//         value: "Bootcamp"
//     }
// }
// const clonedObject = structuredClone(myObject);
// console.log(clonedObject === myObject)              // false
// console.log(clonedObject.b === myObject.b)          // false

// const myArray = ["Le Reacteur", { value: "Bootcamp" }];
// const clonedArray = structuredClone(myArray);
// console.log(clonedArray === myArray)                // false
// console.log(clonedArray.at(-1) === myArray.at(-1))  // false
