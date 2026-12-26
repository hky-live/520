const sampleStories=[
{id:"story-001",category:"fiction",date:"2026-12-26",cover:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=80",title:{zh:"雨中的约定",id:"Janji di Tengah Hujan"},excerpt:{zh:"有些相遇，始于一场雨。多年以后，我们仍记得那个下午。",id:"Beberapa pertemuan dimulai dari hujan. Bertahun-tahun kemudian, sore itu masih kita ingat."},minutes:8,file:"stories/story-001.html"},
{id:"story-002",category:"real",date:"2026-12-20",cover:"https://images.unsplash.com/photo-1455390582262-044cdeal277a?w=900&q=80",title:{zh:"未寄出的信",id:"Surat yang Tak Pernah Terkirim"},excerpt:{zh:"有些话写在信里，却始终没有寄出。",id:"Ada kata-kata yang ditulis dalam surat, tetapi tak pernah dikirim."},minutes:6,file:"#"},
{id:"story-003",category:"documentary",date:"2026-12-15",cover:"https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&q=80",title:{zh:"岁月里的陪伴",id:"Kebersamaan Sepanjang Usia"},excerpt:{zh:"时间慢慢走过，爱却留在日常的细节里。",id:"Waktu terus berjalan, tetapi cinta tinggal dalam hal-hal kecil sehari-hari."},minutes:10,file:"#"},
{id:"story-004",category:"fiction",date:"2026-12-10",cover:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=80",title:{zh:"最后一个夏天",id:"Musim Panas Terakhir"},excerpt:{zh:"那个夏天结束时，我们都学会了告别。",id:"Saat musim panas itu berakhir, kami belajar mengucapkan selamat tinggal."},minutes:7,file:"#"},
{id:"story-005",category:"real",date:"2026-12-05",cover:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900&q=80",title:{zh:"在世界的另一端",id:"Di Ujung Dunia yang Berbeda"},excerpt:{zh:"距离很远，但两颗心仍努力靠近。",id:"Jarak begitu jauh, tetapi dua hati tetap berusaha mendekat."},minutes:6,file:"#"},
{id:"story-006",category:"documentary",date:"2026-11-28",cover:"https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=900&q=80",title:{zh:"爱的漫长回声",id:"Gema Cinta yang Panjang"},excerpt:{zh:"一段关系如何在岁月中留下温柔的痕迹。",id:"Bagaimana sebuah hubungan meninggalkan jejak lembut sepanjang waktu."},minutes:12,file:"#"}
];
let lang=localStorage.getItem("520-lang")||"zh",filter="all";
const grid=document.getElementById("storyGrid");
const categoryNames={fiction:{zh:"虚构故事",id:"CERITA FIKSI"},real:{zh:"真实故事",id:"CERITA NYATA"},documentary:{zh:"纪实故事",id:"DOKUMENTER"}};
function render(){let q=(document.getElementById("searchInput")?.value||"").toLowerCase();let arr=sampleStories.filter(s=>(filter==="all"||s.category===filter)&&(s.title[lang].toLowerCase().includes(q)||s.excerpt[lang].toLowerCase().includes(q)));if(document.getElementById("sortSelect")?.value==="old")arr.reverse();grid.innerHTML=arr.map(s=>`<article class="story-card"><a href="${s.file}"><img src="${s.cover}" alt=""><p class="category-label">${categoryNames[s.category][lang]}</p><h3>${s.title[lang]}</h3><p>${s.excerpt[lang]}</p><div class="story-meta">${s.date.replaceAll("-",".")}　·　${s.minutes} ${lang==="zh"?"分钟阅读":"MENIT BACA"}</div></a></article>`).join("")||`<p class="muted">${lang==="zh"?"没有找到故事。":"Cerita tidak ditemukan."}</p>`}
function setLang(){
  document.documentElement.lang=lang==="zh"?"zh-CN":"id";
  document.querySelectorAll("[data-zh]").forEach(el=>{let v=el.dataset[lang];if(v!==undefined)el.innerHTML=v});
  document.getElementById("searchInput").placeholder=lang==="zh"?"搜索故事":"Cari cerita";
  document.getElementById("langZh").classList.toggle("active",lang==="zh");
  document.getElementById("langId").classList.toggle("active",lang==="id");
  document.getElementById("langZh").setAttribute("aria-pressed",String(lang==="zh"));
  document.getElementById("langId").setAttribute("aria-pressed",String(lang==="id"));
  document.getElementById("sortSelect").setAttribute("aria-label",lang==="zh"?"排序故事":"Urutkan cerita");
  document.getElementById("themeToggle").setAttribute("aria-label",lang==="zh"?"切换主题":"Ganti tema");
  render();
}
document.getElementById("langZh").onclick=()=>{lang="zh";localStorage.setItem("520-lang",lang);setLang()};
document.getElementById("langId").onclick=()=>{lang="id";localStorage.setItem("520-lang",lang);setLang()};
document.getElementById("themeToggle").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("520-theme",document.body.classList.contains("dark")?"dark":"light")};
if(localStorage.getItem("520-theme")==="dark")document.body.classList.add("dark");
document.querySelectorAll(".pill").forEach(b=>b.onclick=()=>{document.querySelector(".pill.active").classList.remove("active");b.classList.add("active");filter=b.dataset.filter;render()});
document.getElementById("searchInput").addEventListener("input",render);document.getElementById("sortSelect").addEventListener("change",render);setLang();
