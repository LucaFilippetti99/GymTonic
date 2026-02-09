# GymTonic – Get toned up with fun

**Course:** Human Computer Interactio.  
**Institution:** Politecnico di Torino.  
**Academic Year:** 2023/2024.

Objective: To support students and gym beginners during their first months of training, helping them learn correct techniques and avoid injuries through interactive multimedia content and educational quizzes.

---

## Project Description

GymTonic is a mobile application designed for users with less than 6 months of gym experience.
The app provides:
- Interactive 3D Model: A human body model to explore muscle groups and their associated exercises.
- "Daily Training" Tab: A tool to organize exercises for individual sessions.
- "Quiz" Section: A dedicated area to verify and consolidate knowledge with unlockable levels.

The focus is on *education and learning*: making the process of learning correct exercise execution more immediate, safe, and motivating.

---

## Key Features

- Exercise Visualization by Muscle
  - Muscle selection via a 3D model or text lists.
  - Access to exercise cards featuring demonstration videos, instructions, and technical tips.

-Daily Training 
  - Add or remove exercises from the daily plan.
  - Quick replacement with alternatives targeting the same muscle group.
  - Check off completed exercises and reset the workout.
  
- Quizzes and Levels 
  - Thematic quizzes (e.g., "chest," "back") unlocked based on exercises performed.
  - Detailed feedback showing correct/incorrect answers with the option to retake.
  - A leveling system to certify user progress.

---

## Tech Stack

- **Client**
  - React
  - React-three-fiber + three.js for the 3D model
  - Material UI for the graphical interface components

- **Server**
  - Node.js (REST API)
  - SQLite3 as a lightweight embedded database

---

## Repository Architecture

- `client/` – React application (interface, 3D model, Daily Training, and Quiz flows). 
- `server/` – Node.js API, SQLite database access, exercise and quiz management.  
- `Final-Report-GymTonic.pdf` – Comprehensive project report covering everything from needfinding to usability testing.

---

## Design Process
The project follows the standard HCI (Human-Computer Interaction) workflow:

- **Needfinding**: Interviews conducted with 4 beginners, 1 lead user, and 1 personal trainer (ages 18–30).
- **Synthesis**: Identification of three core needs: correct technique, workout planning, and the need for rewards/motivation.
- **Prototipazione**:
  - Storyboards and two paper prototypes (smartphone and smartwatch).
  - Heuristic evaluation based on Nielsen’s principles, leading to the selection of the smartphone prototype.
  - Medium-fidelity prototype in Figma, followed by a high-fidelity interactive version in React.
- **Usability testing**: 4 participants, 10 tasks, metrics on time, success rate, errors, and SUS (all scores ≥ 87.5).

For full details, please refer to the Final-Report-GymTonic.pdf located in the project root.

