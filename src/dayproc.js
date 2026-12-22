// ================= UPŁYW DNI: jedno kliknięcie = jeden dzień =================
// v324: ekran „Przetwarzanie” (dni mijające same, ze skokiem do meczu albo poczty) usunięty na życzenie.
// Ważny termin (okno transferowe, obóz, nabór…) pokazuje się jako zwykły komunikat na ekranie głównym.
function dpKeyNote(){try{if(SAVE.team==null||SAVE.fired||!S())return;const k=typeof plKey==='function'?plKey():null;if(k&&SAVE._plKey!==today()){SAVE._plKey=today();ui.msg='📅 '+k;save();if(ui.tab==='home')render();}}catch(e){console.error(e);}}
