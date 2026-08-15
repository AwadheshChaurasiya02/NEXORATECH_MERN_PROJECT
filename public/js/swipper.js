const swiper = new Swiper(".heroSwiper", {
    loop: true,

    autoplay: {
        delay: 6000,
        disableOnInteraction: false
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    }
});