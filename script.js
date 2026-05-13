const stickyHeader =
document.querySelector(".sticky-header");

window.addEventListener("scroll", ()=>{

  if(window.scrollY > 300){
    stickyHeader.classList.add("show");
  }
  else{
    stickyHeader.classList.remove("show");
  }

});


// Carousel Images

const images = [
   "assets/images/product1.png",
   "assets/images/product2.png",
   "assets/images/product3.png",
   "assets/images/product4.png"
];

let currentIndex = 0;

const mainImage =
document.getElementById("productImage");

const nextBtn =
document.querySelector(".next");

const prevBtn =
document.querySelector(".prev");

const thumbnails =
document.querySelectorAll(".thumbnails img");


// Update Main Image

function updateImage(){

   mainImage.src = images[currentIndex];

   thumbnails.forEach((thumb)=>{
      thumb.classList.remove("active");
   });

   thumbnails[currentIndex].classList.add("active");

}


// Next Button

nextBtn.addEventListener("click", ()=>{

   currentIndex++;

   if(currentIndex >= images.length){
      currentIndex = 0;
   }

   updateImage();

});


// Previous Button

prevBtn.addEventListener("click", ()=>{

   currentIndex--;

   if(currentIndex < 0){
      currentIndex = images.length - 1;
   }

   updateImage();

});


// Thumbnail Click

thumbnails.forEach((thumb, index)=>{

   thumb.addEventListener("click", ()=>{

      currentIndex = index;

      updateImage();

   });

});


// Initial Active Thumbnail

updateImage();