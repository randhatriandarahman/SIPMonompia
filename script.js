/* ===== PENGATURAN (edit di sini) ===== */
const CONFIG={
  BASE_URL:"", // kosong = otomatis. Isi mis. "https://namaanda.github.io/monompia/" setelah di GitHub Pages
  ADMIN_PASSWORD:"monompia2026", // ganti! (terlihat di kode, bukan keamanan penuh)
  // Google Form tanpa Apps Script: formUrl = ".../formResponse", entries = "entry.123456"
  // csvUrl = link Google Sheets yang di-"Publish to web" format CSV (agar admin bisa membaca)
  SURVEI:{formUrl:"",csvUrl:"",entries:{mode:"",q:Array(15).fill(""),saran:""}},
  LAPORAN:{formUrl:"",csvUrl:"",entries:{nama:"",kontak:"",unit:"",tanggal:"",isi:""}}
};
const QUESTIONS=["Apakah petugas memberikan pelayanan dengan ramah dan sopan?","Apakah petugas memberikan informasi dengan jelas?","Apakah proses pendaftaran mudah dilakukan?","Apakah Anda merasa pelayanan diberikan dengan cepat?","Apakah dokter memberikan penjelasan yang mudah dipahami?","Apakah perawat memberikan pelayanan dengan baik dan ramah?","Apakah petugas cepat merespon kebutuhan Anda?","Apakah Anda merasa aman dan nyaman selama mendapatkan pelayanan?","Apakah kebersihan rumah sakit sudah baik?","Apakah fasilitas rumah sakit memadai?","Apakah petugas menjaga privasi dan kerahasiaan Anda?","Apakah proses administrasi/pembayaran mudah?","Apakah Anda puas dengan pelayanan rumah sakit secara keseluruhan?","Apakah Anda bersedia menggunakan kembali pelayanan dari rumah sakit ini?","Apakah Anda bersedia merekomendasikan rumah sakit ini kepada keluarga/kerabat?"];

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const FALLBACK="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fff" stroke="#c9a227" stroke-width="3"/><path d="M26 14h12v12h12v12H38v12H26V38H14V26h12z" fill="#4aa8d8"/></svg>');
const logo=(c="logo")=>`<img class="${c}" src="logo-monompia.png" alt="Logo RS Monompia" onerror="this.onerror=null;this.src='${FALLBACK}'">`;

/* ===== Latar animasi kesehatan + parallax ===== */
function buildBg(){
  const b=document.createElement("div");b.className="bg";
  b.innerHTML=`<div class="blob" data-speed="0.25" style="width:420px;height:420px;left:-120px;top:5%;background:#9fd8f3"></div>
  <div class="blob" data-speed="0.45" style="width:320px;height:320px;right:-80px;top:40%;background:#f6e3a1"></div>
  <div class="blob" data-speed="0.15" style="width:380px;height:380px;left:30%;top:75%;background:#b9e3f7"></div>
  <svg class="ecg" viewBox="0 0 1200 110" preserveAspectRatio="none"><path d="M0 55H330l20-40 28 85 28-95 26 50H640l20-30 24 70 24-80 22 40H1200"/></svg>`;
  const S=["✚","♥","✚","⚕","✚"];
  for(let i=0;i<22;i++){const s=document.createElement("span");s.className="sym"+(i%4==0?" g":"");s.textContent=S[i%S.length];
    s.style.cssText=`left:${Math.random()*100}%;font-size:${14+Math.random()*30}px;animation-duration:${12+Math.random()*16}s;animation-delay:${-Math.random()*20}s`;b.appendChild(s)}
  document.body.prepend(b);
}
function parallax(){let t=false;const run=()=>{$$("[data-speed]").forEach(e=>e.style.transform=`translateY(${scrollY*e.dataset.speed}px)`);t=false};
  addEventListener("scroll",()=>{if(!t){t=true;requestAnimationFrame(run)}},{passive:true})}

/* ===== Header & footer ===== */
function buildChrome(){
  const L=[["beranda.html","Beranda","beranda"],["survei.html","Survei","survei"],["laporan.html","Pelaporan","laporan"]];
  document.body.insertAdjacentHTML("afterbegin",`<header class="nav"><a class="brand" ${page==="admin"?"":`href="beranda.html"`}>${logo()}<span>RS Monompia</span></a>${page==="admin"?`<b class="badge">Panel Admin</b>`:`<nav>${L.map(l=>`<a href="${l[0]}" class="${l[2]===page?"on":""}">${l[1]}</a>`).join("")}</nav>`}</header>`);
  document.body.insertAdjacentHTML("beforeend",`<footer>${logo("logo")}<p><b>Rumah Sakit Monompia Kotamobagu</b></p><p>Kotamobagu, Sulawesi Utara</p><p>&copy; ${new Date().getFullYear()} RS Monompia. Melayani dengan sepenuh hati.</p></footer>`);
}

