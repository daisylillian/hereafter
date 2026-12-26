/* ================= ANY PAGE, PRINTED ================= */
/* Ctrl+P on any page: the dark theme's pale text would vanish on white paper, so the page is light while it prints (62-print.css hides the controls). */
{let was=null,on=false;const r=document.documentElement;
 window.addEventListener("beforeprint",()=>{if(on)return;on=true;was=r.getAttribute("data-theme");r.setAttribute("data-theme","light")});
 window.addEventListener("afterprint",()=>{if(!on)return;on=false;if(was==null)r.removeAttribute("data-theme");else r.setAttribute("data-theme",was)})}
