// import './style.css'
// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
//   <div>
//     <a href="https://vitejs.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//       <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
//     </a>
//     <h1>Hello Vite!</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite logo to learn more
//     </p>
//   </div>
// `

// setupCounter(document.querySelector('#counter'))

// import './node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';

// import '../../node_modules/prismjs/themes/prism-tomorrow.css'; // Importuj CSS štýly
// import Prism from 'prismjs'; // Importuj Prism.js

// // Ak chceš načítať aj jazykové podporné súbory, môžeš to spraviť takto
// import 'prismjs/components/prism-javascript.min.js'; // Príklad pre JavaScript
// import 'prismjs/components/prism-html.min.js'; // Príklad pre HTML
// console.log(Prism.languages); // Vypíše všetky dostupné jazyky

import '../../node_modules/bootstrap/dist/js/bootstrap.min.js';
import { stickyNavbar } from './stickyNavbar.js';
import { masonryLayout } from './masonryLayout.js';
// import { createModal } from './modal.js';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

console.log('main.js is working');

stickyNavbar();
masonryLayout();
// createModal();

// GSAP animations
gsap.registerPlugin(ScrollTrigger);


let timeline = gsap.timeline({
  defaults: { duration: 1,ease: 'bounce' },
  scrollTrigger: {
    trigger: '.hero',
    start: 'top 50%',
    end: 'bottom 50%',
    toggleActions: 'play none none reverse',
  },
});

timeline
.from('.sticky-top', { opacity: 0,  y: -500, })
.from('.hero', { opacity: 0,  y: -500 })
.from('.heroButton', {
  opacity: 0,
  y: 500,
  ease: 'power4.out',
})
.from('.title', { opacity: 0,  x: -500, ease: 'bounce' })

let timeline2 = gsap.timeline({
    defaults: { duration: 1,ease: 'bounce' },
    scrollTrigger: {
        trigger: '.about-us',
        start: 'top 10%',
        end: 'bottom 50%',
        pin: true,
        scrub: 0.8,
        toggleActions: 'play none none reverse',
    },
});

timeline2
.from('.description', { opacity: 0,  y: -120 })
.from('.info', { opacity: 0,  x: -160, ease: 'power4.out' })
.to('.info', {
    opacity: 1,
    ease: 'power4.out',
})
// .fromTo('.info', {
//     x: -500,
//     ease: 'power4.out',
// }, {
//     opacity: 1,
//     x: 0,
//     ease: 'power4.out',
// })







// document.getElementById("modalButton").addEventListener("click", function() {
//   createModal();
// });

// Navbar scroll effect

// document.addEventListener("scroll", function() {
//   const navbar = document.querySelector(".sticky-top");
//   const logo = document.querySelector(".logo");
//   const scrollThreshold = 150;
//   const buffer = 30; 
//   if (window.scrollY > scrollThreshold + buffer) {
//       navbar.classList.add("scrolled");
//   } else if (window.scrollY < scrollThreshold - buffer) {
//       navbar.classList.remove("scrolled");
//   }
// });
