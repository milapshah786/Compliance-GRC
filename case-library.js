"use strict";
const input=document.querySelector("#case-search");
const cards=[...document.querySelectorAll("[data-index]")],cases=[...document.querySelectorAll("[data-case]")];
function filter(){const q=(input?.value||"").trim().toLowerCase();let n=0;cases.forEach((c,i)=>{const show=c.textContent.toLowerCase().includes(q);c.hidden=!show;if(cards[i])cards[i].hidden=!show;if(show)n++});const out=document.querySelector("#case-count");if(out)out.textContent=n+" cases";}
input?.addEventListener("input",filter);
function jump(){const id=location.hash.slice(1);const item=document.getElementById(id);if(item?.matches("[data-case]")){if(input)input.value="";filter();item.scrollIntoView();}}
addEventListener("hashchange",jump);jump();