/* ===== Penyimpanan ===== */
const store={get(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},add(k,r){const a=store.get(k);a.push(r);localStorage.setItem(k,JSON.stringify(a))}};
async function kirim(key,cfg,rec,fields){
  store.add(key,rec);
  if(!cfg.formUrl)return;
  const p=new URLSearchParams();fields.forEach((id,i)=>id&&p.append(id,rec[i+1]));
  try{await fetch(cfg.formUrl,{method:"POST",mode:"no-cors",body:p})}catch(e){}
}
const now=()=>new Date().toLocaleString("id-ID");

/* ===== Halaman ===== */
function initWelcome(){
  $("#wlogo").innerHTML=logo();
  $("#masuk").onclick=()=>{$("#enter").classList.add("go");setTimeout(()=>location.href="beranda.html",2000)};
}
function initBeranda(){
  $("#hlogo").innerHTML=logo("logo hero-logo");
  const base=CONFIG.BASE_URL||location.href.replace(/[^/]*$/,"");
  [["tempat","#qr-tempat"],["rumah","#qr-rumah"]].forEach(([m,sel])=>{
    const url=base+"survei.html?mode="+m,el=$(sel);
    if(window.QRCode)new QRCode(el,{text:url,width:200,height:200,colorDark:"#12405f",colorLight:"#ffffff"});
    else el.textContent=url;
  });
}
function initSurvei(){
  $("#mode").textContent=new URLSearchParams(location.search).get("mode")==="rumah"?"dari rumah":"di tempat";
  const mode=$("#mode").textContent,ans=Array(15).fill(0),qs=$("#qs");
  const upd=()=>{const n=ans.filter(Boolean).length;$("#bar").style.width=n/15*100+"%";$("#count").textContent=n+" dari 15 terjawab"};
  const open=i=>$$(".q",qs).forEach((q,j)=>{const o=j===i&&!q.classList.contains("open");q.classList.toggle("open",o);$(".q-h",q).setAttribute("aria-expanded",o)});
  QUESTIONS.forEach((t,i)=>{
    const d=document.createElement("div");d.className="q";
    d.innerHTML=`<button type="button" class="q-h" aria-expanded="false"><span class="n">${i+1}</span><span class="t">${t}</span><span class="v"></span></button><div class="q-b"><div><div class="stars">${[1,2,3,4,5].map(s=>`<button type="button" data-s="${s}" aria-label="${s} bintang">★</button>`).join("")}</div><p class="hint">1 = sangat kurang &middot; 5 = sangat baik</p></div></div>`;
    $(".q-h",d).onclick=()=>open(i);
    $$(".stars button",d).forEach(b=>b.onclick=()=>{
      ans[i]=+b.dataset.s;$$(".stars button",d).forEach(x=>x.classList.toggle("on",+x.dataset.s<=ans[i]));
      $(".v",d).textContent="★ "+ans[i];d.classList.add("done");upd();
      setTimeout(()=>i<14?open(i+1):$("#saran").scrollIntoView({behavior:"smooth",block:"center"}),350);
    });
    qs.appendChild(d);
  });
  open(0);
  $("#kirim").onclick=async()=>{
    const k=ans.findIndex(a=>!a);
    if(k>-1){open(k);$$(".q",qs)[k].scrollIntoView({behavior:"smooth",block:"center"});alert("Mohon jawab pertanyaan nomor "+(k+1)+".");return}
    const E=CONFIG.SURVEI.entries;
    await kirim("survei",CONFIG.SURVEI,[now(),mode,...ans,$("#saran").value.trim()],[E.mode,...E.q,E.saran]);
    $("#kirim").hidden=true;qs.hidden=true;$(".q.static").hidden=true;$(".progress").hidden=true;$("#count").hidden=true;$("#thanks").hidden=false;scrollTo({top:0,behavior:"smooth"});
  };
}
function initLaporan(){
  $("#form").onsubmit=async e=>{
    e.preventDefault();const f=e.target,E=CONFIG.LAPORAN.entries;
    await kirim("laporan",CONFIG.LAPORAN,[now(),f.nama.value,f.kontak.value,f.unit.value,f.tanggal.value,f.isi.value.trim()],[E.nama,E.kontak,E.unit,E.tanggal,E.isi]);
    f.hidden=true;$("#thanks").hidden=false;
  };
}

