const swiper = new Swiper(".swiper", {
  direction: "horizontal",
  loop: true,
  effect: "coverflow",

  simulateTouch: true,
  allowTouchMove: true,
  preventInteractionsOnTransition: false,
  preventClicks: false,
  preventClicksPropagation: false,
  

  noSwiping: false,
  noSwipingClass: 'swiper-slide',
  

  touchEventsTarget: 'container',
  threshold: 5, 

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  observer: true,
  observeParents: true,
  observeSlideChildren: true,

  breakpoints: {
    320: {
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 200,
        modifier: 1.5,
        slideShadows: false,
      },
    },

    380: {
      centeredSlides: true,
      slidesPerView: 1,
      spaceBetween: -20,
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 220,
        modifier: 2,
        slideShadows: false,
      },
    },

    530: {
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 20,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
      },
    },
    660: {
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 10,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
      },
    },
    870: {
      slidesPerView: 2,
      coverflowEffect: {
        rotate: 10,
        stretch: 0,
        depth: 150,
        modifier: 1.5,
        slideShadows: false,
      },
    },
    880: {
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 10,
        stretch: 0,
        depth: 20,
        modifier: 1.5,
        slideShadows: false,
      },
    },

    1400: {
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 30,
        stretch: 0,
        depth: 20,
        modifier: 1,

        slideShadows: false,
      },
    },
  },
});


const swiperGallery = new Swiper(".swiper_gallery",{
  direction: "horizontal",
  loop: true,

    pagination: {
    el: '.swiper-pagination',
  },
})


const swiperMobailGallery = new Swiper(".mobail_swiper_gallery",{
  direction: "horizontal",
  loop: true,
  slidesPerView: 1,
   spaceBetween: 20,
    pagination: {
    el: '.swiper-pagination',
  },
})

