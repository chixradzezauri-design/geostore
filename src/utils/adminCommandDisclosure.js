// Keep the native details semantics and focus. Explicitly perform its activation
// once, because WebKit can focus a styled summary without toggling it.
// Keyboard activation of the summary uses the same click path.
export function activateAdminCommandDisclosure(event){
 if(!event||event.defaultPrevented||event.button!==undefined&&event.button!==0)return;
 const summary=event.currentTarget,details=summary?.parentElement;
 if(summary?.localName!=='summary'||details?.localName!=='details'||details.firstElementChild!==summary)return;
 event.preventDefault();
 details.open=!details.open;
}
