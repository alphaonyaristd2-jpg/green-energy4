
// Small interactions: mobile toggle and smooth scroll
function toggleMenu(){
  const nav = document.querySelector('.nav');
  if(!nav) return;
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}
document.addEventListener('click', (e)=>{
  if(e.target.matches('[data-scroll]')){
    e.preventDefault();
    const id = e.target.getAttribute('href');
    const el = document.querySelector(id);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  }
});
