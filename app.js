/* ===== CONFIG ===== */
const ADMIN_PASSWORD = "OMAR109";

/* ===== TRACK VISITOR ===== */
(function(){
let visitors = JSON.parse(localStorage.getItem("visitors")) || [];
visitors.push({
time:new Date().toLocaleString(),
page:location.pathname
});
localStorage.setItem("visitors",JSON.stringify(visitors));
})();

/* ===== CHOOSE PACK ===== */
function choosePack(robux,price){
sessionStorage.setItem("pack",JSON.stringify({robux,price}));
location.href="checkout.html";
}

/* ===== CHECKOUT GUARD ===== */
if(location.pathname.includes("checkout")){
const pack = JSON.parse(sessionStorage.getItem("pack"));
if(!pack) location.href="index.html";
document.getElementById("packInfo").innerHTML =
`💎 <b>${pack.robux} Robux</b><br>💰 ${pack.price} جنيه`;
}

/* ===== SEND ORDER ===== */
function sendOrder(){
const user = username.value.trim();
const phone = phoneNum.value.trim();
const pack = JSON.parse(sessionStorage.getItem("pack"));

if(!user || !phone){
showMsg("❌ أكمل البيانات",false);
return;
}

let orders = JSON.parse(localStorage.getItem("orders")) || [];
orders.push({
id:Date.now(),
user,
phone,
payment:"Orange Cash",
robux:pack.robux,
price:pack.price,
status:"قيد الانتظار",
date:new Date().toLocaleString()
});

localStorage.setItem("orders",JSON.stringify(orders));
showMsg("✅ تم إرسال الطلب بنجاح",true);
sessionStorage.removeItem("pack");
}

/* ===== MESSAGE ===== */
function showMsg(txt,ok){
msg.textContent = txt;
msg.style.color = ok ? "var(--success)" : "var(--danger)";
}

/* ===== ADMIN ===== */
function loginAdmin(){
if(adminPass.value === ADMIN_PASSWORD){
loginBox.classList.add("hidden");
adminPanel.classList.remove("hidden");
loadAdmin();
}else{
adminMsg.textContent="❌ كلمة المرور غير صحيحة";
}
}

function loadAdmin(){
const orders = JSON.parse(localStorage.getItem("orders")) || [];
const visitors = JSON.parse(localStorage.getItem("visitors")) || [];

stats.innerHTML =
`👥 الزوار: ${visitors.length} | 📦 الطلبات: ${orders.length}`;

ordersBody.innerHTML="";
orders.forEach((o,i)=>{
ordersBody.innerHTML+=`
<tr>
<td>${i+1}</td>
<td>${o.user}</td>
<td>${o.robux}</td>
<td>${o.phone}</td>
<td>${o.status}</td>
<td><button onclick="finishOrder(${o.id})">✔</button></td>
</tr>`;
});
}

function finishOrder(id){
let orders = JSON.parse(localStorage.getItem("orders"));
orders = orders.map(o=>o.id===id?{...o,status:"مكتمل"}:o);
localStorage.setItem("orders",JSON.stringify(orders));
loadAdmin();
}
