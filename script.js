let admin = false;

// Логин для админа
function login() {
  let p = prompt("Пароль:");
  if (p === "ufl123") {
    admin = true;
    document.getElementById("role").innerText = "Админ";

    document.getElementById("matches").setAttribute("contenteditable","true")

    load(); // перезагружаем таблицы, чтобы включить редактирование только для админа
    alert("Вы вошли как админ!");
  } else {
    alert("Неверный пароль!");
  }
}

// Показ слайдов
function showSlide(i) {
  document.querySelectorAll(".slide").forEach((s, index) => {
    s.classList.toggle("active", index === i);
  });
}

// Функция загрузки таблицы и статистики
function load() {
  // Таблица
  let t = document.getElementById("table");
  t.innerHTML = `<tr>
    <th>#</th>
    <th>Команда</th>
    <th>В</th>
    <th>Н</th>
    <th>П</th>
    <th>ЗМ</th>
    <th>ПМ</th>
    <th>РМ</th>
    <th>И</th>
    <th style="color:blue;">ОЧ</th> <!-- последняя колонка -->
  </tr>`;

  let teams = ["IMPERIAL","ЛАЙТ","БРАТИСЛАВА","БРАТЕЕВО","ЧЕРВИ","МЯСНЫЕ ОТТЕНКИ","OLYMPUS","TIGERS","ДПЧ","NELEGAL","IMPULSE","МАТЕРИАЛ","MOSCOW","VECTOR","ЛЕГИОНЕРЫ","TECHNARI"];

  teams.forEach((tname, i) => {
    t.innerHTML += `<tr>
      <td>${i+1}</td>
      <td ${admin ? 'contenteditable="true"' : ''}>${tname}</td>
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- В обычный -->
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- Н -->
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- П -->
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- ЗМ -->
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- ПМ -->
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- РМ -->
      <td ${admin ? 'contenteditable="true"' : ''}>0</td> <!-- И -->
      <td ${admin ? 'contenteditable="true"' : ''} style="color:blue;">0</td> <!-- ОЧ -->
    </tr>`;
  });

  // Статистика
  let s = document.getElementById("stats");
  s.innerHTML = `<tr>
    <th>#</th>
    <th>Игрок</th>
    <th>Команда</th>
    <th>ЗМ</th>
    <th>ГП</th>
    <th>ГД</th>
  </tr>`;

  for (let i = 1; i <= 10; i++) {
    s.innerHTML += `<tr>
      <td>${i}</td>
      <td ${admin ? 'contenteditable="true"' : ''}>Игрок</td>
      <td ${admin ? 'contenteditable="true"' : ''}>-</td>
      <td ${admin ? 'contenteditable="true"' : ''}>0</td>
      <td ${admin ? 'contenteditable="true"' : ''}>0</td>
      <td ${admin ? 'contenteditable="true"' : ''}>0</td>
    </tr>`;
  }

  // Загружаем сохранённые данные из localStorage
  if (localStorage.getItem("table")) t.innerHTML = localStorage.getItem("table");
  if (localStorage.getItem("stats")) s.innerHTML = localStorage.getItem("stats");
  if (localStorage.getItem("matches")) document.getElementById("matches").innerHTML = localStorage.getItem("matches");

  // Теперь только админ может редактировать
  if (!admin) {
    document.querySelectorAll("#table td, #stats td, #matches").forEach(el => {
      el.setAttribute("contenteditable", "false");
    });
  }
}

// Сохранение (только админ)
function save() {
  if (!admin) return alert("Только админ может сохранять!");
  localStorage.setItem("table", document.getElementById("table").innerHTML);
  localStorage.setItem("stats", document.getElementById("stats").innerHTML);
  localStorage.setItem("matches", document.getElementById("matches").innerHTML);
  alert("Сохранено!");
}

