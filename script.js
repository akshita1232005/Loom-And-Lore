const products = [
  {id:1,name:"Terracotta Table Vase",category:"Decor",price:899,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Woven Jute Basket",category:"Handicrafts",price:1199,tag:"HANDWOVEN",image:"https://images.unsplash.com/photo-1591129841117-3adfd313e34f?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Textured Cushion Cover",category:"Textiles",price:649,tag:"SOFT LAYERS",image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Decorative Ceramic Bowl",category:"Decor",price:749,tag:"ARTISAN STYLE",image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Handcrafted Wall Accent",category:"Handicrafts",price:1499,tag:"STATEMENT PIECE",image:"https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Natural Linen Throw",category:"Textiles",price:1599,tag:"EVERYDAY COMFORT",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"Wooden Serving Tray",category:"Handicrafts",price:999,tag:"WARM DETAILS",image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Minimal Table Decor",category:"Decor",price:599,tag:"SMALL JOYS",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"}
];
let cart = [];
const grid=document.getElementById("productGrid"), cartItems=document.getElementById("cartItems");
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(category="All"){
  grid.innerHTML=products.filter(p=>category==="All"||p.category===category).map(p=>`
    <article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category}</span><strong>${money(p.price)}</strong></div></div></article>`).join("");
}
function renderCart(){
  const count=cart.reduce((s,i)=>s+i.qty,0), total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartTotal").textContent=money(total);
  cartItems.innerHTML=cart.length?cart.map(i=>`<div class="cart-row"><img src="${i.image}" alt=""><div><h4>${i.name}</h4><p>${money(i.price)}</p><div class="qty-controls"><button data-qty="${i.id}" data-change="-1">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-change="1">+</button></div></div><strong>${money(i.price*i.qty)}</strong></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';
}
function toast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});renderCart();toast(`${p.name} added to your bag`)});
cartItems.addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const item=cart.find(x=>x.id===Number(b.dataset.qty));item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);renderCart()});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show")}function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.category)});
const modal=document.getElementById("checkoutModal");
document.getElementById("checkout").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty");return}closeCart();modal.classList.add("show")});
document.getElementById("closeModal").addEventListener("click",()=>modal.classList.remove("show"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});
document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();modal.classList.remove("show");cart=[];renderCart();toast("Demo order placed! No payment was collected.");e.target.reset()});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterNote").textContent="Thanks for joining our demo list!";e.target.reset()});
document.querySelector(".menu-toggle").addEventListener("click",()=>{const n=document.querySelector(".nav");n.classList.toggle("open");document.querySelector(".menu-toggle").setAttribute("aria-expanded",n.classList.contains("open"))});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
renderProducts();renderCart();
