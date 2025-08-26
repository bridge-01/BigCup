const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronMainAPI', {
  onInitData: (callback) => ipcRenderer.on('init-data', (event, ...args) => callback(...args)),
  showLeaderboard: (studentData) => ipcRenderer.send('show-leaderboard', studentData)
});
