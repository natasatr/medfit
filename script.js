const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Otvori meni');
}
menu.addEventListener('click',()=> {
  if(nav.classList.contains('open')) closeMenu();
  else {
    nav.classList.add('open');
    menu.setAttribute('aria-expanded','true');
    menu.setAttribute('aria-label','Zatvori meni');
  }
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const dialog = document.querySelector('#photo-dialog');
const photo = document.querySelector('#large-photo');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{
  photo.src=button.dataset.image;photo.alt=button.dataset.alt;dialog.showModal();
}));
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const message=document.querySelector('#selection-message');
const prompts={individualni:'Zainteresovana si za individualni trening? Poruku pošalji Gorani putem Instagrama.',poluindividualni:'Zainteresovana si za poluindividualni trening? Poruku pošalji Gorani putem Instagrama.',aplikacija:'Za informacije o mobilnoj aplikaciji piši Gorani na Instagramu.'};
document.querySelectorAll('[data-program]').forEach(a=>a.addEventListener('click',()=>{message.textContent=prompts[a.dataset.program];message.hidden=false}));
