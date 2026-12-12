const products=[
{id:"phantom",name:"PHANTOM PREMIUM EDITION",art:"PHANTOM",prices:[["1h",8000],["3h",11000],["6h",13000],["12h",16000],["1d",25000],["3d",50000],["7d",100000],["15d",140000],["30d",200000]]},
{id:"dekking",name:"DEKKING WIRE",art:"DEKKING",prices:[["6 ຊົ່ວໂມງ",7500],["12 ຊົ່ວໂມງ",15000],["1 ມື້",23000],["3 ມື້",34000],["7 ມື້",55800],["30 ມື້",170000]]}
];
const money=n=>new Intl.NumberFormat("en-US").format(n)+" ກີບ";
const list=document.getElementById("product-list");
list.innerHTML=products.map(p=>`<article class="product-card"><div class="product-art">${p.art}</div><div class="product-body"><h3>${p.name}</h3><div class="price-list">${p.prices.map(([d,v])=>`<div class="price-item"><span>${d}</span><b>${money(v)}</b></div>`).join("")}</div><button class="btn primary" data-buy="${p.id}">ສັ່ງຊື້</button></div></article>`).join("");
const modal=document.getElementById("order-modal"), duration=document.getElementById("duration");
function openOrder(id){const p=products.find(x=>x.id===id);document.getElementById("product-id").value=id;document.getElementById("product-name").value=p.name;duration.innerHTML=p.prices.map(([d,v],i)=>`<option value="${i}">${d} — ${money(v)}</option>`).join("");updateTotal();modal.hidden=false;}
function updateTotal(){const p=products.find(x=>x.id===document.getElementById("product-id").value);document.getElementById("total").textContent=money(p.prices[Number(duration.value)][1]);}
list.addEventListener("click",e=>{const b=e.target.closest("[data-buy]");if(b)openOrder(b.dataset.buy);});
duration.addEventListener("change",updateTotal);
document.getElementById("close-modal").onclick=()=>modal.hidden=true;
modal.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true;});
document.getElementById("order-form").addEventListener("submit",e=>{e.preventDefault();const p=products.find(x=>x.id===document.getElementById("product-id").value),[term,price]=p.prices[Number(duration.value)];const orders=JSON.parse(localStorage.getItem("pz_orders")||"[]");orders.unshift({time:new Date().toLocaleString(),customer:document.getElementById("customer-name").value.trim(),contact:document.getElementById("customer-contact").value.trim(),product:p.name,term,price,status:"ລໍຖ້າຕິດຕໍ່"});localStorage.setItem("pz_orders",JSON.stringify(orders));modal.hidden=true;e.target.reset();const t=document.getElementById("toast");t.textContent="ບັນທຶກຄຳສັ່ງທົດລອງແລ້ວ";t.style.display="block";setTimeout(()=>t.style.display="none",3000);});
