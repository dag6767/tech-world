const devices = [
  {name:"iPhone 15 Pro",brand:"Apple",type:"Смартфон",price:99990,year:2023,display:"6.1″ OLED",chip:"A17 Pro",camera:"48 Мп",ram:"8 ГБ"},
  {name:"iPhone 15",brand:"Apple",type:"Смартфон",price:79990,year:2023,display:"6.1″ OLED",chip:"A16 Bionic",camera:"48 Мп",ram:"6 ГБ"},
  {name:"iPhone 14 Pro",brand:"Apple",type:"Смартфон",price:89990,year:2022,display:"6.1″ OLED",chip:"A16 Bionic",camera:"48 Мп",ram:"6 ГБ"},
  {name:"iPhone 13",brand:"Apple",type:"Смартфон",price:59990,year:2021,display:"6.1″ OLED",chip:"A15 Bionic",camera:"12 Мп",ram:"4 ГБ"},
  {name:"Galaxy S24 Ultra",brand:"Samsung",type:"Смартфон",price:119990,year:2024,display:"6.8″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"200 Мп",ram:"12 ГБ"},
  {name:"Galaxy S24",brand:"Samsung",type:"Смартфон",price:79990,year:2024,display:"6.2″ AMOLED",chip:"Exynos 2400",camera:"50 Мп",ram:"8 ГБ"},
  {name:"Pixel 9 Pro",brand:"Google",type:"Смартфон",price:99990,year:2024,display:"6.3″ OLED",chip:"Tensor G4",camera:"50 Мп",ram:"16 ГБ"},
  {name:"Xiaomi 14",brand:"Xiaomi",type:"Смартфон",price:69990,year:2024,display:"6.36″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ"},
  {name:"Redmi Note 13 Pro",brand:"Xiaomi",type:"Смартфон",price:29990,year:2024,display:"6.67″ AMOLED",chip:"Snapdragon 7s Gen 2",camera:"200 Мп",ram:"8 ГБ"},
  {name:"OnePlus 12",brand:"OnePlus",type:"Смартфон",price:74990,year:2024,display:"6.82″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ"},
  {name:"MacBook Air M3",brand:"Apple",type:"Ноутбук",price:129990,year:2024,display:"13.6″",chip:"Apple M3",camera:"1080p",ram:"8 ГБ"},
  {name:"ROG Zephyrus G14",brand:"ASUS",type:"Ноутбук",price:159990,year:2024,display:"14″ OLED",chip:"Ryzen 9",camera:"1080p",ram:"16 ГБ"},
  {name:"iPad Air M2",brand:"Apple",type:"Планшет",price:69990,year:2024,display:"11″",chip:"Apple M2",camera:"12 Мп",ram:"8 ГБ"},
  {name:"AirPods Pro 2",brand:"Apple",type:"Наушники",price:24990,year:2023,display:"Нет",chip:"H2",camera:"Нет",ram:"Нет"},
  {name:"Galaxy Watch6",brand:"Samsung",type:"Часы",price:19990,year:2023,display:"AMOLED",chip:"Exynos W930",camera:"Нет",ram:"2 ГБ"}
];

const $ = s => document.querySelector(s);
const app = document.querySelector("#app") || document.querySelector("main") || document.body;

let favorites = JSON.parse(localStorage.getItem("tw-favorites") || "[]");
let comparison = [];
let search = "";
let category = "Все";
let brand = "Все";

function saveFavorites(){
  localStorage.setItem("tw-favorites",JSON.stringify(favorites));
}

function render(){
  const filtered = devices.filter(d =>
    (category==="Все" || d.type===category) &&
    (brand==="Все" || d.brand===brand) &&
    (d.name+" "+d.brand+" "+d.chip).toLowerCase().includes(search.toLowerCase())
  );

  app.innerHTML = `
    <section class="tw-dashboard">
      <div class="tw-heading">
        <span>TECH WORLD / DATABASE</span>
        <h1>Технологии без границ.</h1>
        <p>Изучай устройства, сравнивай характеристики и выбирай лучшее.</p>
      </div>

      <div class="tw-stats">
        <div><b>${devices.length}</b><span>Устройств</span></div>
        <div><b>${new Set(devices.map(d=>d.brand)).size}</b><span>Брендов</span></div>
        <div><b>${comparison.length}</b><span>В сравнении</span></div>
        <div><b>${favorites.length}</b><span>Избранное</span></div>
      </div>

      <h2>Каталог устройств</h2>
      <input id="tw-search" placeholder="Поиск устройства..." value="${search.replace(/"/g,"&quot;")}">

      <div class="tw-filters">
        <select id="tw-category">
          ${["Все","Смартфон","Ноутбук","Планшет","Наушники","Часы"].map(x=>`<option ${category===x?"selected":""}>${x}</option>`).join("")}
        </select>
        <select id="tw-brand">
          ${["Все",...new Set(devices.map(d=>d.brand))].map(x=>`<option ${brand===x?"selected":""}>${x}</option>`).join("")}
        </select>
      </div>

      <div class="tw-grid">
        ${filtered.map(d=>`
          <article class="tw-card">
            <div class="tw-device-icon">${d.type==="Смартфон"?"📱":d.type==="Ноутбук"?"💻":d.type==="Планшет"?"▣":d.type==="Часы"?"⌚":"🎧"}</div>
            <small>${d.brand} · ${d.year}</small>
            <h3>${d.name}</h3>
            <p>${d.display} · ${d.chip}</p>
            <p>Камера: ${d.camera} · ОЗУ: ${d.ram}</p>
            <strong>${d.price.toLocaleString("ru-RU")} ₽</strong>
            <div class="tw-actions">
              <button data-fav="${d.name}">${favorites.includes(d.name)?"♥":"♡"} Избранное</button>
              <button data-compare="${d.name}">${comparison.includes(d.name)?"✓":"＋"} Сравнить</button>
            </div>
          </article>
        `).join("") || "<p>Ничего не найдено.</p>"}
      </div>

      <h2>Сравнение устройств (${comparison.length}/4)</h2>
      <div class="tw-compare">
        ${comparison.map(name=>{
          const d=devices.find(x=>x.name===name);
          return `<div><b>${d.name}</b><p>${d.chip}</p><p>${d.display}</p><p>${d.camera}</p><button data-remove="${name}">Убрать</button></div>`;
        }).join("") || "<p>Добавь устройства кнопкой «Сравнить».</p>"}
      </div>
    </section>
  `;

  $("#tw-search").addEventListener("input",e=>{search=e.target.value;render();const el=$("#tw-search");el.focus();el.setSelectionRange(search.length,search.length)});
  $("#tw-category").addEventListener("change",e=>{category=e.target.value;render()});
  $("#tw-brand").addEventListener("change",e=>{brand=e.target.value;render()});

  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
    const n=b.dataset.fav;
    favorites=favorites.includes(n)?favorites.filter(x=>x!==n):[...favorites,n];
    saveFavorites();render();
  });

  document.querySelectorAll("[data-compare]").forEach(b=>b.onclick=()=>{
    const n=b.dataset.compare;
    if(comparison.includes(n)) comparison=comparison.filter(x=>x!==n);
    else if(comparison.length<4) comparison.push(n);
    else alert("Можно сравнить максимум 4 устройства.");
    render();
  });

  document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{
    comparison=comparison.filter(x=>x!==b.dataset.remove);render();
  });
}

