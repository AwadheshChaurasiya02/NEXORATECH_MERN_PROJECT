const actualPrice = document.querySelector("#actualPrice");
const discountPrice = document.querySelector("#discountPrice");

if (actualPrice && discountPrice) {

    const updateDiscountPrice = () => {
        const actual = Number(actualPrice.value);
        const discount = Number(discountPrice.value);

        discountPrice.max = actual;

        if (discount > actual) {
            discountPrice.value = actual;
        }
    };

    actualPrice.addEventListener("input", updateDiscountPrice);
    discountPrice.addEventListener("input", updateDiscountPrice);

    updateDiscountPrice();
}