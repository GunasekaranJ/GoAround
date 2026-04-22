const slides = document.querySelectorAll(".slide");
let index = 0;

function showslide(){
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}

setInterval(showslide, 3000);

const links = document.querySelectorAll(".menuList a");

  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });