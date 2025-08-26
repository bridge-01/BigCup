const CROWNS = { gold: '🥇', silver: '🥈', bronze: '🥉' };

window.leaderboardAPI.onLeaderboardData((students) => {
    const listContainer = document.getElementById('leaderboard-list');
    listContainer.innerHTML = ''; // Clear previous list

    // Sort students by trophies, descending
    const sortedStudents = [...students].sort((a, b) => b.trophies - a.trophies);

    sortedStudents.forEach((student, index) => {
        const item = document.createElement('div');
        item.className = 'list-item';

        const crownIcon = student.crown ? `<div class="crown-icon">${CROWNS[student.crown]}</div>` : '<div class="crown-icon"></div>';

        item.innerHTML = `
            <div class="rank">${index + 1}</div>
            <div class="avatar-small">${student.name.charAt(0)}</div>
            <div class="student-info">
                <div class="name">${student.name}</div>
                <div class="trophies">🏆 ${student.trophies}</div>
            </div>
            ${crownIcon}
        `;
        listContainer.appendChild(item);
    });
});

document.getElementById('download-btn').addEventListener('click', () => {
    window.leaderboardAPI.download();
});
