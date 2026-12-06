# Rock-Paper-Scissors

A simple Rock-Paper-Scissors web game where the player competes against the computer, featuring original pixel art.

## Live Demo
https://rockpaperscissorsweb-orcin.vercel.app/

## Features
- Play Rock-Paper-Scissors against the computer
- Score tracking for both player and computer
- Different result colors for win, lose, and tie
- Original pixel art assets

## Tech Stack
- HTML, CSS, JavaScript
- Piskel (piskelapp.com) for pixel art
- GitHub for version control
- Vercel for hosting

## How It Works
1. **Computer's choice:** The choices are stored in an array: `["rock", "paper", "scissors"]`. `Math.random()` generates a number from 0 up to 0.99. It is multiplied by 3 and rounded down with `Math.floor()`, so the result is always 0, 1, or 2 (it can never be 3, because even 0.99 × 3 rounds down to 2). This number is used as the array index to pick the computer's choice.
2. **Deciding the result:** If both choices are the same, it's a tie. Otherwise, the player's choice is compared with the computer's choice using the game rules (rock beats scissors, paper beats rock, scissors beats paper).
3. **Score:** The winner's score increases by 1 after each round, and the result is shown on the page with a different color for each outcome.

## How to Run Locally
1. Clone this repository
2. Open `index.html` in your browser

## Project Structure
- `index.html` – page layout and choice buttons
- `style.css` – styling and pixel font
- `project_colearn.js` – game logic and score tracking
- `assets/` – pixel art images

## Artwork
https://rockpaperscissorsweb-orcin.vercel.app/

All pixel art in the /assets folder was created by me, Justine Ria Jingga with piskelapp.com.

© 2026 Justine Ria Jingga. All rights reserved.

The artwork in /assets may not be copied, reused, modified, or redistributed without my written permission. Viewing the website is welcome. Please contact me before using any of the artwork.

## Contact
Email: justinejingga@gmail.com / justine.jingga@binus.ac.id
