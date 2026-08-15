    const categoryBtn = document.querySelector("#categoryBtn");
    const categoryMenu = document.querySelector("#categoryMenu");

    categoryBtn.addEventListener("click", () => {
        categoryMenu.style.display =
            categoryMenu.style.display === "block" ? "none" : "block";


        setTimeout(() => {
        if(categoryMenu.style.display === "block" ){
                categoryMenu.style.display = "none";
        }
        },4000);

    });


 