const words = ["Azerty", "Hello", "Bye"];

for (let i = 0; i < words.length; i++) {
  const word = words[i];
  //   console.log(word);
  for (let j = 0; j < word.length; j++) {
    console.log(word[j]);
  }
}

// The outer loop iterates over each word in the words array. So i goes from 0 to 2, giving you:

// i = 0 → words[0] = "Azerty"
// i = 1 → words[1] = "Hello"
// i = 2 → words[2] = "Bye"

// The inner loop then takes that current word and iterates over each individual letter. Since strings can be accessed by index just like arrays, word[j] gives you one letter at a time.
// So for "Azerty" for example:

// j = 0 → "A"
// j = 1 → "z"
// j = 2 → "e"
// ... and so on until j < word.length is no longer true

// The full execution flow looks like this:

// Outer loop picks "Azerty" → inner loop prints each letter → A, z, e, r, t, y
// Outer loop picks "Hello" → inner loop prints each letter → H, e, l, l, o
// Outer loop picks "Bye" → inner loop prints each letter → B, y, e
