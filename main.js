const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 980,
    minHeight: 640,
    backgroundColor: '#f4fbf6',
    title: 'Broto — Loja Open Source de Jogos & Apps',
    icon: path.join(__dirname, 'icon.png'),
    frame: false,            // sem barra padrao do Windows: usamos a barra propria do app
    titleBarStyle: 'hidden',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  win.loadFile('index.html');
  win.once('ready-to-show', () => win.show());

  // Links externos (GitHub etc.) abrem no navegador padrão
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http')) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('did-attach-webview', (e, webcontents) => {
    webcontents.setWindowOpenHandler(() => ({ action: 'deny' }));
  });

  // Controles da barra de titulo propria (minimizar / maximizar / fechar)
  const { ipcMain } = require('electron');
  const bw = () => BrowserWindow.fromWebContents(win.webContents);
  ipcMain.on('broto:win-min', () => bw()?.minimize());
  ipcMain.on('broto:win-toggle-max', () => { const w = bw(); if (!w) return; w.isMaximized() ? w.unmaximize() : w.maximize(); });
  ipcMain.on('broto:win-close', () => bw()?.close());
  const sendMax = () => { if (!win.isDestroyed()) win.webContents.send('broto:max-changed', win.isMaximized()); };
  win.on('maximize', sendMax); win.on('unmaximize', sendMax);

  // Botão "Jogar" no app .exe: caminho para guardar os downloads reais
  ipcMain.on('broto:play', (event, title) => {
    dialog.showMessageBox(win, {
      type: 'info',
      title: 'Broto',
      message: `▶ Abrindo "${title}"…`,
      detail: 'No app .exe real, o jogo baixado abre a partir da pasta de downloads (C:\\Broto\\Jogos por padrão).'
    });
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
