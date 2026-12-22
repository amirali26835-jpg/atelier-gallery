// ATELIER — آثار از فایل artworks.json خوانده می‌شوند.
const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
const count = document.getElementById("result-count");
let artworks = [];
const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(q=""){
  const term=q.trim().toLocaleLowerCase("fa");
  const list=artworks.filter(a=>[a.title,a.artist,a.submitter,a.description].join(" ").toLocaleLowerCase("fa").includes(term));
  count.textContent=`${list.length} ARTWORKS`;
  if(!list.length){
    gallery.innerHTML=artworks.length
      ? '<div class="empty"><span>⌕</span><strong>اثری پیدا نشد.</strong><small>عبارت دیگری را جست‌وجو کنید.</small></div>'
      : '<div class="empty"><span>✳</span><strong>اولین اثر این مجموعه در راه است.</strong><small>به‌زودی این فضا با آثار شما شکل می‌گیرد.</small></div>';
    return;
  }
  gallery.innerHTML=list.map(a=>`<article class="art-card"><div class="art-frame"><img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy" onerror="this.closest('.art-card').classList.add('image-error');this.alt='تصویر در دسترس نیست'"></div><div class="art-meta"><strong class="art-title">${esc(a.title)}</strong>${a.artist?`<span class="art-artist">هنرمند: ${esc(a.artist)}</span>`:""}${a.submitter?`<span class="art-submitter">ارسال اثر: ${esc(a.submitter)}</span>`:""}${a.description?`<p class="art-description">${esc(a.description)}</p>`:""}</div></article>`).join("");
}
search.addEventListener("input",e=>render(e.target.value));
fetch("artworks.json").then(r=>{if(!r.ok)throw Error("artworks.json not found");return r.json();}).then(data=>{artworks=Array.isArray(data)?data:[];render();}).catch(()=>{artworks=[];render();});
