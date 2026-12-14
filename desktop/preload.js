// Most między grą a aplikacją na komputer: zapisy w plikach (Steam Cloud) i osiągnięcia Steam.
// Gra widzi tylko te kilka funkcji (window.vmDesk) — bez dostępu do Node ani do dysku.
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('vmDesk',{
  saveWrite:(name,data)=>ipcRenderer.invoke('vm-save-write',String(name),String(data)),
  saveRead:name=>ipcRenderer.invoke('vm-save-read',String(name)),
  saveDelete:name=>ipcRenderer.invoke('vm-save-delete',String(name)),
  achieve:api=>ipcRenderer.invoke('vm-steam-ach',String(api)),
  steam:()=>ipcRenderer.invoke('vm-steam-info'),
  demo:Array.isArray(process.argv)&&process.argv.includes('--vm-demo')
});