/* ===== Admin ===== */
function parseCSV(t){const r=[];let row=[],c="",q=false;for(let i=0;i<t.length;i++){const h=t[i];if(q){if(h=='"'&&t[i+1]=='"'){c+='"';i++}else if(h=='"')q=false;else c+=h}else if(h=='"')q=true;else if(h==","){row.push(c);c=""}else if(h=="\n"||h=="\r"){if(h=="\r"&&t[i+1]=="\n")i++;row.push(c);r.push(row);row=[];c=""}else c+=h}if(c||row.length){row.push(c);r.push(row)}return r}
const toCSV=(head,rows)=>[head,...rows].map(r=>r.map(c=>'"'+String(c??"").replace(/"/g,'""')+'"').join(",")).join("\n");
function unduh(name,csv){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv"}));a.download=name;a.click()}
async function muat(key,cfg){
  if(cfg.csvUrl){try{const t=await (await fetch(cfg.csvUrl)).text();return{rows:parseCSV(t).slice(1).filter(r=>r.length>1),src:"Google Sheets"}}catch(e){}}
  return{rows:store.get(key),src:"penyimpanan perangkat ini (hubungkan Google Sheets agar semua data terkumpul)"};
}
async function tampil(tab){
  $$(".tabs [data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===tab));
  const v=$("#view");v.innerHTML="<p>Memuat...</p>";
  if(tab==="survei"){
    const {rows,src}=await muat("survei",CONFIG.SURVEI);$("#src").textContent="Sumber data: "+src;
    const avg=QUESTIONS.map((_,i)=>rows.length?rows.reduce((s,r)=>s+(+r[i+2]||0),0)/rows.length:0);
    const all=avg.reduce((a,b)=>a+b,0)/15;
    const head=["Waktu","Mode",...QUESTIONS.map((_,i)=>"P"+(i+1)),"Saran"];
    v.innerHTML=`<div class="stats"><div class="card stat"><b>${rows.length}</b>Responden</div><div class="card stat"><b>${all.toFixed(2)}</b>Rata-rata (dari 5)</div></div>
    <div class="card"><h2>Rata-rata per pertanyaan</h2>${avg.map((a,i)=>`<div class="avg" title="${esc(QUESTIONS[i])}"><span>P${i+1}</span><div><i style="width:${a/5*100}%"></i></div><b>${a.toFixed(2)}</b></div>`).join("")}</div>
    <button class="btn" id="dl" style="margin-top:1rem">Unduh CSV</button>
    <div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.slice().reverse().map(r=>`<tr>${head.map((_,i)=>`<td>${esc(r[i])}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${head.length}">Belum ada data.</td></tr>`}</table></div>`;
    $("#dl").onclick=()=>unduh("survei-rs-monompia.csv",toCSV(head,rows));
  }else{
    const {rows:raw,src}=await muat("laporan",CONFIG.LAPORAN);
    const fromSheet=src==="Google Sheets";
    const hid=JSON.parse(localStorage.getItem("laporan_hidden")||"[]"),key=r=>r.join("|");
    const rows=fromSheet?raw.filter(r=>!hid.includes(key(r))):raw;
    $("#src").textContent="Sumber data: "+src+(fromSheet?". Tombol hapus hanya menyembunyikan laporan di perangkat ini; untuk menghapus permanen, hapus barisnya di Google Sheets.":"");
    const head=["Waktu","Nama","Kontak","Unit","Tanggal kejadian","Isi laporan"];
    const hapus=list=>{
      if(fromSheet)localStorage.setItem("laporan_hidden",JSON.stringify([...hid,...list.map(key)]));
      else localStorage.setItem("laporan",JSON.stringify(rows.filter(r=>!list.includes(r))));
      tampil("laporan");
    };
    v.innerHTML=`<div class="stats"><div class="card stat"><b>${rows.length}</b>Total laporan</div></div>
    <div class="actions"><button class="btn" id="dl">Unduh CSV</button>${rows.length?'<button class="btn danger" id="all">Hapus semua</button>':""}</div>
    <div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join("")}<th>Aksi</th></tr>${rows.map((r,i)=>[r,i]).reverse().map(([r,i])=>`<tr>${head.map((_,j)=>`<td>${esc(r[j])}</td>`).join("")}<td><button class="del" data-i="${i}">Hapus</button></td></tr>`).join("")||`<tr><td colspan="7">Belum ada laporan.</td></tr>`}</table></div>`;
    $("#dl").onclick=()=>unduh("laporan-rs-monompia.csv",toCSV(head,rows));
    $$(".del",v).forEach(b=>b.onclick=()=>{if(confirm("Hapus laporan ini?"))hapus([rows[+b.dataset.i]])});
    if($("#all"))$("#all").onclick=()=>{if(confirm("Hapus SEMUA "+rows.length+" laporan? Tindakan ini tidak bisa dibatalkan."))hapus(rows.slice())};
  }
}
function initAdmin(){
  const show=()=>{$("#gate").hidden=true;$("#dash").hidden=false;tampil("survei")};
  if(sessionStorage.getItem("adm")==="1")show();
  $("#login").onsubmit=e=>{e.preventDefault();
    if($("#pw").value===CONFIG.ADMIN_PASSWORD){sessionStorage.setItem("adm","1");show()}else $("#err").textContent="Kata sandi salah."};
  $$(".tabs [data-t]").forEach(b=>b.onclick=()=>tampil(b.dataset.t));
  $("#out").onclick=()=>{sessionStorage.removeItem("adm");location.reload()};
}

buildBg();parallax();
if(page!=="welcome")buildChrome();
({welcome:initWelcome,beranda:initBeranda,survei:initSurvei,laporan:initLaporan,admin:initAdmin})[page]?.();
