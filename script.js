/* ====== SETTINGS: change these ====== */
const WHATSAPP = "923177416918";               // 92 + number without the first 0
const ADMIN_EMAIL = "AYANSTUDIO907@GMAIL.COM";
const ADMIN_PASSWORD = "AZLAN774";
/* ==================================== */

const CATS = ["Jobs","Admissions","Online Services","Digital Products"];
const KEY = "ocs_items_v1";
const seed = [
  {id:1,cat:"Jobs",title:"Sample Job: Office Assistant",desc:"Replace this from the owner dashboard with a real job.",meta:"Last date: add date"},
  {id:2,cat:"Admissions",title:"Sample Admission Notice",desc:"Add real admission details, eligibility and dates here.",meta:"Last date: add date"},
  {id:3,cat:"Online Services",title:"CNIC / Form Online Apply",desc:"Example service. Edit or delete it from the dashboard.",meta:"Fee: Rs. 300"},
  {id:4,cat:"Digital Products",title:"Sample Digital Product",desc:"Upload your own product details and price here.",meta:"Rs. 500"}
];

function load(){
  try{const d=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(d))return d}catch(e){}
  return seed.slice();
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}

let items = load();
let current = "Jobs";
let editId = null;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* WhatsApp links */
["navWa","heroWa","contactWa","fabWa"].forEach(id=>{
  $(id).href = waLink("Hello ONE CLICK SERVICES, I need some help.");
});
$("yr").textContent = new Date().getFullYear();

/* Public listings */
function renderTabs(){
  $("tabs").innerHTML = CATS.map(c=>
    `<button class="tab" role="tab" aria-selected="${c===current}" data-c="${c}">${c}</button>`).join("");
  $("tabs").querySelectorAll(".tab").forEach(b=>b.onclick=()=>{current=b.dataset.c;renderTabs();renderGrid()});
}
function renderGrid(){
  const list = items.filter(i=>i.cat===current);
  if(!list.length){
    $("grid").innerHTML = `<div class="empty">Nothing listed in ${esc(current)} right now. Message us on WhatsApp and we will help.</div>`;
    return;
  }
  const verb = current==="Jobs"||current==="Admissions" ? "Apply Now" : "Order Now";
  $("grid").innerHTML = list.slice().reverse().map(i=>`
    <article class="item">
      <span class="type">${esc(i.cat)}</span>
      <h3>${esc(i.title)}</h3>
      <p>${esc(i.desc)}</p>
      <div class="meta">${esc(i.meta||"")}</div>
      <a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I want to ${verb.toLowerCase()} for: ${i.title} (${i.cat})`)}">${verb} on WhatsApp</a>
    </article>`).join("");
}

/* Admin panel */
function openPanel(){ $("overlay").classList.add("open"); }
function closePanel(){ $("overlay").classList.remove("open"); }

function showAdmin(on){
  $("loginView").classList.toggle("hidden",on);
  $("adminView").classList.toggle("hidden",!on);
  $("panelTitle").textContent = on ? "Owner dashboard" : "Owner login";
  if(on) renderAdminList();
}

function resetForm(){
  editId = null;
  ["aTitle","aDesc","aMeta"].forEach(id=>$(id).value="");
  $("saveBtn").textContent = "Publish";
  $("cancelBtn").classList.add("hidden");
}

function renderAdminList(){
  $("adminList").innerHTML = items.length ? items.slice().reverse().map(i=>`
    <div class="row">
      <div><strong>${esc(i.title)}</strong><small>${esc(i.cat)} ${i.meta?("| "+esc(i.meta)):""}</small></div>
      <div class="actions">
        <button class="btn btn-edit" data-edit="${i.id}" type="button">Edit</button>
        <button class="btn btn-del" data-id="${i.id}" type="button">Delete</button>
      </div>
    </div>`).join("") : `<p class="sub" style="margin-top:14px">No listings yet. Add one above.</p>`;

  $("adminList").querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{
    if(!confirm("Delete this listing?")) return;
    items = items.filter(x=>String(x.id)!==b.dataset.id);
    if(String(editId)===b.dataset.id) resetForm();
    save(); renderAdminList(); renderGrid();
  });

  $("adminList").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{
    const it = items.find(x=>String(x.id)===b.dataset.edit);
    if(!it) return;
    editId = it.id;
    $("aCat").value = it.cat;
    $("aTitle").value = it.title;
    $("aDesc").value = it.desc;
    $("aMeta").value = it.meta || "";
    $("saveBtn").textContent = "Save changes";
    $("cancelBtn").classList.remove("hidden");
    $("aTitle").scrollIntoView({behavior:"smooth",block:"center"});
  });
}

let loggedIn = sessionStorage.getItem("ocs_in")==="1";

$("openAdmin").onclick = ()=>{ openPanel(); showAdmin(loggedIn); };
$("closeAdmin").onclick = closePanel;
$("overlay").addEventListener("click",e=>{ if(e.target===$("overlay")) closePanel(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closePanel(); });

$("loginBtn").onclick = ()=>{
  if($("email").value.trim().toLowerCase()===ADMIN_EMAIL.toLowerCase() && $("pass").value===ADMIN_PASSWORD){
    loggedIn = true; sessionStorage.setItem("ocs_in","1");
    $("loginErr").classList.add("hidden"); $("pass").value="";
    showAdmin(true);
  } else { $("loginErr").classList.remove("hidden"); }
};
$("pass").addEventListener("keydown",e=>{ if(e.key==="Enter") $("loginBtn").click(); });

$("logoutBtn").onclick = ()=>{ loggedIn=false; sessionStorage.removeItem("ocs_in"); resetForm(); showAdmin(false); };
$("cancelBtn").onclick = resetForm;

$("saveBtn").onclick = ()=>{
  const title = $("aTitle").value.trim();
  if(!title){ $("aTitle").focus(); return; }
  const data = {cat:$("aCat").value, title, desc:$("aDesc").value.trim(), meta:$("aMeta").value.trim()};
  if(editId){
    items = items.map(x=>x.id===editId ? {...x,...data} : x);
  } else {
    items.push({id:Date.now(), ...data});
  }
  save();
  current = data.cat;
  resetForm(); renderTabs(); renderGrid(); renderAdminList();
  $("saveMsg").textContent = "Saved.";
  $("saveMsg").classList.remove("hidden");
  setTimeout(()=>$("saveMsg").classList.add("hidden"),1800);
};

renderTabs(); renderGrid();