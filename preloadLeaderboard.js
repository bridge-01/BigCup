const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('leaderboardAPI', {
    onLeaderboardData: (callback) => ipcRenderer.on('leaderboard-data', (event, ...args) => callback(...args)),
    download: () => ipcRenderer.send('download-leaderboard')
});
