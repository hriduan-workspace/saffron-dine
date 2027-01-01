
(function(){var K="saffron-dine-theme";
function apply(t){document.documentElement.setAttribute("data-theme",t);
var b=document.querySelector("[data-theme-toggle]");
if(b){b.textContent=t==="dark"?"Light":"Dark";b.setAttribute("aria-pressed",t==="dark");}}
var s=null;try{s=localStorage.getItem(K)}catch(e){}
apply(s||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
document.addEventListener("DOMContentLoaded",function(){
apply(document.documentElement.getAttribute("data-theme"));
var b=document.querySelector("[data-theme-toggle]");
if(b)b.addEventListener("click",function(){
var n=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
try{localStorage.setItem(K,n)}catch(e){}apply(n);});
var f=document.querySelector("[data-form]");
if(f)f.addEventListener("submit",function(e){e.preventDefault();
var o=document.querySelector("[data-status]");
if(o)o.textContent="Reservations are not open yet. Nothing was sent. Your details stay on this device.";});
});})();
