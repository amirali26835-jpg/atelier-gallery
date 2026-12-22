const artworks = [
  // { title: "عنوان اثر", artist: "نام هنرمند", image: "assets/artworks/photo.jpg" }
];
const grid = document.getElementById('grid');
const search = document.getElementById('search');
const count = document.getElementById('count');
const fa = n => String(n).replace(/\\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
function render(items = artworks) {
  grid.innerHTML = '';
  count.textContent = `${fa(items.length)} اثر`;
  if (!items.length) {
    grid.innerHTML = '<div class="empty"><b>✳</b><h3>صفحه‌ای سفید برای شروع یک داستان</h3><p>به‌زودی آثار این مجموعه اینجا جان می‌گیرند.</p></div>';
    return;
  }
  items.forEach(item => {
    const card = document.createElement('article'); card.className = 'art-card';
    const img = document.createElement('img'); img.src = item.image; img.alt = item.title; img.loading = 'lazy';
    const title = document.createElement('h3'); title.textContent = item.title;
    const artist = document.createElement('p'); artist.textContent = item.artist || '';
    card.append(img,title,artist); grid.append(card);
  });
}
search.addEventListener('input', () => {
  const q = search.value.trim().toLocaleLowerCase('fa');
  render(artworks.filter(a => `${a.title} ${a.artist || ''}`.toLocaleLowerCase('fa').includes(q)));
});
render();