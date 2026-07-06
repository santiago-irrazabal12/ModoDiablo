const elementos = document.querySelectorAll('.animar');
function mostrarElementos(){
  elementos.forEach(elemento=>{
    const posicion = elemento.getBoundingClientRect().top;
    if(posicion < window.innerHeight - 100){ elemento.classList.add('mostrar'); }
  });
}
window.addEventListener('scroll', mostrarElementos);
mostrarElementos();

const nav = document.querySelector('nav');
window.addEventListener('scroll',()=>{ if(nav) nav.classList.toggle('scrolled', window.scrollY > 80); });

const audio = document.getElementById('musica');
const btnMusica = document.getElementById('btnMusica');
if(btnMusica && audio){
  btnMusica.addEventListener('click',()=>{
    if(audio.paused){ audio.play(); btnMusica.textContent = '⏸ Pausar música'; }
    else{ audio.pause(); btnMusica.textContent = '▶ Música'; }
  });
}

document.querySelectorAll('.carousel-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const target = document.querySelector(btn.dataset.target);
    if(!target) return;
    const amount = btn.classList.contains('next') ? 420 : -420;
    target.scrollBy({left:amount, behavior:'smooth'});
  });
});

const modal = document.getElementById('albumModal');
if(modal){
  const modalImg = modal.querySelector('.modal-img');
  const modalTitle = modal.querySelector('.modal-title');
  const modalYear = modal.querySelector('.modal-year');
  const modalDesc = modal.querySelector('.modal-desc');
  const close = modal.querySelector('.modal-close');

  document.querySelectorAll('.album-card button').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const card = btn.closest('.album-card');
      modalImg.src = card.querySelector('img').src;
      modalTitle.textContent = card.dataset.title;
      modalYear.textContent = card.dataset.year;
      modalDesc.textContent = card.dataset.desc;
      modal.classList.add('open');
    });
  });
  close.addEventListener('click',()=> modal.classList.remove('open'));
  modal.addEventListener('click',(e)=>{ if(e.target === modal) modal.classList.remove('open'); });
}
