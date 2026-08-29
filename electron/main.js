import { app, BrowserWindow, shell, dialog } from "electron";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

let mainWindow = null;

// Arranca o servidor Express (API + frontend estático) no processo principal
import server from "../api/app.js";

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: "Controlo Escolar",
    backgroundColor: "#f8fafc",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.loadURL(`http://localhost:${PORT}`);

  // Links externos abrem no navegador, não na app
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

const isSingleInstance = app.requestSingleInstanceLock();
if (!isSingleInstance) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

app.whenReady().then(() => {
  server
    .listen(PORT)
    .once("listening", () => {
      console.log(`[Electron] Servidor a correr em http://localhost:${PORT}`);
      createWindow();
    })
    .once("error", (err) => {
      console.error("[Electron] Falha ao arrancar servidor:", err);
      dialog.showErrorBox(
        "Controlo Escolar",
        `Não foi possível arrancar o servidor interno.\n\n${err.message}`
      );
      app.quit();
    });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});