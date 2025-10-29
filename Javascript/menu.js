const hamburger = document.querySelector('.hamburger')
      menu = document.querySelector('.menu-navegacion');

// 1. Toggle the menu when the hamburger is clicked (This part is correct)
hamburger.addEventListener('click',() => {
    menu.classList.toggle('spread');
});

// 2. Close the menu when a click happens outside the menu or the hamburger
window.addEventListener('click', e => {
    // Check if the menu is open (contains 'spread')
    if (menu.classList.contains('spread')) {
        
        // **CORRECTED LOGIC:**
        // Check if the clicked element (e.target) is NOT the menu 
        // AND NOT the hamburger.
        // We also need to check if the click is not inside the menu or hamburger.
        
        // A common pattern is to check if the click is outside the CONTAINERS:
        if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
            menu.classList.remove('spread'); // Remove 'spread' to close it
        }
    }
});




