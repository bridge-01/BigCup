# 🏆 Trophy Teacher

A simple floating desktop application for teachers to award students with trophies and celebrate their achievements during class.

![App Screenshot Placeholder](https://via.placeholder.com/800x450.png?text=Add+a+screenshot+of+your+app!)
*Suggestion: Replace the placeholder above with a real screenshot of the application.* 

---

## Features

- **Student Setup**: Easily input a list of student names at the start of each session.
- **Floating Interface**: A minimal, always-on-top bar displays all students without disrupting the class workflow.
- **Award Trophies**: Click on any student to award them a trophy, complete with a sound effect.
- **Coronation Ceremony**: A multi-stage coronation process to celebrate the top 3 students with bronze, silver, and gold crowns.
- **Dynamic Leaderboard**: Generate a beautiful leaderboard window displaying a ranked list of all students.
- **Export for Parents**: Download the leaderboard as a high-quality PNG image to share with parents as feedback.

## Tech Stack

- **Framework**: [Electron](https://www.electronjs.org/)
- **Frontend**: HTML, CSS, JavaScript (no frameworks)

## Setup and Installation

**Prerequisites:**
- [Node.js](https://nodejs.org/) (which includes npm)

**Installation Steps:**

1.  **Clone the repository (optional):**
    ```bash
    git clone <your-repo-url>
    cd trophy-teacher
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    > **Note for users in China:**
    > If you encounter network issues during installation (especially with a `socket hang up` error), this project includes a `.npmrc` file configured to use a faster mirror for Electron. The standard `npm install` command should work automatically.

## How to Run

To start the application, run the following command in the `trophy-teacher` directory:

```bash
npm start
```

## Application Workflow

1.  **Start**: Launch the app and you will be greeted with a setup screen.
2.  **Input Names**: Type or paste your student names, one per line, and click "开启课堂" (Start Class).
3.  **Award**: The main floating bar will appear. Click on a student's avatar to give them a trophy.
4.  **Coronate**: At the end of the class, click the "加冕" (Coronate) button three times to award crowns to the 3rd, 2nd, and 1st place students.
5.  **Leaderboard**: Click the "大奖杯排行榜" (Trophy Leaderboard) button to open the final rankings in a new window.
6.  **Download**: In the leaderboard window, click "下载反馈图" (Download Feedback) to save a PNG image of the rankings.
