const devices = [];

function addIphones(year, models, screen, chip, camera, ram) {
  models.forEach(([name, display]) => {
    devices.push({
      name,
      brand: "Apple",
      type: "Смартфон",
      year,
      display: display || screen,
      chip,
      camera,
      ram,
      price: 0
    });
  });
}

addIphones(2020, [
  ["iPhone 12 mini","5.4″ OLED"],
  ["iPhone 12","6.1″ OLED"],
  ["iPhone 12 Pro","6.1″ OLED"],
  ["iPhone 12 Pro Max","6.7″ OLED"]
], "6.1″ OLED","A14 Bionic","12 Мп","4–6 ГБ");

addIphones(2021, [
  ["iPhone 13 mini","5.4″ OLED"],
  ["iPhone 13","6.1″ OLED"],
  ["iPhone 13 Pro","6.1″ OLED"],
  ["iPhone 13 Pro Max","6.7″ OLED"]
], "6.1″ OLED","A15 Bionic","12 Мп","4–6 ГБ");

addIphones(2022, [
  ["iPhone 14","6.1″ OLED"],
  ["iPhone 14 Plus","6.7″ OLED"],
  ["iPhone 14 Pro","6.1″ OLED"],
  ["iPhone 14 Pro Max","6.7″ OLED"]
], "6.1″ OLED","A16 Bionic / A15 Bionic","12–48 Мп","6 ГБ");

addIphones(2023, [
  ["iPhone 15","6.1″ OLED"],
  ["iPhone 15 Plus","6.7″ OLED"],
  ["iPhone 15 Pro","6.1″ OLED"],
  ["iPhone 15 Pro Max","6.7″ OLED"]
], "6.1″ OLED","A16 Bionic / A17 Pro","48 Мп","6–8 ГБ");

addIphones(2024, [
  ["iPhone 16e","6.1″ OLED"],
  ["iPhone 16","6.1″ OLED"],
  ["iPhone 16 Plus","6.7″ OLED"],
  ["iPhone 16 Pro","6.3″ OLED"],
  ["iPhone 16 Pro Max","6.9″ OLED"]
], "6.1″ OLED","A18 / A18 Pro","48 Мп","8 ГБ");

addIphones(2025, [
  ["iPhone 17e","6.1″ OLED"],
  ["iPhone 17","6.3″ OLED"],
  ["iPhone Air","6.5″ OLED"],
  ["iPhone 17 Pro","6.3″ OLED"],
  ["iPhone 17 Pro Max","6.9″ OLED"]
], "6.3″ OLED","A19 / A19 Pro","48 Мп","8–12 ГБ");

addIphones(2026, [
  ["iPhone 18 Pro","6.3″ OLED"],
  ["iPhone 18 Pro Max","6.9″ OLED"],
  ["iPhone Duo","7.6″ внутренний / 5.4″ внешний"]
], "OLED","A20 Pro","48 Мп / система камер","уточняется");

