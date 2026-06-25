# ⏱️ Digital Stopwatch Web Application

A simple and responsive digital stopwatch built with **HTML, CSS, and JavaScript**.  
This project works like a basic state machine, allowing the user to start, pause, and reset the timer with a clean and easy-to-use interface.

## ✨ Features
- Digital clock display in **HH:MM:SS** format.
- Starts counting from **00:00:00**.
- **Start** button begins the timer from the current value.
- **Pause** button freezes the timer at the exact second.
- **Reset** button stops the timer and returns the display to **00:00:00**.
- Two-digit formatting for hours, minutes, and seconds.
- Centered, modern UI with a stable layout that does not shift while counting.
- Uses `setInterval()` to update time every second.
- Uses `clearInterval()` to stop the timer on pause and reset.

## 🛠️ Technologies Used
- HTML
- CSS
- JavaScript

## 🎮 How It Works
1. The stopwatch starts at `00:00:00`.
2. When the **Start** button is clicked, the timer begins counting upward in real time.
3. When the **Pause** button is clicked, the stopwatch freezes at the current time.
4. Clicking **Start** again resumes from the paused value.
5. When the **Reset** button is clicked, the timer stops and the display returns to `00:00:00`.

## 🧠 State Machine Behavior
| Current State | Button Clicked | Result |
|---|---|---|
| Stopped (`00:00:00`) | Start | Timer begins counting up |
| Running | Pause | Timer freezes at current value |
| Paused | Start | Timer resumes from frozen value |
| Running | Reset | Timer stops and resets to `00:00:00` |
| Paused | Reset | Timer stops and resets to `00:00:00` |

## 📁 Project Structure
```bash
stopwatch/
│── index.html
│── style.css
│── script.js
└── README.md
```

## 🚀 Setup Instructions
1. Clone the repository.
2. Open the project folder in VS Code or your preferred code editor.
3. Open `index.html` in a browser.
4. Use the **Start**, **Pause**, and **Reset** buttons to control the stopwatch.

## 📌 Functional Requirements
- Display elapsed time in `HH:MM:SS` format at all times.
- Always show two digits for each unit.
- Start button begins counting from the current display value.
- Pause button freezes the timer without resetting it.
- Resuming after pause continues from the frozen value.
- Reset button stops the timer and sets the display back to `00:00:00`.
