const { app, BrowserWindow, ipcMain, screen, dialog, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');

let setupWindow;
let mainWindow;
let leaderboardWindow;

function createLeaderboardWindow(studentData) {
  if (leaderboardWindow) {
    leaderboardWindow.focus();
    return;
  }

  leaderboardWindow = new BrowserWindow({
    width: 440,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preloadLeaderboard.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  leaderboardWindow.loadFile('leaderboard.html');

  leaderboardWindow.webContents.on('did-finish-load', () => {
    leaderboardWindow.webContents.send('leaderboard-data', studentData);
  });

  leaderboardWindow.on('closed', () => {
    leaderboardWindow = null;
  });
}

function createMainWindow(studentList) {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width } = primaryDisplay.workAreaSize;

  mainWindow = new BrowserWindow({
    width: width,
    height: 180,
    x: 0,
    y: 0,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    webPreferences: {
      preload: path.join(__dirname, 'preloadMain.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile('main.html');

  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.send('init-data', studentList);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createSetupWindow() {
  setupWindow = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  setupWindow.loadFile('index.html');
}

app.whenReady().then(() => {
  createSetupWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createSetupWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('start-session', (event, studentList) => {
  if (setupWindow) setupWindow.close();
  createMainWindow(studentList);
});

ipcMain.on('show-leaderboard', (event, studentData) => {
  createLeaderboardWindow(studentData);
});

ipcMain.on('download-leaderboard', async () => {
  if (!leaderboardWindow) return;

  try {
    const image = await leaderboardWindow.webContents.capturePage();
    const { canceled, filePath } = await dialog.showSaveDialog({
      title: '保存排行榜',
      defaultPath: `Trophy-Leaderboard-${Date.now()}.png`,
      filters: [{ name: 'Images', extensions: ['png'] }],
    });

    if (!canceled && filePath) {
      fs.writeFileSync(filePath, image.toPNG());
    }
  } catch (e) {
    console.error('Failed to save leaderboard image:', e);
  }
});
