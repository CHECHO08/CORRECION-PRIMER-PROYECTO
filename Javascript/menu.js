const hamburger = document.querySelector('.hamburger')
      menu = document.querySelector('.menu-navegacion');


hamburger.addEventListener('click',() => {
    menu.classList.toggle('spread');
});


window.addEventListener('click', e => {
    
    if (menu.classList.contains('spread')) {

        if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
            menu.classList.remove('spread'); 
        }
    }
});




