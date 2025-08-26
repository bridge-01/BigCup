const studentsContainer = document.getElementById('students-container');
const trophySound = document.getElementById('trophy-sound');
const coronationBtn = document.getElementById('coronation-btn');
const leaderboardBtn = document.getElementById('leaderboard-btn');

let students = [];
let coronationStep = 0; // 0: 3rd, 1: 2nd, 2: 1st
const CROWNS = { gold: '🥇', silver: '🥈', bronze: '🥉' };

window.electronMainAPI.onInitData((studentList) => {
  students = studentList.map(name => ({ name: name, trophies: 0, crown: null }));
  renderStudents();
});

function renderStudents() {
  studentsContainer.innerHTML = '';
  students.forEach((student, index) => {
    const studentDiv = document.createElement('div');
    studentDiv.className = 'student-container';
    
    const crownHTML = student.crown ? `<div class="crown">${CROWNS[student.crown]}</div>` : '';

    studentDiv.innerHTML = `
      ${crownHTML}
      <div class="avatar">${student.name.charAt(0)}</div>
      <div class="student-name">${student.name}</div>
      <div class="trophy-count">🏆 ${student.trophies}</div>
    `;

    studentDiv.addEventListener('click', () => {
      student.trophies++;
      trophySound.currentTime = 0;
      trophySound.play().catch(e => console.error("Audio play failed:", e));
      renderStudents();
    });

    studentsContainer.appendChild(studentDiv);
  });
}

coronationBtn.addEventListener('click', () => {
  // Get a sorted list of unique trophy counts, descending
  const uniqueScores = [...new Set(students.map(s => s.trophies))].sort((a, b) => b - a);

  let rankToAward = -1;
  let crownToAward = null;

  if (coronationStep === 0) { // Award 3rd place
    rankToAward = uniqueScores[2];
    crownToAward = 'bronze';
  } else if (coronationStep === 1) { // Award 2nd place
    rankToAward = uniqueScores[1];
    crownToAward = 'silver';
  } else if (coronationStep === 2) { // Award 1st place
    rankToAward = uniqueScores[0];
    crownToAward = 'gold';
  }

  if (rankToAward !== undefined && rankToAward >= 0) {
    students.forEach(student => {
      if (student.trophies === rankToAward) {
        student.crown = crownToAward;
      }
    });
    coronationStep++;
    renderStudents();
  }

  if (coronationStep >= 3) {
    coronationBtn.disabled = true;
    coronationBtn.textContent = '加冕完成';
  }
});

leaderboardBtn.addEventListener('click', () => {
  // Send the current student data to the main process
  window.electronMainAPI.showLeaderboard(students);
});
