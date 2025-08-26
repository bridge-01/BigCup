const { contextBridge, ipcRenderer } = require('electron');

// Expose a safe, controlled API to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  startSession: (studentList) => ipcRenderer.send('start-session', studentList)
});
