const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


function page4Animation(){
    let elemC = document.querySelector('#elem-cont');
let imgHover = document.querySelector("#img-on-hover");
elemC.addEventListener('mouseenter',()=>{
    imgHover.style.display = "block";
})
elemC.addEventListener('mouseleave',()=>{
    imgHover.style.display = "none";
})
let elemImg = document.querySelectorAll('.elem');
elemImg.forEach((e)=>{
e.addEventListener('mouseenter',()=>{
    let img = e.getAttribute('data-image');
    imgHover.style.backgroundImage = `url(${img})`;
    // console.log(img);
})
})
}
 function loaderAnimation() {
   let load = document.getElementById('loader');
   setTimeout(()=>{
load.style.top = "-100%";
// beahvior="smooth";
   },4000)
}

function myFunction(x) {
  x.classList.toggle("change");
}

let cont = document.querySelector('.container');
let full = document.querySelector('#full-scr');
let flag = false;
function fullScreen() {
    cont.addEventListener('click',()=>{
    if(!flag){
        full.style.top = "0";
        flag = true;
    }
    else{
        full.style.top = "-100%";
        flag = false;
    }
})
}
function swiperanime(){
     var swiper = new Swiper(".mySwiper", {
      slidesPerView: 4,
      spaceBetween: 30,
      centeredSlides: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
}
fullScreen();
swiperanime();
page4Animation();
loaderAnimation();

// Tab functionality for page 4

let tabs = document.querySelectorAll('.tab-item');
let page4img = document.querySelector('#page4-img');

// let desc = document.querySelector('#desc').textContent;
tabs.forEach((e)=>{
    e.addEventListener('click',()=>{
        tabs.forEach((e)=>{
            e.classList.remove('active');
        })
        e.classList.add('active');
        let img = e.getAttribute('data-img');
        // let srcpath = page4img.getAttribute('src')
        let desc = e.getAttribute('data-desc');
        // console.log(img);
        page4img.setAttribute('src',img);    ;
    })
})
