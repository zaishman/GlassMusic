const { app, BrowserWindow, ipcMain, session } = require("electron");
const path= require("path");

let win;

app.commandLine.appendSwitch("enable-features", "UseSkiaRenderer");

function createWindow() {
  win = new BrowserWindow({
    width: 292,
    height: 330,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false, 

    /*TRANSPERANCY*/
    transparent: true,
    backgroundMaterial: "acrylic",
    backgroundColor: "#00000000",

    webPreferences: {
  preload: path.join(__dirname, "preload.js"),
  contextIsolation: true,
  nodeIntegration: false,
  webSecurity: false,
    }
  });

  win.setAlwaysOnTop(true, "screen");

 win.setVisibleOnAllWorkspaces(true);

  win.loadFile("index.html");
  win.webContents.openDevTools();
  win.on("closed", () => {
    win = null;
  });
}

app.whenReady().then(() => {
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; script-src 'self'; img-src 'self' data: blob:; media-src blob: data: file: *; style-src 'self' 'unsafe-inline';"
        ]
      }
    });
  });

  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.on("manualClose", () => {
  app.quit();
});

ipcMain.on("manualMinimize", () => {
  if (win) win.minimize();
});


