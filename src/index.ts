import * as words from "./wordlist.ts";
import * as filter from "./filters.ts";

type StorageKey = "unpunk_helple_state"

type State = {
    incorrectLetters: string,
    correctLetters: string,
    lettersAt: string[],
    lettersNotAt: string[]
}

const saveQuerySelector = (query: string): Element => {
    const elem = document.querySelector(query);
    if (elem === null) {
        throw new Error(`No element to query ${query}`);
    }
    return (elem);
};

const getEmptyState = (): State => {
    const emptyState = {
        incorrectLetters: "",
        correctLetters: "",
        lettersAt: [],
        lettersNotAt: []
    };
    return emptyState;
};

const getState = (key: StorageKey): State => {
    const storedState = localStorage.getItem(key);

    if (storedState === null) {
        return getEmptyState();
    }

    return <State>JSON.parse(storedState);
};

const setState = (key: StorageKey, state: State): void => {
    const str = JSON.stringify(state);

    localStorage.setItem(key, str);
}


const main = (wordList: string[]): void => {
    const STORAGE_KEY: StorageKey = "unpunk_helple_state";

    const state = getState(STORAGE_KEY);

    const incorrectLettersInput = <HTMLInputElement>saveQuerySelector("#incorrectLetters");

    const correctLettersInput = <HTMLInputElement>saveQuerySelector("#correctLetters");

    const lettersAtInput = <HTMLInputElement[]>Array.from(
        document.querySelectorAll(".letterAt")
    );

    const lettersNotAtInput = <HTMLInputElement[]>Array.from(
        document.querySelectorAll(".letterNotAt")
    );

    incorrectLettersInput.value = state.incorrectLetters;
    correctLettersInput.value = state.correctLetters;
    lettersAtInput.forEach((inp, i) => inp.value = state.lettersAt[i] ?? "");
    lettersNotAtInput.forEach((inp, i) => inp.value = state.lettersNotAt[i] ?? "");


    const allInputs = <HTMLInputElement[]>Array.from(
        document.querySelectorAll("div.queries input[type='text']")
    );


    const words = <HTMLDivElement>saveQuerySelector("div#words");
    words.textContent = wordList.join(" ");


    const counter = <HTMLSpanElement>saveQuerySelector("div#counter span");
    counter.textContent = "" + wordList.length;


    const resetButton = <HTMLButtonElement>saveQuerySelector("a#reset");
    resetButton.addEventListener("click", () => {
        allInputs.forEach((input) => (input.value = ""));
        words.textContent = wordList.join(" ");
        counter.textContent = wordList.length + "";
        setState(STORAGE_KEY, getEmptyState());
    });


    const updateList = (): void => {
        const incorrectLetters =
            incorrectLettersInput.value?.toLowerCase();

        const correctLetters =
            correctLettersInput.value?.toLowerCase();

        const lettersAt =
            lettersAtInput.map((el) => el.value?.toLowerCase());

        const lettersNotAt =
            lettersNotAtInput.map((el) =>
                el.value?.toLowerCase()
            );

        const includesIncorrectLetters =
            filter.oneLetterInWord(incorrectLetters);

        const includesCorrectLetters =
            filter.allLettersInWord(correctLetters);

        const hasCorrectLetterAtPosition =
            filter.letterAtPosition(lettersAt);

        const hasCorrectLetterNotAtPosition =
            filter.lettersNotAtPosition(lettersNotAt);

        const filteredWordList = wordList.filter(
            (word) =>
                hasCorrectLetterAtPosition(word) &&
                includesCorrectLetters(word) &&
                !includesIncorrectLetters(word) &&
                hasCorrectLetterNotAtPosition(word)
        );

        words.textContent =
            filteredWordList.join(" ");

        counter.textContent =
            "" + filteredWordList.length;

        setState(STORAGE_KEY, { correctLetters, incorrectLetters, lettersAt, lettersNotAt });
    };

    allInputs.forEach((input) =>
        input.addEventListener("input", updateList)
    );
    updateList();
};

main(words.list);