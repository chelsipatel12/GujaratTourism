// Slider
 
let items= document.querySelectorAll('.slider .item');
let next=document.getElementById('next');
let prev= document.getElementById('prev');

let active=2;
function loadShow(){
    let stt=0;
    items[active].style.transform = 'none';
    items[active].style.zIndex = 1;
    // items[active].style.filter= 'none';
    items[active].style.opacity = 1;

    for(var i= active + 1 ; i < items.length ; i++){
        stt++;
        
        items[i].style.transform = `translateX(${200*stt}px) scale(${1 - 0.2*stt}) perspective(26px)  rotateY(-1deg) `;
        items[i].style.zIndex = -stt;
        items[i].style.opacity = stt > 2 ? 0 : 0.9;
    }
    stt=0;
    for(var i=active-1;i >=0 ;i--){
        stt++;
        items[i].style.transform = `translateX(${-200*stt}px) scale(${1 - 0.2*stt}) perspective(26px) rotateY(1deg) `;
        items[i].style.zIndex = -stt;
        items[i].style.opacity = stt > 2 ? 0 : 0.9;
    }
}
loadShow();

next.onclick = function(){
    active = active + 1 < items.length ? active + 1 : active ;
    loadShow();
}
prev.onclick = function(){
    active = active - 1 >= 0 ? active - 1 : active ;
    loadShow();
}

// Collapsible Button
document.addEventListener('DOMContentLoaded', function() {
    const navMenu = document.getElementById('orangebox');
    const navToggle = document.getElementById('menu1');
    const navClose = document.getElementById('close-btn');
    const menu1 = document.querySelector('.menu1');
    const menu2 = document.querySelector('.menu2');

    // Check if elements exist before adding event listeners
    if (navToggle && navClose && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.add('show-menu');
            menu1.style.display = 'none'; // Hide menu1
            menu2.style.display = 'none'; // Hide menu2
        });

        navClose.addEventListener('click', function() {
            navMenu.classList.remove('show-menu');
            menu1.style.display = 'flex'; // Show menu1
            menu2.style.display = 'flex'; // Show menu2
        });
    } else {
        console.error("One or more required elements not found.");
    }
});