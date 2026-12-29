
export const allLettersInWord = (letters: string) => (word: string): boolean => {
  let inWord = true;
  for (let i = 0, l = letters.length; i < l; i++) {
    inWord = inWord && word.includes(letters[i]);
  }
  return inWord;
};

export const letterAtPosition = (letters: string[]) => (word: string): boolean => {
  //debugger;
  for (let i = 0; i < 5; i++) {
    const chr = letters[i];
    if (chr.length > 0 && chr[0] !== word[i]) {
      return false;
    }
  }
  return true;
};


export const lettersNotAtPosition = (letters: string[]) => (word: string): boolean => {
  //debugger;
  for (let i = 0; i < 5; i++) {
    const chars = letters[i];
    for (let j = 0, l = chars.length; chars !== undefined && j < l; j++) {
      if (chars[j] === word[i]) {
        return false;
      }
    }
  }
  return true;
};


export const oneLetterInWord = (letters: string) => (word: string): boolean => {
  for (let i = 0, l = letters.length; i < l; i++) {
    if (word.includes(letters[i])) {
      return true;
    }
  }
  return false;
};