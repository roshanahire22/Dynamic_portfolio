// navbar active link highlighting
document.addEventListener("DOMContentLoaded", function() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar .nav-link');

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

// change navbar background on scroll
window.addEventListener("scroll", function(){
  const nav = document.querySelector(".navbar");
  if(window.scrollY > 50){
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


// button click scroll effect
document.getElementById("startBtn").addEventListener("click",()=>{
  window.scrollBy({top:300,behavior:"smooth"});
});

// download CV button
document.getElementById("cvBtn").addEventListener("click", function(){
  window.open("Hero images/Roshan_Ahire_8265089522_Futops.pdf", "_blank");
});


// scroll reveal animation for Why section
window.addEventListener("scroll", function(){
  const whySection = document.querySelector(".why-content");
  const position = whySection.getBoundingClientRect().top;
  const screen = window.innerHeight;

  if(position < screen - 100){
    whySection.classList.add("show");
  }
});




function showCert(src){
  document.getElementById("modalCertImg").src = src;
}







// Projects>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const buttons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

buttons.forEach(btn=>{
    btn.addEventListener("click", ()=>{

        // active button style
        buttons.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        projects.forEach(project=>{
            if(filter === "all"){
                project.classList.remove("hide");
            }
            else{
                if(project.classList.contains(filter)){
                    project.classList.remove("hide");
                }else{
                    project.classList.add("hide");
                }
            }
        });
    });
});




const images = [
    "Images/sports.jpeg",
    "Images/ml.jpeg",
];

let index = 0;
const img = document.getElementById("autoImage");

setInterval(() => {
    img.style.opacity = 0;   // fade out

    setTimeout(() => {
        index = (index + 1) % images.length;
        img.src = images[index];
        img.style.opacity = 1;  // fade in
    }, 300);

}, 2000); // change every 2 seconds (use 1000 for 1 second)