const style=document.createElement("style");
style.textContent=`
.tw-dashboard{max-width:1200px;margin:auto;padding:24px;color:inherit;font-family:inherit}
.tw-heading{padding:35px 0}.tw-heading span{color:#a78bfa;letter-spacing:3px;font-size:12px}
.tw-heading h1{font-size:clamp(30px,6vw,58px);margin:18px 0}
.tw-heading p{opacity:.7}.tw-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0 45px}
.tw-stats div,.tw-card,.tw-compare>div{background:rgba(130,100,200,.09);border:1px solid rgba(160,130,220,.2);border-radius:18px;padding:17px}
.tw-stats b,.tw-stats span{display:block}.tw-stats b{font-size:27px}.tw-stats span{opacity:.65;font-size:12px}
.tw-dashboard h2{margin:30px 0 16px}.tw-dashboard input,.tw-dashboard select{background:#171522;color:inherit;border:1px solid #49405e;border-radius:12px;padding:13px;margin:5px;max-width:100%}
.tw-filters{margin:10px 0}.tw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:15px;margin-top:18px}
.tw-card{transition:.2s}.tw-card:hover{transform:translateY(-4px);border-color:#a78bfa}
.tw-card small{opacity:.65}.tw-card h3{margin:9px 0}.tw-card p{font-size:13px;opacity:.75}.tw-card strong{font-size:19px}
.tw-device-icon{font-size:38px;margin-bottom:12px}.tw-actions{display:flex;gap:7px;margin-top:15px;flex-wrap:wrap}
.tw-dashboard button{background:#7652d5;color:white;border:0;border-radius:10px;padding:10px;cursor:pointer}
.tw-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
@media(max-width:500px){.tw-stats{grid-template-columns:repeat(2,1fr)}.tw-dashboard{padding:15px}}
`;
document.head.appendChild(style);
render();
