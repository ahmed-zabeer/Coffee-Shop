let menu = document.querySelector('#menubar');
let mynav = document.querySelector('nav');

menu.onclick = () =>{
  menu.classList.toggle('ri-close-fill')
  mynav.classList.toggle('active');
}