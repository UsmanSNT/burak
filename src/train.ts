// MITASK L

function reverseSentence(sentensce: string): string {
  const words: string[] = sentensce.split(" ");

  const reversedWords: string[] = words.reverse().map((word: string) => {
    return word.split("").reverse().join("");
  });

  return reversedWords.join(" ");
}

console.log(reverseSentence("We like coding!"));
