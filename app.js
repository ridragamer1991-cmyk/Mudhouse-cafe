const grid=document.getElementById("menuGrid");
const tabs=document.getElementById("categoryTabs");
const search=document.getElementById("searchInput");
const count=document.getElementById("menuCount");
const empty=document.getElementById("emptyState");
let activeCategory="All";
const categories=["All",...new Set(MENU_ITEMS.map(item=>item.category))];
function money(value){return "₹"+Number(value).toLocaleString("en-IN");}
function renderTabs(){
  tabs.innerHTML="";
  categories.forEach(category=>{
    const button=document.createElement("button");
    button.className="category-tab"+(category===activeCategory?" active":"");
    button.textContent=category;
    button.type="button";
    button.addEventListener("click",()=>{activeCategory=category;renderTabs();renderItems();});
    tabs.appendChild(button);
  });
}
function renderItems(){
  const query=search.value.trim().toLowerCase();
  const filtered=MENU_ITEMS.filter(item=>(activeCategory==="All"||item.category===activeCategory)&&
    (item.name+" "+item.desc+" "+item.category).toLowerCase().includes(query));
  grid.innerHTML="";
  filtered.forEach(item=>{
    const card=document.createElement("article");card.className="menu-card";
    const photo=item.image
      ? `<img class="food-photo" src="${escapeAttr(item.image)}" alt="${escapeAttr(item.name)}" loading="lazy">`
      : `<div class="food-placeholder" role="img" aria-label="${escapeAttr(item.name)}">${item.emoji||"🍽️"}</div>`;
    card.innerHTML=`${photo}<div class="food-info"><div class="food-top"><div class="food-name">${escapeHtml(item.name)}</div><div class="food-price">${money(item.price)}</div></div><p class="food-desc">${escapeHtml(item.desc)}</p><span class="tag">${escapeHtml(item.tag||item.category)}</span></div>`;
    grid.appendChild(card);
  });
  count.textContent=`${filtered.length} ${filtered.length===1?"item":"items"}${activeCategory==="All"?" on the menu":" in "+activeCategory}`;
  empty.hidden=filtered.length!==0;
}
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(value){return escapeHtml(value);}
search.addEventListener("input",renderItems);
document.getElementById("topBtn").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
renderTabs();renderItems();

let deferredPrompt;
const installBtn=document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();deferredPrompt=event;installBtn.hidden=false;
});
installBtn.addEventListener("click",async()=>{
  if(!deferredPrompt)return;
  deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true;
});
if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
