import { contextBridge, ipcRenderer } from 'electron'

// 通过 contextBridge 暴露 API 到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 在这里添加需要暴露的 API
})
