# Task Tracker

A simple task tracker built with HTML, CSS, and vanilla JavaScript. Users can add tasks, mark them as complete, unmark them, and delete them.

## Features

- **Add tasks:** type a task and click "Add Task" (or press Enter).
- **Mark as complete:** completed tasks get a strikethrough and move to the end of the list.
- **Unmark tasks:** return a completed task to the pending list.
- **Delete tasks:** remove a task from the list entirely.
- **Input validation:** empty tasks are ignored.
- **Animations:** tasks animate in when added and out when removed.

## How It Works

Tasks are stored in an array of objects, where each object represents one task:

```javascript
{ taskName: "Buy milk", isComplete: false }
```

Whenever a task is added, deleted, or marked complete/incomplete, the array is updated. A `renderTasks` function then clears the task list from the page and rebuilds it from the updated array, showing pending tasks first and completed tasks at the end.

## Tech Stack

- HTML
- CSS (with keyframe animations)
- JavaScript (no frameworks or libraries)

## Project Structure

```
task-tracker/
├── index.html    # Page structure
├── styles.css    # Styling and animations
├── script.js     # Task logic and DOM updates
└── README.md
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/KunalGuhagarkar/Task-Tracker.git
   ```
2. Open `index.html` in your browser.

No installation or build step is needed.

## What I Practiced

- Array manipulation (adding, removing, sorting tasks)
- Event handling (clicks and key presses)
- Dynamic DOM updates with JavaScript

## Author

**Kunal Guhagarkar**

- GitHub: [@KunalGuhagarkar](https://github.com/KunalGuhagarkar)

## Project Source

This project is part of the [Task Tracker project on roadmap.sh](https://roadmap.sh/projects/task-tracker-js).