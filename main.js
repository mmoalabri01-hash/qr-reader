const { app, BrowserWindow, session, shell } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 920,
    height: 860,
    title: 'QR Reader — قارئ الباركود ومُنشئ رموز QR',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  const allowed = ['media', 'clipboard-read'];
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(allowed.includes(permission)));
  session.defaultSession.setPermissionCheckHandler((wc, permission) => allowed.includes(permission));
  createWindow();
});

app.on('window-all-closed', () => app.quit());