// При загрузке страницы
window.onload = () => {
  load();
}
// Партиклы только на слайдах кроме главной
function createParticles() {
  const container = document.createElement('div');
  container.classList.add('particles');
  document.body.appendChild(container);

  for(let i=0;i<50;i++){
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random()*window.innerWidth + 'px';
    p.style.top = window.innerHeight + 'px';
    p.style.animationDuration = (5 + Math.random()*5) + 's';
    container.appendChild(p);
  }
}

window.addEventListener('load', ()=>{
  createParticles();
});
// 1️⃣ Добавляем блики прожекторов на все слайды кроме главной
function addSpotlights() {
  document.querySelectorAll('.slide:not(.active)').forEach(slide=>{
    const left = document.createElement('div');
    left.classList.add('spotlight-left');
    slide.appendChild(left);
    const right = document.createElement('div');
    right.classList.add('spotlight-right');
    slide.appendChild(right);
  });
}

// 2️⃣ Создаём эмодзи на фоне
function addEmojis() {
  const emojis = ['🔥','⚽','⭐'];
  for(let i=0;i<20;i++){
    const e = document.createElement('div');
    e.classList.add('emoji');
    e.style.left = Math.random()*window.innerWidth+'px';
    e.style.top = Math.random()*window.innerHeight+'px';
    e.innerText = emojis[Math.floor(Math.random()*emojis.length)];
    document.body.appendChild(e);
  }
}

// 3️⃣ Мини-вспышки при клике на кнопку "Сохранить"
document.querySelectorAll('button.saveBtn').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const flash = document.createElement('div');
    flash.classList.add('flash');
    flash.style.left = (e.clientX-10)+'px';
    flash.style.top = (e.clientY-10)+'px';
    document.body.appendChild(flash);
    setTimeout(()=>flash.remove(),500);
  });
});

// 4️⃣ Анимация цифр (при изменении) — пример для очков в таблице
function animateNumbers() {
  document.querySelectorAll('td').forEach(td=>{
    if(!isNaN(td.innerText) && td.innerText!=='0'){
      td.style.animation = 'countUp 0.5s ease forwards';
      setTimeout(()=>{ td.style.animation=''; },500);
    }
  });
}

// Инициализация эффектов
window.addEventListener('load', ()=>{
  addSpotlights();
  addEmojis();
  animateNumbers();
});
function sortTable(){
  let rows = Array.from(document.querySelectorAll("#table tr")).slice(1);

  rows.sort((a,b)=>{
    let aPoints = parseInt(a.children[9].innerText) || 0;
    let bPoints = parseInt(b.children[9].innerText) || 0;
    return bPoints - aPoints;
  });

  let table = document.getElementById("table");
  rows.forEach(row=>table.appendChild(row));
}
document.addEventListener("input", function(e){
  if(e.target.tagName==="TD"){
    e.target.style.background = "rgba(0,255,100,0.3)";
    setTimeout(()=>{
      e.target.style.background = "";
    },300);
  }
});
window.onload = function() {
    load();

    // Проверяем, есть ли элементы перед вставкой
    let t = document.getElementById("table");
    if(t && localStorage.getItem("table")) t.innerHTML = localStorage.getItem("table");

    let s = document.getElementById("stats");
    if(s && localStorage.getItem("stats")) s.innerHTML = localStorage.getItem("stats");

    let m = document.getElementById("matches");
    if(m && localStorage.getItem("matches")) m.innerHTML = localStorage.getItem("matches");
};
document.addEventListener("DOMContentLoaded", function() {
    load();

    let t = document.getElementById("table");
    if (t && localStorage.getItem("table")) t.innerHTML = localStorage.getItem("table");

    let s = document.getElementById("stats");
    if (s && localStorage.getItem("stats")) s.innerHTML = localStorage.getItem("stats");

    let m = document.getElementById("matches");
    if (m && localStorage.getItem("matches")) m.innerHTML = localStorage.getItem("matches");

    if (m) m.contentEditable = admin; // только админ может редактировать матчи
});