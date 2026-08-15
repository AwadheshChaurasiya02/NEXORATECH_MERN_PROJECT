const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    const heart = card.querySelector(".heart");
    const fillHeart = card.querySelector(".fill-heart");

    if (!heart || !fillHeart) return;

    heart.addEventListener("click", () => {
        heart.classList.add("none");
        fillHeart.classList.remove("none");
    });

});