// Most między grą a aplikacją na komputer: zapisy w plikach (Steam Cloud), osiągnięcia Steam i zgłoszenia błędów do pliku.
// Gra widzi tylko te kilka funkcji (window.vmDesk) — bez dostępu do Node ani do dysku.
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('vmDesk',{
  saveWrite:(name,data)=>ipcRenderer.invoke('vm-save-write',String(name),String(data)),
  saveRead:name=>ipcRenderer.invoke('vm-save-read',String(name)),
  saveBackup:name=>ipcRenderer.invoke('vm-save-backup',String(name)),
  saveDelete:name=>ipcRenderer.invoke('vm-save-delete',String(name)),
  achieve:api=>ipcRenderer.invoke('vm-steam-ach',String(api)),
  steam:()=>ipcRenderer.invoke('vm-steam-info'),
  reportWrite:(name,text,save)=>ipcRenderer.invoke('vm-report-write',String(name),String(text),save==null?null:String(save)),
  reportShow:name=>ipcRenderer.invoke('vm-report-show',String(name)),
  demo:Array.isArray(process.argv)&&process.argv.includes('--vm-demo')
});
