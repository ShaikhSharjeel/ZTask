// Brand Carousel Scroll function
const scrollArrow = document.getElementById("scrollArrow");
const carousel = document.querySelector(".brand-carousel");

scrollArrow.addEventListener("click", () => {
  carousel.scrollBy({ left: 200, behavior: "smooth" });
});

const scrollRight = document.getElementById("scrollRight");
const carouselWrapper = document.querySelector(".carousel");

scrollRight.addEventListener("click", () => {
  carouselWrapper.scrollBy({ left: 300, behavior: "smooth" });
});



// Restaurant Cards Scroll (Multiple Sections)
const restaurantSections = document.querySelectorAll(".top-restaurants");

restaurantSections.forEach((section) => {
  const scrollContainer = section.querySelector(".restaurant-cards");
  const scrollLeftBtn = section.querySelector(".scroll-left");
  const scrollRightBtn = section.querySelector(".scroll-right");

  scrollLeftBtn?.addEventListener("click", () => {
    scrollContainer.scrollBy({ left: -320, behavior: "smooth" });
  });

  scrollRightBtn?.addEventListener("click", () => {
    scrollContainer.scrollBy({ left: 320, behavior: "smooth" });
  });
});



// Influencer Sliders Scroll (Multiple Sections)
const influencerSections = document.querySelectorAll(".influencer-section");

influencerSections.forEach((section) => {
  const influencerSlider = section.querySelector(".influencer-slider");
  const influencerScrollLeft = section.querySelector(".scroll-left");
  const influencerScrollRight = section.querySelector(".scroll-right");

  influencerScrollLeft?.addEventListener("click", () => {
    influencerSlider.scrollBy({ left: -300, behavior: "smooth" });
  });

  influencerScrollRight?.addEventListener("click", () => {
    influencerSlider.scrollBy({ left: 300, behavior: "smooth" });
  });
});



// Scroll Logic for All Influencer-like Sections
document.querySelectorAll(".influencer-section").forEach((section) => {
  const slider = section.querySelector(".influencer-slider");

  const scrollTarget = slider.querySelector(".restaurant-cards") || slider;

  const scrollLeftBtn = section.querySelector(".scroll-left");
  const scrollRightBtn = section.querySelector(".scroll-right");

  scrollLeftBtn?.addEventListener("click", () => {
    scrollTarget.scrollBy({ left: -320, behavior: "smooth" });
  });

  scrollRightBtn?.addEventListener("click", () => {
    scrollTarget.scrollBy({ left: 320, behavior: "smooth" });
  });
});



// Brand Offers Scroll function 
const brandWrapper = document.getElementById("brandWrapper");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");

const scrollAmount = 300;

leftArrow.addEventListener("click", () => {
  brandWrapper.scrollBy({
    left: -scrollAmount,
    behavior: "smooth",
  });
});

rightArrow.addEventListener("click", () => {
  brandWrapper.scrollBy({
    left: scrollAmount,
    behavior: "smooth",
  });
});



// Menu Toggle function
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

menuToggle.classList.add("show-open");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.contains("active");
  mobileMenu.classList.toggle("active");

  if (isOpen) {
    menuToggle.classList.remove("show-close");
    menuToggle.classList.add("show-open");
  } else {
    menuToggle.classList.remove("show-open");
    menuToggle.classList.add("show-close");
  }
});
