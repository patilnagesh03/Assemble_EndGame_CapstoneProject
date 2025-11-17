# Assembly Endgame

Assembly Endgame is a programming-themed word-guessing game built using **React**.  
Your mission is simple: **guess the secret word within 8 attempts** and help the programming world stay safe from total Assembly takeover.

---

## 🚀 Features

### 🎮 Gameplay

- The game randomly selects a word from a pool of **450+ programming-related words**.
- You get **8 attempts** to guess the word letter by letter.
- Each incorrect guess removes one programming language badge (HTML, CSS, JS, React, TypeScript, Node.js, Python, Ruby, Assembly).
- Once all languages are lost, Assembly wins — and so do your tears.

### 🏆 Win/Lose Screens

- **Win screen:** “You win! Well done! 🎉”
- **Lose screen:** “Game Over! You lose! Better start learning Assembly 😭”
- After the game ends, the user can see:
  - The correct word (in losing mode)
  - A **New Game** button to restart instantly

### 🔁 Restart Game

- One click starts a fresh round with:
  - A new random word
  - Reset attempts
  - Restored programming languages
  - Cleared keyboard states

### 🎨 UI Highlights

- Clean and responsive layout
- On-screen virtual keyboard
- Word placeholders rendered dynamically based on word length
- Programming language badges with dynamic elimination effect
- Color-coded feedback for win/loss states

---

## 🛠️ Tech Stack

- **React** (functional components + hooks)
- **CSS** for custom UI styling
- **Math.random()** for selecting random words
- No backend — fully client-side

---

## 📦 Project Structure
    