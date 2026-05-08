// Lucide Icons
lucide.createIcons();

// Scroll Animation

const cards = document.querySelectorAll(
  ".glass-card,.skill-box,.project-card"
);

const observer = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if(entry.isIntersecting){

        entry.target.classList.add("show");

      }

    });

  },

  {
    threshold:0.2
  }

);

cards.forEach((card)=>{

  card.classList.add("hidden");

  observer.observe(card);

});

// Mouse Glow Effect

const imageCard = document.querySelector(".image-card");

if(imageCard){

  imageCard.addEventListener("mousemove",(e)=>{

    const rect = imageCard.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    imageCard.style.background = `
      radial-gradient(circle at ${x}px ${y}px,
      rgba(255,255,255,0.18),
      rgba(255,255,255,0.05))
    `;

  });

  imageCard.addEventListener("mouseleave",()=>{

    imageCard.style.background =
    "rgba(255,255,255,0.05)";

  });

}

// Smooth Navbar Active Effect

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link=>{

  link.addEventListener("click",()=>{

    navLinks.forEach(nav=>nav.classList.remove("active"));

    link.classList.add("active");

  });

});

// Typing Animation

const tag = document.querySelector(".tag");

const texts = [

  "Full Stack Developer",
  "AI & ML Student",
  "Content Creator",
  "Creative Designer"

];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === texts.length){
    count = 0;
  }

  currentText = texts[count];

  letter = currentText.slice(0,++index);

  tag.textContent = letter;

  if(letter.length === currentText.length){

    count++;

    index = 0;

    setTimeout(type,1200);

  }else{

    setTimeout(type,120);

  }

})();