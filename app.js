const artworks = [];
const grid = document.getElementById('galleryGrid');
const search = document.getElementById('search');
const dialog = document.getElementById('adminDialog');
const fileInput = document.getElementById('imageFile');
const fileStatus = document.getElementById('fileStatus');
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function render(items = artworks) {
  grid.innerHTML = '';
  if (!items.length) { grid.innerHTML = '<p class="empty">هنوز اثری به گالری اضافه نشده است.</p>'; return; }
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'art-card';
    const img = document.createElement('img'); img.src = item.url; img.alt = item.title;
    const h = document.createElement('h3'); h.textContent = item.title;
    const p = document.createElement('p'); p.textContent = item.artist || '';
    card.append(img,h,p); grid.append(card);
  });
}
document.getElementById('adminOpen').addEventListener('click', () => dialog.showModal());
document.getElementById('adminClose').addEventListener('click', () => dialog.close());
search.addEventListener('input', () => {
  const q = search.value.trim().toLocaleLowerCase('fa');
  render(artworks.filter(a => (a.title + ' ' + a.artist).toLocaleLowerCase('fa').includes(q)));
});
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) { fileStatus.textContent = 'فرمت‌های مجاز: JPG، PNG و WebP. حجم هر فایل حداکثر ۵ مگابایت.'; return; }
  if (!['image/jpeg','image/png','image/webp'].includes(file.type)) {
    fileInput.value = ''; fileStatus.textContent = 'این فرمت پشتیبانی نمی‌شود. JPG، PNG یا WebP انتخاب کن.'; return;
  }
  if (file.size > MAX_FILE_SIZE) {
    fileInput.value = ''; fileStatus.textContent = 'حجم تصویر بیشتر از ۵ مگابایت است؛ لطفاً نسخه بهینه‌شده را انتخاب کن.'; return;
  }
  fileStatus.textContent = `فایل انتخاب شد: ${(file.size/1024/1024).toFixed(2)} مگابایت.`;
});
document.getElementById('artForm').addEventListener('submit', event => {
  event.preventDefault();
  const file = fileInput.files[0];
  if (!file) { fileStatus.textContent = 'برای پیش‌نمایش، ابتدا یک تصویر انتخاب کن.'; return; }
  if (file.size > MAX_FILE_SIZE) { fileStatus.textContent = 'حجم تصویر بیشتر از ۵ مگابایت است.'; return; }
  const url = URL.createObjectURL(file);
  artworks.push({title:document.getElementById('artTitle').value,artist:document.getElementById('artist').value,url});
  render(); dialog.close(); event.target.reset();
  fileStatus.textContent = 'فرمت‌های مجاز: JPG، PNG و WebP. حجم هر فایل حداکثر ۵ مگابایت.';
  document.getElementById('gallery').scrollIntoView({behavior:'smooth'});
});
render();