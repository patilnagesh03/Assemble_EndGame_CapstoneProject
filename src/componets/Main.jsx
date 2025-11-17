import { useState } from "react";
import { languages } from "../languages";
import { getFarewellText, chooseRandomWord } from "../utils";
import { clsx } from "clsx";
import Confetti from "react-confetti";

export default function AssemblyEndgame() {
  
  // State values
  const [currentWord, setCurrentWord] = useState(() => chooseRandomWord());
  const [guessedLetter, setGuessLetter] = useState([]);
  // console.log("Rendering!!");

  // Derived values
  const wrongGuessCount = guessedLetter.filter(
    (letter) => !currentWord.includes(letter)
  ).length;
  // console.log(wrongGuessCount);

  const lastGuessedLater = guessedLetter[guessedLetter.length - 1];
  const isLastGuessedIncorrect =
    lastGuessedLater && !currentWord.includes(lastGuessedLater);

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetter.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length - 1;

  const isGameOver = isGameWon || isGameLost;

  // Static values
  const alphabets = "abcdefghijklmnopqrstuvwxyz";

  function addGuessLetter(letter) {
    setGuessLetter((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter]
    );
  }

  
  const languageElement = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount;
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
    return (
      <span
        className={`chip ${isLanguageLost && "lost"}`}
        key={index}
        style={styles}
      >
        {lang.name}
      </span>
    );
  });

  const letterElement = currentWord.split("").map((letter, index) => {
    const shouldRevealLatter = guessedLetter.includes(letter) || isGameLost;
    const letterClassName = clsx(
      isGameLost && !guessedLetter.includes(letter) && "missed-letter"
    );
    return (
      <span className={letterClassName} key={index}>
        {shouldRevealLatter ? letter : " "}
      </span>
    );
  });

  const alphabetElemnts = alphabets.split("").map((alpha, index) => {
    const isGuessed = guessedLetter.includes(alpha);
    const isCorrect = isGuessed && currentWord.includes(alpha);
    const isWrong = isGuessed && !currentWord.includes(alpha);
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });
    return (
      <button
        className={className}
        key={index}
        disabled={isGameOver}
        onClick={() => addGuessLetter(alpha)}
      >
        {alpha}
      </button>
    );
  });

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessedIncorrect,
  });

  const startNewGame = () => {
    setCurrentWord(chooseRandomWord());
    setGuessLetter([]);
  };

  return (
    <>
      {isGameWon && <Confetti />}
      <div className="header">
        <h3>Assembly Endgame</h3>
        <p>
          Guess the word in under 8 attempts to help the programming world safe
          from Assembly.
        </p>
      </div>
      <section className={gameStatusClass}>
        {isGameOver ? (
          isGameWon ? (
            <>
              <h2>You win!</h2>
              <p>Well done!🎉</p>
            </>
          ) : (
            <>
              <h2>Game Over!</h2>
              <p>You lose! Better start learning Assembly 😭</p>
            </>
          )
        ) : (
          isLastGuessedIncorrect && (
            <>
              <p className="farewell-message">
                {getFarewellText(languages[wrongGuessCount - 1].name)}
              </p>
            </>
          )
        )}

        {/* ------------- OR ---------------- */}

        {/* {isGameOver ? (
          <>
            <h2>{isGameWon ? "You Win!" : "Game Over"}</h2>
            <p>
              {isGameWon
                ? "Well done!🎉"
                : "You lose! Better start learning Assembly 😭"}
            </p>
          </>
        ) : (
          isLastGuessedIncorrect && (
            <>
              <p className="farewell-message">
                {getFarewellText(languages[wrongGuessCount - 1].name)}
              </p>
            </>
          )
        )} */}
        
      </section>
      <section className="language-chips">{languageElement}</section>

      {isGameOver && isGameLost ? (
        <p>Correct word is {currentWord.toLocaleUpperCase()}</p>
      ) : (
        <p>Word length is {currentWord.length}</p>
      )}

      <section className="world">{letterElement}</section>

      <section className="keyboard">{alphabetElemnts}</section>

      {isGameOver && (
        <button className="new-game" onClick={startNewGame}>
          New Game
        </button>
      )}
    </>
  );
}
