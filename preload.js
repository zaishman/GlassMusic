console.log("PRELOAD RUNNING");

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  closeApp: () => ipcRenderer.send('manualClose'),
  minimizeApp: () => ipcRenderer.send('manualMinimize')
});
/*
contextBridge.exposeInMainWorld("mediaTags", {
    read: (file, callbacks) => {
        jsmediatags.read(file, {
            onSuccess: (tag) => {
                
                if (tag.tags.picture && tag.tags.picture.data) {
                    tag.tags.picture.data = Array.from(new Uint8Array(tag.tags.picture.data));
                }
                callbacks.onSuccess(tag);
            },
            onError: (error) => {
                callbacks.onError(error);
            }
        });
    }
}); */