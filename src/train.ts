// MITASK Q

function hasProperty(obj: Record<string, any>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW" }, "name")); // true
console.log(hasProperty({ name: "BMW" }, "model")); // false

// MITASK P

// function objectToArray(obj: Record<string, any>): [string, any][] {
//   const result: [string, any][] = [];

//   for (const key in obj) {
//     result.push([key, obj[key]]);
//   }

//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// MITASK O

// function calculateSumOfNumbers(arr: any[]): number {
//   return arr.reduce((sum: number, item: any) => {
//     return typeof item === "number" && !Number.isNaN(item) ? sum + item : sum;
//   }, 0);
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35])); // 45

//MITASK N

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

/**
  Traditional FD => BSSR => EJS
  Modern FED  =>SPA
 */
