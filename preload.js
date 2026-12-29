const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('brotoDesktop', {
  isDesktop: true,
  play: (title) => ipcRenderer.send('broto:play', title),
  minimize: () => ipcRenderer.send('broto:win-min'),
  toggleMax: () => ipcRenderer.send('broto:win-toggle-max'),
  close: () => ipcRenderer.send('broto:win-close'),
  onMaximizeChange: (cb) => ipcRenderer.on('broto:max-changed', (e, maxed) => cb(maxed)),
  platform: process.platform
});
