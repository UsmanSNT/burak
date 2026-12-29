// MITASK N

function palindromCheck(text: string): boolean {
  const reversed = text.split("").reverse().join("");
  return text === reversed;
}

console.log(palindromCheck("dad")); // true
console.log(palindromCheck("arra")); // true
console.log(palindromCheck("Hello")); // false

// MITASK L

// interface SquareNumber {
//   number: number;
//   square: number;
// }

// function getSquareNumbers(arr: number[]): SquareNumber[] {
//   return arr.map((num) => ({ number: num, square: num * num }));
// }

// console.log(getSquareNumbers([1, 2, 3]));
// [
//   { number: 1, square: 1 },
//   { number: 2, square: 4 },
//   { number: 3, square: 9 }
// ]

// MITASK L

// function reverseSentence(sentensce: string): string {
//   const words: string[] = sentensce.split(" ");

//   const reversedWords: string[] = words.reverse().map((word: string) => {
//     return word.split("").reverse().join("");
//   });

//   return reversedWords.join(" ");
// }

// console.log(reverseSentence("We like coding!"));

// Project Standards:
// - Logging standards
// - Naming standards:
//   Function, method, variable: camelCase
//   Class: PascalCase
//   Folder: kebab-case
//   CSS: snake_case