devices.push(
  {name:"Galaxy S24 Ultra",brand:"Samsung",type:"Смартфон",year:2024,display:"6.8″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"200 Мп",ram:"12 ГБ",price:119990},
  {name:"Galaxy S24",brand:"Samsung",type:"Смартфон",year:2024,display:"6.2″ AMOLED",chip:"Exynos 2400",camera:"50 Мп",ram:"8 ГБ",price:79990},
  {name:"Pixel 9 Pro",brand:"Google",type:"Смартфон",year:2024,display:"6.3″ OLED",chip:"Tensor G4",camera:"50 Мп",ram:"16 ГБ",price:99990},
  {name:"Xiaomi 14",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.36″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ",price:69990},
  {name:"Redmi Note 13 Pro",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.67″ AMOLED",chip:"Snapdragon 7s Gen 2",camera:"200 Мп",ram:"8 ГБ",price:29990},
  {name:"OnePlus 12",brand:"OnePlus",type:"Смартфон",year:2024,display:"6.82″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ",price:74990},
  {name:"MacBook Air M3",brand:"Apple",type:"Ноутбук",year:2024,display:"13.6″",chip:"Apple M3",camera:"1080p",ram:"8 ГБ",price:129990},
  {name:"ROG Zephyrus G14",brand:"ASUS",type:"Ноутбук",year:2024,display:"14″ OLED",chip:"Ryzen 9",camera:"1080p",ram:"16 ГБ",price:159990},
  {name:"iPad Air M2",brand:"Apple",type:"Планшет",year:2024,display:"11″",chip:"Apple M2",camera:"12 Мп",ram:"8 ГБ",price:69990},
  {name:"AirPods Pro 2",brand:"Apple",type:"Наушники",year:2023,display:"Нет",chip:"H2",camera:"Нет",ram:"Нет",price:24990},
  {name:"Galaxy Watch6",brand:"Samsung",type:"Часы",year:2023,display:"AMOLED",chip:"Exynos W930",camera:"Нет",ram:"2 ГБ",price:19990}
);

const $ = s => document.querySelector(s); 
devices.push(
  // SAMSUNG GALAXY
  {name:"Galaxy S23",brand:"Samsung",type:"Смартфон",year:2023,display:"6.1″ AMOLED 120 Гц",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy S23+",brand:"Samsung",type:"Смартфон",year:2023,display:"6.6″ AMOLED 120 Гц",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy S23 Ultra",brand:"Samsung",type:"Смартфон",year:2023,display:"6.8″ AMOLED 120 Гц",chip:"Snapdragon 8 Gen 2",camera:"200 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy S23 FE",brand:"Samsung",type:"Смартфон",year:2023,display:"6.4″ AMOLED",chip:"Exynos 2200",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy S24+",brand:"Samsung",type:"Смартфон",year:2024,display:"6.7″ AMOLED",chip:"Exynos 2400",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy S24 FE",brand:"Samsung",type:"Смартфон",year:2024,display:"6.7″ AMOLED",chip:"Exynos 2400e",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy S25",brand:"Samsung",type:"Смартфон",year:2025,display:"6.2″ AMOLED",chip:"Snapdragon 8 Elite",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy S25+",brand:"Samsung",type:"Смартфон",year:2025,display:"6.7″ AMOLED",chip:"Snapdragon 8 Elite",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy S25 Ultra",brand:"Samsung",type:"Смартфон",year:2025,display:"6.9″ AMOLED",chip:"Snapdragon 8 Elite",camera:"200 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy Z Flip6",brand:"Samsung",type:"Смартфон",year:2024,display:"6.7″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy Z Fold6",brand:"Samsung",type:"Смартфон",year:2024,display:"7.6″ складной AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy A55",brand:"Samsung",type:"Смартфон",year:2024,display:"6.6″ AMOLED",chip:"Exynos 1480",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy A35",brand:"Samsung",type:"Смартфон",year:2024,display:"6.6″ AMOLED",chip:"Exynos 1380",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy A56",brand:"Samsung",type:"Смартфон",year:2025,display:"6.7″ AMOLED",chip:"Exynos 1580",camera:"50 Мп",ram:"8 ГБ",price:0},

  // GOOGLE PIXEL
  {name:"Pixel 7",brand:"Google",type:"Смартфон",year:2022,display:"6.3″ OLED",chip:"Google Tensor G2",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Pixel 7 Pro",brand:"Google",type:"Смартфон",year:2022,display:"6.7″ OLED",chip:"Google Tensor G2",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Pixel 8",brand:"Google",type:"Смартфон",year:2023,display:"6.2″ OLED",chip:"Google Tensor G3",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Pixel 8 Pro",brand:"Google",type:"Смартфон",year:2023,display:"6.7″ OLED",chip:"Google Tensor G3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Pixel 8a",brand:"Google",type:"Смартфон",year:2024,display:"6.1″ OLED",chip:"Google Tensor G3",camera:"64 Мп",ram:"8 ГБ",price:0},
  {name:"Pixel 9",brand:"Google",type:"Смартфон",year:2024,display:"6.3″ OLED",chip:"Google Tensor G4",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Pixel 9 Pro XL",brand:"Google",type:"Смартфон",year:2024,display:"6.8″ OLED",chip:"Google Tensor G4",camera:"50 Мп",ram:"16 ГБ",price:0},
  {name:"Pixel 9 Pro Fold",brand:"Google",type:"Смартфон",year:2024,display:"8″ складной OLED",chip:"Google Tensor G4",camera:"48 Мп",ram:"16 ГБ",price:0},

  // XIAOMI / REDMI / POCO
  {name:"Xiaomi 13",brand:"Xiaomi",type:"Смартфон",year:2023,display:"6.36″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Xiaomi 13 Pro",brand:"Xiaomi",type:"Смартфон",year:2023,display:"6.73″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Xiaomi 13 Ultra",brand:"Xiaomi",type:"Смартфон",year:2023,display:"6.73″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Xiaomi 14 Pro",brand:"Xiaomi",type:"Смартфон",year:2023,display:"6.73″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Xiaomi 14 Ultra",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.73″ AMOLED",chip:"Snapdragon 8 Gen 3",camera:"50 Мп",ram:"16 ГБ",price:0},
  {name:"Xiaomi 15",brand:"Xiaomi",type:"Смартфон",year:2025,display:"6.36″ AMOLED",chip:"Snapdragon 8 Elite",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Xiaomi 15 Ultra",brand:"Xiaomi",type:"Смартфон",year:2025,display:"6.73″ AMOLED",chip:"Snapdragon 8 Elite",camera:"50 Мп",ram:"16 ГБ",price:0},
  {name:"Redmi Note 12",brand:"Xiaomi",type:"Смартфон",year:2023,display:"6.67″ AMOLED",chip:"Snapdragon 685",camera:"50 Мп",ram:"4 ГБ",price:0},
  {name:"Redmi Note 12 Pro",brand:"Xiaomi",type:"Смартфон",year:2022,display:"6.67″ AMOLED",chip:"Dimensity 1080",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Redmi Note 13",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.67″ AMOLED",chip:"Snapdragon 685",camera:"108 Мп",ram:"6 ГБ",price:0},
  {name:"Redmi Note 13 Pro+",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.67″ AMOLED",chip:"Dimensity 7200 Ultra",camera:"200 Мп",ram:"12 ГБ",price:0},
  {name:"Redmi Note 14 Pro+",brand:"Xiaomi",type:"Смартфон",year:2025,display:"6.67″ AMOLED",chip:"Snapdragon 7s Gen 3",camera:"200 Мп",ram:"12 ГБ",price:0},
  {name:"POCO X6 Pro",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.67″ AMOLED",chip:"Dimensity 8300 Ultra",camera:"64 Мп",ram:"12 ГБ",price:0},
  {name:"POCO F6",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.67″ AMOLED",chip:"Snapdragon 8s Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"POCO F6 Pro",brand:"Xiaomi",type:"Смартфон",year:2024,display:"6.67″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"POCO X7 Pro",brand:"Xiaomi",type:"Смартфон",year:2025,display:"6.67″ AMOLED",chip:"Dimensity 8400 Ultra",camera:"50 Мп",ram:"12 ГБ",price:0},

  // ONEPLUS / MOTOROLA / NOTHING
  {name:"OnePlus 11",brand:"OnePlus",type:"Смартфон",year:2023,display:"6.7″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"OnePlus 12R",brand:"OnePlus",type:"Смартфон",year:2024,display:"6.78″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"16 ГБ",price:0},
  {name:"OnePlus 13",brand:"OnePlus",type:"Смартфон",year:2025,display:"6.82″ AMOLED",chip:"Snapdragon 8 Elite",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"OnePlus Nord 4",brand:"OnePlus",type:"Смартфон",year:2024,display:"6.74″ AMOLED",chip:"Snapdragon 7+ Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Motorola Edge 50 Pro",brand:"Motorola",type:"Смартфон",year:2024,display:"6.7″ pOLED",chip:"Snapdragon 7 Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Motorola Razr 50 Ultra",brand:"Motorola",type:"Смартфон",year:2024,display:"6.9″ складной pOLED",chip:"Snapdragon 8s Gen 3",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Nothing Phone (2)",brand:"Nothing",type:"Смартфон",year:2023,display:"6.7″ OLED",chip:"Snapdragon 8+ Gen 1",camera:"50 Мп",ram:"12 ГБ",price:0},
  {name:"Nothing Phone (2a)",brand:"Nothing",type:"Смартфон",year:2024,display:"6.7″ AMOLED",chip:"Dimensity 7200 Pro",camera:"50 Мп",ram:"8 ГБ",price:0},
  {name:"Nothing Phone (3a)",brand:"Nothing",type:"Смартфон",year:2025,display:"6.77″ AMOLED",chip:"Snapdragon 7s Gen 3",camera:"50 Мп",ram:"8 ГБ",price:0},

  // TABLETS
  {name:"iPad 10",brand:"Apple",type:"Планшет",year:2022,display:"10.9″ Liquid Retina",chip:"A14 Bionic",camera:"12 Мп",ram:"4 ГБ",price:0},
  {name:"iPad mini 6",brand:"Apple",type:"Планшет",year:2021,display:"8.3″ Liquid Retina",chip:"A15 Bionic",camera:"12 Мп",ram:"4 ГБ",price:0},
  {name:"iPad mini 7",brand:"Apple",type:"Планшет",year:2024,display:"8.3″ Liquid Retina",chip:"A17 Pro",camera:"12 Мп",ram:"8 ГБ",price:0},
  {name:"iPad Pro M4",brand:"Apple",type:"Планшет",year:2024,display:"11″ OLED",chip:"Apple M4",camera:"12 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy Tab S9",brand:"Samsung",type:"Планшет",year:2023,display:"11″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"13 Мп",ram:"8 ГБ",price:0},
  {name:"Galaxy Tab S9 Ultra",brand:"Samsung",type:"Планшет",year:2023,display:"14.6″ AMOLED",chip:"Snapdragon 8 Gen 2",camera:"13 Мп",ram:"12 ГБ",price:0},
  {name:"Galaxy Tab S10 Ultra",brand:"Samsung",type:"Планшет",year:2024,display:"14.6″ AMOLED",chip:"Dimensity 9300+",camera:"13 Мп",ram:"12 ГБ",price:0},
  {name:"Xiaomi Pad 6",brand:"Xiaomi",type:"Планшет",year:2023,display:"11″ LCD 144 Гц",chip:"Snapdragon 870",camera:"13 Мп",ram:"8 ГБ",price:0},
  {name:"Xiaomi Pad 6S Pro",brand:"Xiaomi",type:"Планшет",year:2024,display:"12.4″ LCD 144 Гц",chip:"Snapdragon 8 Gen 2",camera:"50 Мп",ram:"8 ГБ",price:0},

  // LAPTOPS
  {name:"MacBook Air M2",brand:"Apple",type:"Ноутбук",year:2022,display:"13.6″",chip:"Apple M2",camera:"1080p",ram:"8 ГБ",price:0},
  {name:"MacBook Air M3 15",brand:"Apple",type:"Ноутбук",year:2024,display:"15.3″",chip:"Apple M3",camera:"1080p",ram:"8 ГБ",price:0},
  {name:"MacBook Pro M3 Pro",brand:"Apple",type:"Ноутбук",year:2023,display:"14.2″ Liquid Retina XDR",chip:"Apple M3 Pro",camera:"1080p",ram:"18 ГБ",price:0},
  {name:"MacBook Pro M4",brand:"Apple",type:"Ноутбук",year:2024,display:"14.2″ Liquid Retina XDR",chip:"Apple M4",camera:"12 Мп",ram:"16 ГБ",price:0},
  {name:"ASUS Zenbook 14 OLED",brand:"ASUS",type:"Ноутбук",year:2024,display:"14″ OLED",chip:"Intel Core Ultra",camera:"1080p",ram:"16 ГБ",price:0},
  {name:"ASUS ROG Strix G16",brand:"ASUS",type:"Ноутбук",year:2024,display:"16″ IPS",chip:"Intel Core i9",camera:"1080p",ram:"16 ГБ",price:0},
  {name:"Lenovo Legion Pro 5",brand:"Lenovo",type:"Ноутбук",year:2024,display:"16″ IPS",chip:"AMD Ryzen 7",camera:"1080p",ram:"16 ГБ",price:0},
  {name:"Lenovo Yoga Slim 7",brand:"Lenovo",type:"Ноутбук",year:2024,display:"14″ OLED",chip:"AMD Ryzen 7",camera:"1080p",ram:"16 ГБ",price:0},
  {name:"HP Spectre x360 14",brand:"HP",type:"Ноутбук",year:2024,display:"14″ OLED",chip:"Intel Core Ultra 7",camera:"9 Мп",ram:"16 ГБ",price:0},
  {name:"Dell XPS 16",brand:"Dell",type:"Ноутбук",year:2024,display:"16″ OLED",chip:"Intel Core Ultra 7",camera:"1080p",ram:"16 ГБ",price:0},

  // AUDIO
  {name:"AirPods 3",brand:"Apple",type:"Наушники",year:2021,display:"Нет",chip:"H1",camera:"Нет",ram:"Нет",price:0},
  {name:"AirPods 4",brand:"Apple",type:"Наушники",year:2024,display:"Нет",chip:"H2",camera:"Нет",ram:"Нет",price:0},
  {name:"AirPods Max USB-C",brand:"Apple",type:"Наушники",year:2024,display:"Нет",chip:"H1",camera:"Нет",ram:"Нет",price:0},
  {name:"Sony WH-1000XM5",brand:"Sony",type:"Наушники",year:2022,display:"Нет",chip:"Интегрированный процессор",camera:"Нет",ram:"Нет",price:0},
  {name:"Sony WF-1000XM5",brand:"Sony",type:"Наушники",year:2023,display:"Нет",chip:"V2",camera:"Нет",ram:"Нет",price:0},
  {name:"Samsung Galaxy Buds3 Pro",brand:"Samsung",type:"Наушники",year:2024,display:"Нет",chip:"Bluetooth Audio",camera:"Нет",ram:"Нет",price:0},
  {name:"Nothing Ear",brand:"Nothing",type:"Наушники",year:2024,display:"Нет",chip:"Wireless Audio",camera:"Нет",ram:"Нет",price:0},

  // SMARTWATCHES
  {name:"Apple Watch SE 2",brand:"Apple",type:"Часы",year:2022,display:"OLED",chip:"S8",camera:"Нет",ram:"Нет",price:0},
  {name:"Apple Watch Series 9",brand:"Apple",type:"Часы",year:2023,display:"OLED",chip:"S9",camera:"Нет",ram:"Нет",price:0},
  {name:"Apple Watch Series 10",brand:"Apple",type:"Часы",year:2024,display:"OLED",chip:"S10",camera:"Нет",ram:"Нет",price:0},
  {name:"Apple Watch Ultra 2",brand:"Apple",type:"Часы",year:2023,display:"OLED",chip:"S9",camera:"Нет",ram:"Нет",price:0},
  {name:"Galaxy Watch5 Pro",brand:"Samsung",type:"Часы",year:2022,display:"AMOLED",chip:"Exynos W920",camera:"Нет",ram:"1.5 ГБ",price:0},
  {name:"Galaxy Watch7",brand:"Samsung",type:"Часы",year:2024,display:"AMOLED",chip:"Exynos W1000",camera:"Нет",ram:"2 ГБ",price:0},
  {name:"Galaxy Watch Ultra",brand:"Samsung",type:"Часы",year:2024,display:"AMOLED",chip:"Exynos W1000",camera:"Нет",ram:"2 ГБ",price:0}
);

const app = document.querySelector("#app") || document.querySelector("main") || document.body;

let favorites = JSON.parse(localStorage.getItem("tw-favorites") || "[]");
let comparison = [];
let search = "";
let category = "Все";
let brand = "Все";

function saveFavorites() {
  localStorage.setItem("tw-favorites", JSON.stringify(favorites));
}

function render() {
  const filtered = devices.filter(d =>
    (category === "Все" || d.type === category) &&
    (brand === "Все" || d.brand === brand) &&
    (d.name + " " + d.brand + " " + d.chip).toLowerCase().includes(search.toLowerCase())
  );

  app.innerHTML = `
    <section class="tw-dashboard">
      <div class="tw-heading">
        <span>TECH WORLD / DEVICE DATABASE</span>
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
            <strong>${d.price ? d.price.toLocaleString("ru-RU")+" ₽" : "Цена уточняется"}</strong>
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
          return `<div><b>${d.name}</b><p>${d.chip}</p><p>${d.display}</p><p>${d.camera}</p><p>ОЗУ: ${d.ram}</p><button data-remove="${name}">Убрать</button></div>`;
        }).join("") || "<p>Добавь устройства кнопкой «Сравнить».</p>"}
      </div>

      <h2>Избранное (${favorites.length})</h2>
      <div class="tw-favorites">
        ${favorites.map(name=>`<p>${name}</p>`).join("") || "<p>Пока ничего не сохранено.</p>"}
      </div>
    </section>
  `;

  $("#tw-search").addEventListener("input", e => {
    search = e.target.value;
    render();
    const el = $("#tw-search");
    el.focus();
    el.setSelectionRange(search.length, search.length);
  });

  $("#tw-category").addEventListener("change", e => {
    category = e.target.value;
    render();
  });

  $("#tw-brand").addEventListener("change", e => {
    brand = e.target.value;
    render();
  });

  document.querySelectorAll("[data-fav]").forEach(b => b.onclick = () => {
    const n = b.dataset.fav;
    favorites = favorites.includes(n) ? favorites.filter(x=>x!==n) : [...favorites,n];
    saveFavorites();
    render();
  });

  document.querySelectorAll("[data-compare]").forEach(b => b.onclick = () => {
    const n = b.dataset.compare;
    if (comparison.includes(n)) comparison = comparison.filter(x=>x!==n);
    else if (comparison.length < 4) comparison.push(n);
    else alert("Можно сравнить максимум 4 устройства.");
    render();
  });

  document.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    comparison = comparison.filter(x=>x!==b.dataset.remove);
    render();
  });
}

const style = document.createElement("style");
style.textContent = `
.tw-dashboard{max-width:1200px;margin:auto;padding:24px;color:inherit;font-family:inherit}
.tw-heading{padding:35px 0}
.tw-heading span{color:#a78bfa;letter-spacing:3px;font-size:12px}
.tw-heading h1{font-size:clamp(30px,6vw,58px);margin:18px 0}
.tw-heading p{opacity:.7}
.tw-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0 45px}
.tw-stats div,.tw-card,.tw-compare>div{background:rgba(130,100,200,.09);border:1px solid rgba(160,130,220,.2);border-radius:18px;padding:17px}
.tw-stats b,.tw-stats span{display:block}
.tw-stats b{font-size:27px}
.tw-stats span{opacity:.65;font-size:12px}
.tw-dashboard h2{margin:30px 0 16px}
.tw-dashboard input,.tw-dashboard select{background:#171522;color:inherit;border:1px solid #49405e;border-radius:12px;padding:13px;margin:5px;max-width:100%}
.tw-filters{margin:10px 0}
.tw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:15px;margin-top:18px}
.tw-card{transition:.2s}
.tw-card:hover{transform:translateY(-4px);border-color:#a78bfa}
.tw-card small{opacity:.65}
.tw-card h3{margin:9px 0}
.tw-card p{font-size:13px;opacity:.75}
.tw-card strong{font-size:19px}
.tw-device-icon{font-size:38px;margin-bottom:12px}
.tw-actions{display:flex;gap:7px;margin-top:15px;flex-wrap:wrap}
.tw-dashboard button{background:#7652d5;color:white;border:0;border-radius:10px;padding:10px;cursor:pointer}
.tw-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
@media(max-width:500px){.tw-stats{grid-template-columns:repeat(2,1fr)}.tw-dashboard{padding:15px}}
`;
document.head.appendChild(style);
render();
