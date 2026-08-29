import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('carouselStudio', {
  getMode: () => ipcRenderer.invoke('app:get-mode'),
  openExternal: (url: string) => ipcRenderer.invoke('app:open-external', url)
})
